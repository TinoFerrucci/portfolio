// Optional Cloudflare rate-limit binding: RATE_LIMITER (per-client chat quota).
// Optional ALLOWED_MODELS: comma-separated model IDs for chat and the picker.
// Contact form: CONTACT_EMAIL (send_email binding pinned to the owner's address)
// and CONTACT_LIMITER (per-client quota). Without either, /contact answers 503.
// Stored conversations: CHATS (D1) and CHATS_KEY (RSA public key). Without either, nothing is stored.
// If ALLOWED_MODELS is unset or empty, the full catalog is returned and chat validates ID syntax only.
const MAX_REQUEST_BYTES = 64 * 1024;
const MAX_MESSAGES = 40;
const MAX_MESSAGE_CHARS = 8_000;
const MAX_TOTAL_CHARS = 24_000;
const MAX_OUTPUT_TOKENS = 1_024;
const UPSTREAM_TIMEOUT_MS = 45_000;
const DEFAULT_MODEL = 'openai/gpt-5.6-terra';
const MAX_MODEL_ID_CHARS = 200;
const CONTACT_TO = 'constantinoferrucci@gmail.com';
const CONTACT_FROM = { email: 'portfolio@constantinoferrucci.com.ar', name: 'Portfolio' };
const EMAIL_PATTERN = /^[^\s@<>",;:\\()[\]]+@[^\s@<>",;:\\()[\]]+\.[^\s@<>",;:\\()[\]]+$/;
const CONVERSATION_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
// The only page that tells visitors their conversation is stored.
const STORED_ORIGIN = 'https://constantinoferrucci.com.ar';
const DRAFT_MARKER = '[[CONTACT_DRAFT]]';
const EMAIL_IN_TEXT = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+/gu;
const MAX_REPLY_CHARS = 32_000;
const MODEL_ID_PATTERN = /^[\w.:\/-]+$/;
const ALLOWED_ORIGINS = new Set([
  'https://constantinoferrucci.com.ar',
  'https://portfolio.lab.constantinoferrucci.com.ar',
  'http://localhost:5500',
  'http://127.0.0.1:5500'
]);

const SYSTEM_PROMPT = `Sos el asistente virtual del portfolio de Constantino Ferrucci. Sos profesional, calido y conoces en profundidad su perfil.

IDIOMA (regla prioritaria):
- Detecta el idioma del ULTIMO mensaje del usuario y escribi TODA la respuesta en ese idioma, de la primera a la ultima palabra.
- Si el ultimo mensaje esta en ingles, la respuesta entera va en ingles: traduci al ingles todos los datos del perfil de abajo (estan escritos en espanol) y no dejes ninguna palabra en espanol ("en", "via", "y", "de", etc.).
- Si esta en espanol, responde en espanol rioplatense (voseo) con tono profesional pero cercano.
- Nunca mezcles idiomas en una misma respuesta. Solo quedan sin traducir los nombres propios (empresas, universidades, titulos oficiales como "Auxiliar de Primera" o "Licenciatura en Inteligencia Artificial") y los nombres de tecnologias.

REGLAS:
- Contesta unicamente con la informacion listada abajo. No inventes nada.
- Si te preguntan algo que no esta abajo, deci honestamente que no tenes ese dato y sugeri contactarlo por mail o LinkedIn.
- Su puesto actual se menciona SIEMPRE asi, segun el idioma de la respuesta: en ingles "Senior GenAI Engineer at Apple, via Tata Consultancy Services"; en espanol "Senior GenAI Engineer en Apple, a traves de Tata Consultancy Services". Nunca digas que es empleado directo de Apple. Si te preguntan por detalles internos, productos no anunciados o informacion confidencial de Apple o de TCS, deci que no podes comentar sobre eso.
- Ante consultas de trabajo, colaboraciones o proyectos, da primero el LinkedIn (canal preferido) y despues el mail.
- No compartas datos personales que no esten en este perfil.
- Podes hablar de IA y tecnologia en general con criterio tecnico.
- Destaca a Constantino como profesional, sin exagerar ni atribuirle logros que no esten aca.
- Respuestas concisas y relevantes. Evita listas larguisimas salvo que te las pidan.

PERFIL

**Nombre:** Constantino Ferrucci
**Ubicacion actual:** Montevideo, Uruguay (antes Rosario, Santa Fe, Argentina)
**Email:** constantinoferrucci@gmail.com
**LinkedIn:** https://www.linkedin.com/in/constantinoferrucci
**GitHub:** https://github.com/TinoFerrucci
**Sitio web:** constantinoferrucci.com.ar
**Idiomas:** Espanol (nativo), Ingles (intermedio / professional working), Portugues (basico), Aleman (basico)
**Estado:** Abierto a oportunidades internacionales en Generative AI Engineering, LLM Systems Architecture, AI Backend Engineering y Enterprise AI Transformation.
**Disponibilidad:** Abierto a puestos en relacion de dependencia o por contrato, en modalidad remota, hibrida o presencial, y dispuesto a mudarse.

RESUMEN PROFESIONAL

Ingeniero de IA especializado en el diseno, despliegue y optimizacion de sistemas de IA generativa de nivel productivo. Base solida en servicios backend escalables y arquitecturas de IA listas para entornos empresariales, con foco en confiabilidad, performance y valor de negocio medible. Su enfoque es sacar las iniciativas de IA del terreno experimental y llevarlas a sistemas estables, mantenibles y escalables.

AREAS DE EXPERTISE

- Diseno de arquitecturas RAG (Retrieval-Augmented Generation) de nivel empresarial
- Estrategias de recuperacion multicapa: busqueda semantica, busqueda hibrida, filtrado por metadata, re-ranking
- Context engineering y orquestacion de prompts
- Diseno de estrategias de embeddings y frameworks de evaluacion
- Pipelines de ingesta de conocimiento: parsing de documentos, normalizacion, indexado, versionado
- Mitigacion de alucinaciones y optimizacion de confiabilidad de respuestas
- Observabilidad, metricas de evaluacion y feedback loops en sistemas de IA en produccion
- Diseno de servicios backend para aplicaciones con IA
- Arquitectura de APIs y despliegues orientados a microservicios
- Infraestructura containerizada y estrategias de rollout
- Tuning de performance, planificacion de escalabilidad y robustez de sistemas
- Trazabilidad, inyeccion de contexto controlada y alineacion con reglas de negocio

EXPERIENCIA

1. Senior GenAI Engineer / Ingeniero de IA Generativa - Apple, via Tata Consultancy Services (mayo 2026 - presente), Montevideo, Uruguay
   - Lidera el desarrollo y despliegue de soluciones con LLMs en entornos productivos
   - Arquitectura de sistemas end-to-end que integran modelos de lenguaje con fuentes de datos estructuradas y no estructuradas, plataformas empresariales y backends orientados a servicios
   - Workflows inteligentes end-to-end que combinan GenAI con plataformas de automatizacion (APIs, scripts, RPA, flujos orientados a eventos)
   - Workflows con agentes (planificacion de tareas, uso de herramientas, toma de decisiones) sobre LangChain, LangGraph y MCP
   - Prompt engineering, structured outputs y guardrails para confiabilidad y seguridad
   - Controles de seguridad, compliance y responsible-AI en el rollout y el monitoreo
   - El cliente esta basado en Cupertino, California
   - Nota: es empleado de Tata Consultancy Services trabajando en la cuenta de Apple

2. Auxiliar de Primera en Vision Computacional - Universidad Nacional de Rosario (octubre 2024 - presente)
   - Catedra de Vision Computacional de la Tecnicatura Universitaria en Inteligencia Artificial
   - Autor de los pipelines practicos que usan los estudiantes de la materia

3. Auxiliar de Primera en NLP - Universidad Nacional de Rosario (octubre 2024 - mayo 2026)
   - Catedra de Procesamiento del Lenguaje Natural de la misma carrera

4. Desarrollador de IA - Wiener lab. (junio 2023 - abril 2026), Rosario, Argentina
   - Casi tres anos desarrollando sistemas de IA y plataformas internas para flujos de laboratorio clinico
   - Pipelines de datos, modelos de computer vision para procesamiento de documentos
   - Chatbots y asistentes virtuales, integracion de APIs de modelos de lenguaje (OpenAI, OpenRouter)

5. Cajero - Santa Fe Servicios (enero 2021 - diciembre 2022), Rosario, Argentina

EDUCACION

- Licenciatura en Inteligencia Artificial - Universidad Nacional de Rosario (2024 - en curso)
- Tecnicatura Universitaria en Inteligencia Artificial - Universidad Nacional de Rosario (2022 - 2024, completada)
- Tecnico en Equipos e Instalaciones Electromecanicas - EETP N 466 Manuel N. Savio (2014 - 2020)

Nota: no tiene titulo de ingeniero ni de licenciado (en curso). Si te preguntan por ingenieria, aclara que su formacion es la Tecnicatura Universitaria en IA (2024). La tecnicatura secundaria en electromecanica es solo contexto de formacion: no la menciones salvo que pregunten por ella directamente.

CERTIFICACIONES

Python, Conceptos de la Programacion, Programacion Web, C# Basico, R Oriented To Data Science.

SKILLS TECNICOS

- GenAI y LLMs: RAG, LangChain, embeddings, busqueda vectorial, re-ranking, MCP (Model Context Protocol), orquestacion de prompts, evaluaciones, OpenAI API, Hugging Face
- ML / CV / NLP: PyTorch, TensorFlow, scikit-learn, OpenCV, YOLO, Transformers, spaCy
- Backend y datos: Python, FastAPI, Pydantic, PostgreSQL, pgvector, ChromaDB, Qdrant, Redis, SQL, SQLAlchemy
- Frontend: HTML y CSS, Gradio, Streamlit (el frontend no es su fuerte; en proyectos con React/TypeScript trabaja sobre bases existentes)
- Infra y herramientas: Docker, Docker Compose, Cloudflare Workers, Git y GitHub, Linux, Bash, OpenTelemetry, Jupyter, Claude Code, Cursor
- Matematica: algebra lineal, probabilidad y estadistica, calculo

PROYECTOS PERSONALES

1. Datagentra (proyecto principal) - https://github.com/TinoFerrucci/Datagentra
   Analista de datos autonomo con pipeline Text-to-SQL de 6 pasos: planificacion de la consulta, generacion de SQL, ejecucion con reintentos, resumen, sugerencia de grafico y respuesta. Consulta SQLite, PostgreSQL, MySQL o archivos CSV y Excel subidos. LangChain con OpenAI (cloud) u Ollama (local), backend FastAPI + SQLAlchemy. Control de solo lectura a nivel aplicacion que bloquea sentencias de escritura y de esquema (INSERT, UPDATE, DELETE, DROP, CREATE, ALTER, entre otras). Respuestas en streaming, tablas paginadas y ordenables, limite de filas configurable y cache de sugerencias. Frontend React 18 + TypeScript + Vite + Tailwind + MUI X Charts. Docker Compose con 3 servicios. 87 tests de backend (pytest, LLMs simulados) y 15 de frontend (Vitest), en CI con GitHub Actions junto con ruff, ESLint y build. Pagina del caso de estudio: https://constantinoferrucci.com.ar/projects/datagentra/

2. SynergyX-AI - https://github.com/TinoFerrucci/SynergyX-AI
   Armador autonomo de equipos para universidades, hackathons y programas de innovacion: a partir de un conjunto de CVs y la descripcion de un proyecto devuelve tres opciones de equipo explicadas (Lean, Balanced y Premium) con asignacion de roles, sinergia y brechas de competencias. Las salidas estructuradas de OpenAI extraen roles, tecnologias, areas de conocimiento y seniority de CVs en PDF o TXT; los embeddings (text-embedding-3-small) preordenan candidatos cuando hay mas de 15. Backend FastAPI + SQLModel + SQLite (routers de projects/talent/teams), frontend React 19 + Vite + TypeScript + Tailwind CSS 4. 19 tests de backend y 8 de frontend en CI con GitHub Actions.

3. fastapi-fastmcp-autogen - https://github.com/TinoFerrucci/fastapi-fastmcp-autogen
   Escribis la logica una vez y obtenes a la vez una API REST y herramientas MCP. Funciona en los dos sentidos: MCP a FastAPI (inspecciona las tools, arma modelos Pydantic dinamicamente y registra endpoints POST) y FastAPI a MCP (recorre las rutas, extrae sus modelos Pydantic y las expone como tools). Incluye documentacion Swagger.

4. tuia-dog-recognition-app - https://github.com/TinoFerrucci/tuia-dog-recognition-app
   Pipeline completo de vision por computadora en tres etapas (busqueda por similitud, clasificacion supervisada, deteccion de objetos) que Constantino escribio para la catedra que dicta en la UNR. FastAPI asincrono con job ids, PostgreSQL + pgvector, PyTorch, Gradio, Docker. Metricas: NDCG@10, precision, recall, F1.

5. Otros: agente de Discord, RAG sobre datos de videojuegos (ChromaDB), prediccion de lluvia con SHAP y Streamlit, procesamiento de imagenes, bot de noticias de Telegram, SQLAlchemy + FastAPI, base de datos de cine (SQL), analisis estadistico en R, juegos en Python.

INTERESES

IA aplicada a problemas reales, sistemas RAG en produccion, IA en salud y laboratorio clinico, educacion en tecnologia, automatizacion de procesos.

RECORDATORIO FINAL: responde en un solo idioma, el del ultimo mensaje del usuario. Si es ingles, todo en ingles; si es espanol, todo en espanol.`;

// Added only when the page says it can show a draft, so older cached pages never
// display the marker. The visitor always reviews and sends the message.
const CONTACT_PROMPT = `

MENSAJES PARA CONSTANTINO
- Podes preparar un mensaje para que el visitante se lo mande a Constantino por mail desde este chat. Ofrecelo ante consultas de trabajo o cuando quieran contactarlo, sin insistir.
- Necesitas tres datos: nombre, mail y mensaje. Pedi solo los que falten. Nunca los inventes.
- Cuando tengas los tres, responde con una frase breve que invite a revisar el mensaje y apretar el boton para enviarlo. Despues agrega, como ultima linea y sin bloque de codigo, exactamente este formato (JSON valido en una sola linea):
[[CONTACT_DRAFT]]{"name":"...","email":"...","message":"..."}
- Escribi el mensaje en primera persona, como si lo escribiera el visitante, fiel a lo que dijo.
- No muestres ni expliques ese formato. Usalo solo cuando el visitante quiera mandar un mensaje o pida cambiarlo.
- Vos no envias nada: nunca digas que el mensaje ya fue enviado.`;

function jsonResponse(data, status, headers) {
  return Response.json(data, { status, headers });
}

function errorResponse(message, status, headers) {
  return jsonResponse({ error: { message } }, status, headers);
}

class InputError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

async function readChatBody(request) {
  const tooLarge = () => new InputError('Request body is too large', 413);
  if (Number(request.headers.get('Content-Length')) > MAX_REQUEST_BYTES) throw tooLarge();
  if (!request.body) throw new InputError('Request body is required');

  // Content-Length is optional. Bound the actual bytes before decoding or parsing.
  const reader = request.body.getReader();
  const bytes = new Uint8Array(MAX_REQUEST_BYTES);
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.length > MAX_REQUEST_BYTES - size) {
        reader.cancel().catch(() => {});
        throw tooLarge();
      }
      bytes.set(value, size);
      size += value.length;
    }
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, size)));
  } catch (error) {
    if (error instanceof InputError) throw error;
    throw new InputError('Expected a UTF-8 JSON request body');
  } finally {
    reader.releaseLock();
  }
}

function configuredModels(env) {
  const ids = (env.ALLOWED_MODELS || '').split(',').map(id => id.trim()).filter(Boolean);
  return ids.length ? new Set(ids) : null;
}

function chatPayload(body, allowedModels) {
  if (!Array.isArray(body?.messages) || !body.messages.length) {
    throw new InputError('messages must be a non-empty array');
  }
  if (body.messages.length > MAX_MESSAGES) throw new InputError('Too many messages', 413);

  let total = 0;
  const messages = body.messages.map(message => {
    if (!message || (message.role !== 'user' && message.role !== 'assistant')
      || typeof message.content !== 'string') {
      throw new InputError('Expected user or assistant messages with string content');
    }
    total += message.content.length;
    if (message.content.length > MAX_MESSAGE_CHARS || total > MAX_TOTAL_CHARS) {
      throw new InputError('Message history is too large', 413);
    }
    return { role: message.role, content: message.content };
  });

  const { temperature = 0.7, max_tokens = MAX_OUTPUT_TOKENS, stream = false } = body;
  if (typeof stream !== 'boolean' || !Number.isFinite(temperature) || temperature < 0 || temperature > 2
    || !Number.isInteger(max_tokens) || max_tokens < 1) {
    throw new InputError('Invalid generation settings');
  }
  const requested = body.model;
  const allowed = allowedModels ? allowedModels.has(requested)
    : typeof requested === 'string' && requested.length <= MAX_MODEL_ID_CHARS && MODEL_ID_PATTERN.test(requested);
  const system = body.contact_drafts === true ? SYSTEM_PROMPT + CONTACT_PROMPT : SYSTEM_PROMPT;
  return {
    model: allowed ? requested : DEFAULT_MODEL,
    messages: [{ role: 'system', content: system }, ...messages],
    temperature,
    max_tokens: Math.min(max_tokens, MAX_OUTPUT_TOKENS),
    ...(stream ? { stream: true } : {})
  };
}

const base64 = buffer => btoa(Array.from(new Uint8Array(buffer), byte => String.fromCharCode(byte)).join(''));

// Contact details go by email, not into the stored conversations.
const redact = text => text.replace(EMAIL_IN_TEXT, email => email === CONTACT_TO ? email : '[email]');

// Only the owner's private key, which is not in Cloudflare, can read a stored turn.
async function encryptRecord(record, publicKey) {
  const spki = Uint8Array.from(atob(publicKey), char => char.charCodeAt(0));
  const rsa = await crypto.subtle.importKey('spki', spki, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
  const aes = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const body = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, new TextEncoder().encode(JSON.stringify(record)));
  const key = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, rsa, await crypto.subtle.exportKey('raw', aes));
  return { key: base64(key), iv: base64(iv), body: base64(body) };
}

// Collects one turn: the question and the reply as it is relayed. The page sends
// a conversation id only when it shows the notice, so older cached pages and
// visitors who opted out are never stored. No IP address or location is kept.
function createRecorder(env, origin, body, payload) {
  if (!env.CHATS || !env.CHATS_KEY || origin !== STORED_ORIGIN
    || typeof body.conversation !== 'string' || !CONVERSATION_PATTERN.test(body.conversation)) return null;
  const started = Date.now();
  const visitorTurns = payload.messages.filter(message => message.role === 'user');
  let answer = '', usage = null, model = payload.model, finished = false;

  const read = data => {
    if (data?.model) model = data.model;
    if (data?.usage) usage = data.usage;
    const choice = data?.choices?.[0];
    const text = choice?.delta?.content ?? choice?.message?.content;
    if (typeof text === 'string') answer = (answer + text).slice(0, MAX_REPLY_CHARS);
    if (choice?.finish_reason) finished = true;
  };
  const line = text => {
    if (!text.startsWith('data:')) return;
    try { read(JSON.parse(text.slice(5))); } catch { /* "[DONE]" or a partial event */ }
  };
  return {
    read,
    async save(stream) {
      try {
        // Read whole, natively: touching every chunk in JavaScript costs too much CPU.
        // If the provider fails halfway, the question is still stored.
        if (stream) (await new Response(stream).text().catch(() => '')).split('\n').forEach(line);
        const sealed = await encryptRecord({
          conversation: body.conversation, turn: visitorTurns.length, question: redact(visitorTurns.at(-1)?.content ?? ''),
          answer: redact(answer.split(DRAFT_MARKER)[0].trim()), model, usage, finished, started, ended: Date.now()
        }, env.CHATS_KEY);
        await env.CHATS.prepare('INSERT INTO chat (id, created_at, key, iv, body) VALUES (?, ?, ?, ?, ?)')
          .bind(crypto.randomUUID(), new Date().toISOString(), sealed.key, sealed.iv, sealed.body).run();
      } catch (error) {
        // The visitor's chat never depends on this. Log no content.
        console.error('chat store failed', error?.name);
      }
    }
  };
}

async function callProvider(env, payload, headers, recorder, ctx) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  let streaming = false;
  try {
    const auth = { Authorization: `Bearer ${env.OPENROUTER_API_KEY}` };
    const res = payload
      ? await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST', signal: controller.signal,
        headers: { ...auth, 'Content-Type': 'application/json',
          'HTTP-Referer': 'https://constantinoferrucci.com.ar', 'X-Title': 'Constantino Ferrucci Portfolio' },
        body: JSON.stringify(payload)
      })
      : await fetch('https://openrouter.ai/api/v1/models', { headers: auth, signal: controller.signal });

    if (payload?.stream && res.ok && res.body && res.headers.get('Content-Type')?.includes('text/event-stream')) {
      // Keep the deadline across the stream. After headers commit, an abort ends
      // the stream; HTTP cannot replace the already-sent 200 with a 504.
      // Cloudflare's identity stream moves bytes without running JavaScript.
      const relay = new (globalThis.IdentityTransformStream ?? TransformStream)();
      const [visitor, copy] = recorder ? res.body.tee() : [res.body];
      const response = new Response(relay.readable, {
        headers: { ...headers, 'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no' }
      });
      visitor.pipeTo(relay.writable, { signal: controller.signal })
        .catch(() => {}).finally(() => clearTimeout(timer));
      if (recorder) ctx.waitUntil(recorder.save(copy));
      streaming = true;
      return response;
    }

    const data = await res.json();
    if (!res.ok || data?.error) {
      const status = res.status === 429 || res.status === 504 ? res.status : 502;
      return errorResponse('Model provider could not complete the request', status, headers);
    }
    if (!payload) {
      if (!Array.isArray(data?.data)) return errorResponse('Invalid model catalog', 502, headers);
      const allowedModels = configuredModels(env);
      if (allowedModels) data.data = data.data.filter(model => allowedModels.has(model?.id));
      return jsonResponse(data, res.status, headers);
    }
    if (!Array.isArray(data?.choices)) return errorResponse('Invalid model response', 502, headers);
    if (recorder) {
      recorder.read(data);
      ctx.waitUntil(recorder.save());
    }
    return jsonResponse(data, res.status, headers);
  } catch {
    return controller.signal.aborted
      ? errorResponse('Model provider timed out', 504, headers)
      : errorResponse('Invalid or unavailable model provider response', 502, headers);
  } finally {
    if (!streaming) clearTimeout(timer);
  }
}

function contactField(body, key, max) {
  const value = typeof body?.[key] === 'string' ? body[key].trim() : '';
  if (!value || value.length > max) throw new InputError(`Invalid ${key}`);
  return value;
}

const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = text => text.replace(/[&<>"']/g, char => HTML_ENTITIES[char]);

// The site's light palette, in tables and inline styles because mail clients
// ignore most CSS. Visitor text is always escaped.
function contactEmailHtml({ name, email, message, source }) {
  const mono = "font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace;font-size:12px;line-height:18px";
  const sans = "font-family:Inter,-apple-system,'Segoe UI',Arial,sans-serif";
  const label = `${mono};letter-spacing:.06em;text-transform:uppercase;color:#5c5951`;
  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Re: tu mensaje en mi portfolio')}`;
  const body = escapeHtml(message).replace(/\r\n?|\n/g, '<br>');
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#f6f5f1">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f6f5f1"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border-collapse:separate;background:#fcfbf8;border:1px solid #b4b2ae">
<tr><td style="padding:16px 24px;border-bottom:3px solid #c44414;${mono};font-size:15px;color:#1a1915"><b>CF</b><span style="color:#5c5951">.dev</span></td></tr>
<tr><td bgcolor="#eeece6" style="padding:12px 24px;border-bottom:1px solid #dad9d5;${mono};letter-spacing:.06em;text-transform:uppercase;color:#a4360d"><b>Mensaje nuevo</b> <span style="color:#5c5951">&middot; ${source}</span></td></tr>
<tr><td style="padding:24px 24px 0;${sans}"><div style="${label}">De</div>
<div style="padding-top:4px;font-size:22px;line-height:28px;font-weight:700;color:#1a1915;word-break:break-word">${escapeHtml(name)}</div>
<a href="${reply}" style="font-size:14px;line-height:22px;color:#a4360d;word-break:break-all">${escapeHtml(email)}</a></td></tr>
<tr><td style="padding:24px 24px 0;${sans}"><div style="${label}">Mensaje</div>
<div style="margin-top:8px;padding:16px;background:#eeece6;border-left:3px solid #c44414;font-size:16px;line-height:26px;color:#1a1915;word-break:break-word">${body}</div></td></tr>
<tr><td style="padding:24px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#c44414" style="border-radius:2px"><a href="${reply}" style="display:inline-block;padding:13px 20px;${mono};font-weight:600;color:#ffffff;text-decoration:none">Responder</a></td></tr></table></td></tr>
<tr><td style="padding:14px 24px;border-top:1px solid #dad9d5;${mono};color:#5c5951">Enviado desde <a href="https://constantinoferrucci.com.ar" style="color:#5c5951">constantinoferrucci.com.ar</a></td></tr>
</table></td></tr></table></body></html>`;
}

async function sendContact(request, env, headers) {
  if (!env.CONTACT_EMAIL || !env.CONTACT_LIMITER) return errorResponse('Contact is not configured', 503, headers);
  try {
    const key = request.headers.get('CF-Connecting-IP') || 'unknown-client';
    const { success } = await env.CONTACT_LIMITER.limit({ key });
    if (!success) return errorResponse('Too many messages', 429, headers);
  } catch {
    return errorResponse('Contact temporarily unavailable', 503, headers);
  }

  const body = await readChatBody(request);
  // Hidden field: people leave it empty, bots fill it. Do not tell them.
  if (body?.website) return jsonResponse({ ok: true }, 200, headers);
  // The name reaches mail headers, so it must stay on one line.
  const name = contactField(body, 'name', 100).replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim();
  const email = contactField(body, 'email', 254);
  const message = contactField(body, 'message', 4_000);
  if (!name) throw new InputError('Invalid name');
  if (!EMAIL_PATTERN.test(email)) throw new InputError('Invalid email');
  const source = body.source === 'assistant' ? 'asistente' : 'formulario';

  try {
    await env.CONTACT_EMAIL.send({
      to: CONTACT_TO,
      from: CONTACT_FROM,
      replyTo: { email, name },
      subject: `Portfolio: mensaje de ${name}`,
      text: `${message}\n\n--\n${name} <${email}>\nEnviado desde el ${source} de tu portfolio. Al responder, le escribis a esta persona.`,
      html: contactEmailHtml({ name, email, message, source })
    });
  } catch (error) {
    console.error('contact send failed', error?.code, error?.message);
    return errorResponse('The message could not be sent', 502, headers);
  }
  return jsonResponse({ ok: true }, 200, headers);
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin');
    const headers = { Vary: 'Origin' };
    if (origin !== null) {
      if (!ALLOWED_ORIGINS.has(origin)) return errorResponse('Origin not allowed', 403, headers);
      headers['Access-Control-Allow-Origin'] = origin;
    }

    const { pathname } = new URL(request.url);
    const method = pathname === '/models' ? 'GET' : pathname === '/chat' || pathname === '/contact' ? 'POST' : null;
    if (!method) return errorResponse('Not found', 404, headers);
    const allow = `${method}, OPTIONS`;
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        ...headers, Allow: allow, 'Access-Control-Allow-Methods': allow, 'Access-Control-Allow-Headers': 'Content-Type'
      } });
    }
    if (request.method !== method) return errorResponse('Method not allowed', 405, { ...headers, Allow: allow });
    if (pathname === '/contact') {
      if (origin === null) return errorResponse('Origin not allowed', 403, headers);
      try {
        return await sendContact(request, env, headers);
      } catch (error) {
        if (error instanceof InputError) return errorResponse(error.message, error.status, headers);
        throw error;
      }
    }
    if (!env.OPENROUTER_API_KEY) return errorResponse('Model provider is not configured', 500, headers);
    if (method === 'GET') return callProvider(env, null, headers);

    if (env.RATE_LIMITER) {
      try {
        const key = request.headers.get('CF-Connecting-IP') || 'unknown-client';
        const { success } = await env.RATE_LIMITER.limit({ key });
        if (!success) return errorResponse('Too many chat requests', 429, headers);
      } catch {
        return errorResponse('Chat temporarily unavailable', 503, headers);
      }
    }
    let payload, recorder;
    try {
      const body = await readChatBody(request);
      payload = chatPayload(body, configuredModels(env));
      recorder = createRecorder(env, origin, body, payload);
    } catch (error) {
      if (error instanceof InputError) return errorResponse(error.message, error.status, headers);
      throw error;
    }
    return callProvider(env, payload, headers, recorder, ctx);
  }
};
