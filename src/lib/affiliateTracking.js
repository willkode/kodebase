// Affiliate referral tracking utility (frontend).
// Stores affiliate attribution in localStorage with a 90-day expiration.
// Reads ?ref=CODE from the URL on every page load and creates/updates a click record.

import { base44 } from '@/api/base44Client';

const STORAGE_KEY = 'kb_affiliate_ref';
const VISITOR_KEY = 'kb_visitor_id';
const COOKIE_DAYS = 90;

function getOrCreateVisitorId() {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return 'v_anon_' + Date.now();
  }
}

function readStoredRef() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.attribution_expires_date) return null;
    if (new Date(parsed.attribution_expires_date) < new Date()) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredRef(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // storage unavailable — silently ignore
  }
}

export function getStoredAffiliateRef() {
  return readStoredRef();
}

export function clearAffiliateRef() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
}

// Call on app load. If ?ref=CODE present, capture attribution + log a click.
export async function captureAffiliateRefFromUrl() {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const code = params.get('ref');
  if (!code) return;

  const visitorId = getOrCreateVisitorId();
  const now = new Date();
  const expires = new Date(now.getTime() + COOKIE_DAYS * 24 * 60 * 60 * 1000);

  const existing = readStoredRef();
  const isNewAttribution = !existing || existing.affiliate_code !== code;

  const refData = {
    affiliate_code: code,
    visitor_id: visitorId,
    first_click_date: existing?.first_click_date || now.toISOString(),
    last_click_date: now.toISOString(),
    attribution_expires_date: expires.toISOString(),
    landing_url: window.location.href,
    referrer_url: document.referrer || '',
    utm_source: params.get('utm_source') || existing?.utm_source || '',
    utm_medium: params.get('utm_medium') || existing?.utm_medium || '',
    utm_campaign: params.get('utm_campaign') || existing?.utm_campaign || '',
    utm_content: params.get('utm_content') || existing?.utm_content || '',
    utm_term: params.get('utm_term') || existing?.utm_term || '',
  };

  writeStoredRef(refData);

  // Log click via backend (validates affiliate code + status server-side).
  try {
    await base44.functions.invoke('trackAffiliateClick', {
      affiliate_code: code,
      visitor_id: visitorId,
      landing_url: refData.landing_url,
      referrer_url: refData.referrer_url,
      user_agent: navigator.userAgent || '',
      utm_source: refData.utm_source,
      utm_medium: refData.utm_medium,
      utm_campaign: refData.utm_campaign,
      utm_content: refData.utm_content,
      utm_term: refData.utm_term,
      is_new_attribution: isNewAttribution,
    });
  } catch {
    // Non-blocking — never break navigation if tracking fails.
  }

  // GA4: custom affiliate_click event — non-blocking
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'affiliate_click', {
        affiliate_code: code,
        is_new_attribution: isNewAttribution,
        utm_source: refData.utm_source || '',
        utm_medium: refData.utm_medium || '',
        utm_campaign: refData.utm_campaign || '',
      });
    }
  } catch {
    // ignore
  }
}