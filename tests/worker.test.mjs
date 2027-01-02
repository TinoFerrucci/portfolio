// node --test tests/worker.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';

const source = readFileSync(new URL('../worker/worker.js', import.meta.url));
const { default: worker } = await import(`data:text/javascript;base64,${source.toString('base64')}`);
const { publicKey, privateKey } = await webcrypto.subtle.generateKey(
  { name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']);
const CHATS_KEY = Buffer.from(await webcrypto.subtle.exportKey('spki', publicKey)).toString('base64');
const SITE = 'https://constantinoferrucci.com.ar';
const CONVERSATION = '0b0c1d2e-3f40-4a5b-8c6d-7e8f90a1b2c3';

async function open([id, , key, iv, body]) {
  const bytes = text => Buffer.from(text, 'base64');
  const raw = await webcrypto.subtle.decrypt({ name: 'RSA-OAEP' }, privateKey, bytes(key));
  const aes = await webcrypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  assert.match(id, /^[0-9a-f-]{36}$/);
  return JSON.parse(Buffer.from(await webcrypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(iv) }, aes, bytes(body))));
}

const event = data => `data: ${JSON.stringify(data)}\n\n`;
const SSE = ': OPENROUTER PROCESSING\n\n' + event({ model: 'm/x', choices: [{ delta: { content: 'Está en ' } }] })
  + event({ choices: [{ delta: { content: 'Montevideo ☀' }, finish_reason: 'stop' }] })
  + event({ choices: [], usage: { prompt_tokens: 5, completion_tokens: 3, cost: 0.001 } }) + 'data: [DONE]\n\n';

async function chat({ body = {}, origin = SITE, env = {}, reply = SSE, stream = true, failStore = false, breakStream = false } = {}) {
  const rows = [], waits = [];
  globalThis.fetch = async () => stream
    ? new Response(new ReadableStream({
      start(controller) {
        // Three bytes at a time: events and characters arrive split.
        const bytes = new TextEncoder().encode(reply);
        if (breakStream) { controller.enqueue(bytes.slice(0, 30)); return setTimeout(() => controller.error(new Error('cut')), 5); }
        for (let i = 0; i < bytes.length; i += 3) controller.enqueue(bytes.slice(i, i + 3));
        controller.close();
      }
    }), { headers: { 'Content-Type': 'text/event-stream' } })
    : Response.json(reply);
  const CHATS = { prepare: () => ({ bind: (...row) => ({ run: async () => { if (failStore) throw new Error('down'); rows.push(row); } }) }) };
  const response = await worker.fetch(new Request('https://worker.test/chat', {
    method: 'POST', headers: origin ? { Origin: origin, 'CF-Connecting-IP': '203.0.113.9' } : {},
    body: JSON.stringify({ stream, conversation: CONVERSATION, messages: [
      { role: 'user', content: 'hola' }, { role: 'assistant', content: 'buenas' }, { role: 'user', content: '¿dónde vive?' }], ...body })
  }), { OPENROUTER_API_KEY: 'x', CHATS, CHATS_KEY, ...env }, { waitUntil: promise => waits.push(promise) });
  const text = await response.text().catch(() => '');
  await Promise.all(waits);
  return { rows, text, status: response.status };
}

test('stores a streamed turn, encrypted, and relays it unchanged', async () => {
  const { rows, text } = await chat();
  assert.equal(text, SSE);
  assert.equal(rows.length, 1);
  assert.ok(!JSON.stringify(rows).includes('Montevideo'));
  const { started, ended, ...turn } = await open(rows[0]);
  assert.ok(ended >= started);
  assert.deepEqual(turn, { conversation: CONVERSATION, turn: 2, question: '¿dónde vive?', answer: 'Está en Montevideo ☀',
    model: 'm/x', usage: { prompt_tokens: 5, completion_tokens: 3, cost: 0.001 }, finished: true });
});

test('stores a buffered turn', async () => {
  const { rows } = await chat({ stream: false, reply: { model: 'm/x', choices: [{ message: { content: 'ok' }, finish_reason: 'stop' }] } });
  assert.equal((await open(rows[0])).answer, 'ok');
});

test('leaves contact details out', async () => {
  const draft = 'Revisalo y enviá.\n[[CONTACT_DRAFT]]{"name":"Ana","email":"ana@example.com","message":"Hola"}';
  const { rows } = await chat({
    reply: event({ choices: [{ delta: { content: draft }, finish_reason: 'stop' }] }),
    body: { messages: [{ role: 'user', content: 'Soy Ana, ana@example.com. ¿El suyo es constantinoferrucci@gmail.com?' }] }
  });
  const turn = await open(rows[0]);
  assert.equal(turn.question, 'Soy Ana, [email]. ¿El suyo es constantinoferrucci@gmail.com?');
  assert.equal(turn.answer, 'Revisalo y enviá.');
});

test('marks an interrupted reply', async () => {
  const { rows } = await chat({ reply: event({ choices: [{ delta: { content: 'a medias' } }] }) });
  const turn = await open(rows[0]);
  assert.deepEqual([turn.answer, turn.finished], ['a medias', false]);
});

test('keeps the question when the provider fails halfway', async () => {
  const { rows } = await chat({ breakStream: true });
  const turn = await open(rows[0]);
  assert.deepEqual([turn.question, turn.answer, turn.finished], ['¿dónde vive?', '', false]);
});

test('stores nothing without the notice, the opt-in id or the bindings', async () => {
  for (const options of [{ body: { conversation: undefined } }, { body: { conversation: 'x' } }, { body: { conversation: { a: 1 } } },
    { origin: null }, { origin: 'http://localhost:5500' }, { env: { CHATS: undefined } }, { env: { CHATS_KEY: undefined } }]) {
    const { rows, text, status } = await chat(options);
    assert.deepEqual([rows.length, text, status], [0, SSE, 200]);
  }
});

test('a storage failure does not reach the visitor', async () => {
  const error = console.error, logged = [];
  console.error = (...args) => logged.push(args.join(' '));
  const { text, status } = await chat({ failStore: true });
  console.error = error;
  assert.deepEqual([text, status, logged], [SSE, 200, ['chat store failed Error']]);
});
