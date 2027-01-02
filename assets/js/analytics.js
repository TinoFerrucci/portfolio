// Private visit statistics (Umami, self-hosted). No cookies, no personal data:
// message and question text is never sent here. See "Analytics" in README.md.
(function () {
    'use strict';
    const SITE = 'constantinoferrucci.com.ar';
    const WEBSITE_ID = 'f7590e59-1bce-4832-8d29-c6e1aea0f7df';
    if (location.hostname !== SITE) return;

    // ?stats=off stops counting this browser (for the owner); ?stats=on undoes it.
    const choice = new URLSearchParams(location.search).get('stats');
    let entryReferrer = null;
    try {
        if (choice === 'off') localStorage.setItem('umami.disabled', '1');
        if (choice === 'on') localStorage.removeItem('umami.disabled');
        if (localStorage.getItem('umami.disabled')) return;
        // Saved by the English page before it sends a Spanish reader to /es/.
        entryReferrer = sessionStorage.getItem('entryReferrer');
        sessionStorage.removeItem('entryReferrer');
    } catch (e) { /* storage blocked: measure without it */ }

    window.siteStatsBeforeSend = (type, payload) =>
        entryReferrer && payload ? { ...payload, referrer: entryReferrer } : payload;

    const queue = [];
    const track = (name, data) => {
        if (window.umami) window.umami.track(name, data);
        else if (queue.length < 50) queue.push([name, data]);
    };

    const script = document.createElement('script');
    script.src = '/stats/script.js';
    script.dataset.websiteId = WEBSITE_ID;
    script.dataset.domains = SITE;
    script.dataset.doNotTrack = 'true';
    script.dataset.excludeHash = 'true';
    script.dataset.performance = 'true';
    script.dataset.beforeSend = 'siteStatsBeforeSend';
    script.onload = () => queue.splice(0).forEach(args => track(...args));
    document.head.appendChild(script);

    const lang = document.documentElement.lang;
    const sectionOf = el => el.closest('section[id], nav, footer, dialog')?.id
        || el.closest('nav, footer')?.tagName.toLowerCase() || 'page';

    // What gets looked at: whatever crosses the middle of the screen, once per
    // visit to the page at each of these total times.
    const LEVELS = [[1, 'view'], [10, 'read'], [30, 'long-read']];
    const seconds = new Map();
    const onScreen = new Set();
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry =>
            onScreen[entry.isIntersecting ? 'add' : 'delete'](entry.target)
        ), { rootMargin: '-50% 0px -50% 0px' });
        document.querySelectorAll('main section[id], [id^="project-"], [id^="exp-"]').forEach(el => observer.observe(el));
        setInterval(() => {
            if (document.hidden) return;
            onScreen.forEach(el => {
                const total = (seconds.get(el) || 0) + 1;
                seconds.set(el, total);
                const level = LEVELS.find(([limit]) => limit === total);
                if (!level) return;
                const kind = el.tagName === 'SECTION' ? 'section' : 'item';
                track(`${kind}-${level[1]}`, { [kind]: el.id, lang });
            });
        }, 1000);
    }

    // What gets clicked. Names do not depend on the page language.
    const BUTTONS = {
        cmdkTrigger: 'Command palette', cmdkClose: 'Close command palette', themeToggle: 'Theme',
        langToggle: 'Language', hamburger: 'Menu', advancedBtn: 'Assistant: options',
        clearBtn: 'Assistant: clear', retryModelsBtn: 'Assistant: retry', sendBtn: 'Assistant: send',
        jumpLatestBtn: 'Assistant: latest', toTop: 'Back to top'
    };
    const describe = el => {
        if (el.matches('.lang-toggle')) return 'Language';
        if (BUTTONS[el.id]) return BUTTONS[el.id];
        if (el.matches('.suggestion')) return `Assistant: suggestion ${[...el.parentElement.children].indexOf(el) + 1}`;
        if (el.matches('form button[type="submit"]')) return 'Contact: send';
        if (!el.href) return el.dataset.i18n || el.id || 'Other button';
        if (el.hasAttribute('download')) return 'Download CV';
        const url = new URL(el.href);
        if (url.protocol === 'mailto:') return 'Email';
        if (url.origin !== location.origin) return url.hostname.replace(/^www\./, '') + url.pathname.replace(/\/$/, '');
        return url.pathname.replace(/^\/es\//, '/') + url.hash;
    };
    // auxclick covers links opened in a new tab with the middle button.
    ['click', 'auxclick'].forEach(type => document.addEventListener(type, event => {
        if (type === 'auxclick' && event.button !== 1) return;
        const el = event.target.closest?.('a[href], button');
        if (el) track('click', { target: describe(el), section: sectionOf(el), lang });
    }, true));

    // Results that only app.js knows about.
    document.addEventListener('site:track', event => track(event.detail.name, { ...event.detail.data, lang }));
})();
