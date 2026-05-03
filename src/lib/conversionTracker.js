// Conversion Intelligence — lightweight client tracker
// Phase 1: page views, sessions, CTA/button clicks, form start/submit,
// scroll depth (25/50/75/100), time on page (sampled), exit intent.
// Privacy: no passwords, no payment fields, no private message content.
// Safety: every call is wrapped — analytics failures NEVER break the app.

import { base44 } from '@/api/base44Client';

const STORAGE_KEYS = {
  ANON: 'kb_ci_anon_id',
  SESSION: 'kb_ci_session_id',
  SESSION_TS: 'kb_ci_session_ts',
};
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 min idle = new session
const IGNORED_PATH_PREFIXES = ['/admin', '/crm', '/Dashboard', '/Settings', '/affiliate/dashboard'];

let _ctx = null; // cached context per page
let _userId = null;
let _scrollMarks = { 25: false, 50: false, 75: false, 100: false };
let _ctaSelector = 'a, button, [role="button"]';
let _formStartedFor = new Set();
let _pageStartedAt = 0;
let _exitFired = false;

function safe(fn) {
  return (...args) => {
    try { return fn(...args); } catch { /* never break */ }
  };
}

function uuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function getOrCreate(key, value) {
  try {
    let v = localStorage.getItem(key);
    if (!v) { v = value; localStorage.setItem(key, v); }
    return v;
  } catch { return value; }
}

function getAnonymousId() {
  return getOrCreate(STORAGE_KEYS.ANON, uuid());
}

function getSessionId() {
  try {
    const now = Date.now();
    const last = parseInt(localStorage.getItem(STORAGE_KEYS.SESSION_TS) || '0', 10);
    let sid = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!sid || !last || now - last > SESSION_TIMEOUT_MS) {
      sid = uuid();
      localStorage.setItem(STORAGE_KEYS.SESSION, sid);
    }
    localStorage.setItem(STORAGE_KEYS.SESSION_TS, String(now));
    return sid;
  } catch { return uuid(); }
}

function detectDevice() {
  const ua = navigator.userAgent || '';
  if (/Tablet|iPad/i.test(ua)) return 'tablet';
  if (/Mobi|Android|iPhone/i.test(ua)) return 'mobile';
  return 'desktop';
}

function detectBrowser() {
  const ua = navigator.userAgent || '';
  if (/Edg\//.test(ua)) return 'edge';
  if (/Chrome\//.test(ua)) return 'chrome';
  if (/Firefox\//.test(ua)) return 'firefox';
  if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) return 'safari';
  return 'other';
}

function detectOS() {
  const p = navigator.platform || '';
  if (/Win/.test(p)) return 'windows';
  if (/Mac/.test(p)) return 'macos';
  if (/Linux/.test(p)) return 'linux';
  if (/iPhone|iPad/.test(p)) return 'ios';
  if (/Android/.test(navigator.userAgent || '')) return 'android';
  return 'other';
}

function classifyPage(path) {
  if (path === '/' || path === '/Home') return 'homepage';
  if (path.startsWith('/services')) return 'service_page';
  if (path.startsWith('/resources') || path.startsWith('/Resources') || path.startsWith('/Videos') || path.startsWith('/PromptLibrary')) return 'resource_page';
  if (path.startsWith('/cart')) return 'checkout_page';
  if (path.startsWith('/Contact') || path.startsWith('/contact')) return 'contact_page';
  if (path.startsWith('/Tools') || path.startsWith('/MVPMapper') || path.startsWith('/CodeReview') || path.startsWith('/PromptAnalyzer') || path.startsWith('/PromptEngine') || path.startsWith('/APILibrary') || path.startsWith('/Sentinel') || path.startsWith('/kodeaudit')) return 'landing_page';
  if (path.startsWith('/Dashboard') || path.startsWith('/Settings')) return 'dashboard_page';
  if (path.startsWith('/admin') || path.startsWith('/crm')) return 'admin_page';
  return 'other';
}

function isTrackedPath(path) {
  if (!path) return false;
  return !IGNORED_PATH_PREFIXES.some((p) => path === p || path.startsWith(p + '/') || path.startsWith(p));
}

function parseUtm(search) {
  const out = {};
  try {
    const p = new URLSearchParams(search || '');
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((k) => {
      const v = p.get(k);
      if (v) out[k] = v;
    });
  } catch { /* noop */ }
  return out;
}

function detectLanguage() {
  try {
    return localStorage.getItem('language') || navigator.language?.split('-')[0] || 'en';
  } catch {
    return 'en';
  }
}

function buildContext() {
  const path = window.location.pathname;
  return {
    anonymous_id: getAnonymousId(),
    session_id: getSessionId(),
    user_id: _userId || undefined,
    page_url: window.location.href,
    page_path: path,
    page_title: document.title,
    page_type: classifyPage(path),
    language: detectLanguage(),
    referrer: document.referrer || '',
    device_type: detectDevice(),
    browser: detectBrowser(),
    operating_system: detectOS(),
    ...parseUtm(window.location.search),
  };
}

// Send via backend (no RLS issues, server adds geo/IP-based fields if available)
const send = (payload) => {
  base44.functions.invoke('trackConversionEvent', payload).catch(() => {
    // Analytics must never surface errors or aborted requests to users.
  });
};

const trackEvent = safe((event_type, event_name, metadata = {}) => {
  if (!_ctx) return;
  if (!isTrackedPath(_ctx.page_path)) return;
  send({ ..._ctx, event_type, event_name, metadata });
});

// ---- Listener wiring ----
const onClick = safe((e) => {
  const el = e.target.closest(_ctaSelector);
  if (!el) return;
  // Skip if disabled or part of a private form
  if (el.closest('form[data-no-track="true"]')) return;

  const text = (el.innerText || el.textContent || '').trim().slice(0, 80);
  const href = el.getAttribute('href') || '';
  const isExternal = href && /^https?:\/\//i.test(href) && !href.includes(window.location.host);
  const isCta = /^(get|start|book|buy|order|subscribe|sign\s?up|join|try|download|contact|hire|request|view\s?services?|submit)/i.test(text)
              || el.matches('[data-cta]')
              || (el.tagName === 'BUTTON' && el.classList.contains('bg-red-600'));

  if (isExternal) {
    trackEvent('external_link_click', text || href, { href });
    return;
  }
  if (isCta) {
    trackEvent('cta_click', text || 'cta', { href, tag: el.tagName.toLowerCase() });
  } else {
    // Sampled generic click (1 in 10) to keep volume sane
    if (Math.random() < 0.1) {
      trackEvent('button_click', text || el.tagName.toLowerCase(), { href });
    }
  }
});

const onFocusIn = safe((e) => {
  const form = e.target.closest && e.target.closest('form');
  if (!form) return;
  if (form.dataset.noTrack === 'true') return;
  const id = form.id || form.getAttribute('name') || form.action || 'form';
  if (_formStartedFor.has(id)) return;
  _formStartedFor.add(id);
  trackEvent('form_start', id, { fields: form.querySelectorAll('input,textarea,select').length });
});

const onSubmit = safe((e) => {
  const form = e.target;
  if (!form || form.dataset.noTrack === 'true') return;
  const id = form.id || form.getAttribute('name') || form.action || 'form';
  trackEvent('form_submit', id);
});

const onScroll = safe(() => {
  const h = document.documentElement;
  const total = (h.scrollHeight - h.clientHeight) || 1;
  const pct = Math.min(100, Math.round((h.scrollTop / total) * 100));
  [25, 50, 75, 100].forEach((m) => {
    if (pct >= m && !_scrollMarks[m]) {
      _scrollMarks[m] = true;
      trackEvent('scroll_depth', `${m}%`, { percent: m });
    }
  });
});

const onBeforeUnload = safe(() => {
  if (_exitFired) return;
  _exitFired = true;
  const seconds = Math.round((Date.now() - _pageStartedAt) / 1000);
  if (seconds > 2) trackEvent('time_on_page', 'time_on_page', { seconds });
});

const onMouseLeave = safe((e) => {
  if (e.clientY <= 0 && !_exitFired) {
    trackEvent('exit_intent', 'exit_intent');
  }
});

let _bound = false;
function bindOnce() {
  if (_bound) return;
  _bound = true;
  document.addEventListener('click', onClick, true);
  document.addEventListener('focusin', onFocusIn, true);
  document.addEventListener('submit', onSubmit, true);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('beforeunload', onBeforeUnload);
  document.addEventListener('mouseleave', onMouseLeave);
}

// ---- Public API ----
export const conversionTracker = {
  setUser: safe((userId) => { _userId = userId || null; }),

  trackPageView: safe((opts = {}) => {
    bindOnce();
    _ctx = buildContext();
    if (!isTrackedPath(_ctx.page_path)) return;

    _scrollMarks = { 25: false, 50: false, 75: false, 100: false };
    _formStartedFor = new Set();
    _pageStartedAt = Date.now();
    _exitFired = false;

    let event_type = 'page_view';
    if (_ctx.page_type === 'service_page') event_type = 'service_view';
    else if (_ctx.page_type === 'blog_post' || /^\/resources\//.test(_ctx.page_path)) event_type = 'blog_view';
    else if (/pricing/i.test(_ctx.page_path)) event_type = 'pricing_view';

    trackEvent(event_type, document.title || _ctx.page_path, opts);
  }),

  track: safe((event_type, event_name, metadata) => trackEvent(event_type, event_name, metadata)),
};

export default conversionTracker;