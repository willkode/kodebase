// Entity automation handler: syncs NewsletterSubscriber records to the Resend "KodeBase" audience.
// Triggered on create/update/delete of NewsletterSubscriber.

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const AUDIENCE_ID = Deno.env.get('RESEND_KODEBASE_AUDIENCE_ID');

async function resendFetch(path, options = {}) {
  const res = await fetch(`https://api.resend.com${path}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let body;
  try { body = text ? JSON.parse(text) : {}; } catch { body = { raw: text }; }
  return { ok: res.ok, status: res.status, body };
}

Deno.serve(async (req) => {
  try {
    if (!RESEND_API_KEY || !AUDIENCE_ID) {
      console.error('Missing RESEND_API_KEY or RESEND_KODEBASE_AUDIENCE_ID');
      return Response.json({ error: 'Resend not configured' }, { status: 500 });
    }

    const payload = await req.json();
    const { event, data, old_data } = payload || {};

    const record = data || old_data;
    if (!record || !record.email) {
      return Response.json({ skipped: 'no email' });
    }
    const email = String(record.email).trim().toLowerCase();

    // DELETE event — remove from audience
    if (event?.type === 'delete') {
      const r = await resendFetch(`/audiences/${AUDIENCE_ID}/contacts/${encodeURIComponent(email)}`, { method: 'DELETE' });
      console.log('Resend delete', email, r.status, r.body);
      return Response.json({ ok: r.ok, action: 'deleted' });
    }

    const status = record.status || 'subscribed';
    const unsubscribed = status !== 'subscribed';

    // Try to create the contact first (idempotent-ish: 409/422 → fall back to update by email)
    const createRes = await resendFetch(`/audiences/${AUDIENCE_ID}/contacts`, {
      method: 'POST',
      body: JSON.stringify({
        email,
        first_name: record.first_name || '',
        unsubscribed,
      }),
    });

    if (createRes.ok) {
      console.log('Resend created', email);
      return Response.json({ ok: true, action: 'created' });
    }

    // Fallback: update by email
    const updateRes = await resendFetch(`/audiences/${AUDIENCE_ID}/contacts/${encodeURIComponent(email)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        first_name: record.first_name || '',
        unsubscribed,
      }),
    });

    console.log('Resend update', email, updateRes.status, updateRes.body);
    return Response.json({ ok: updateRes.ok, action: 'updated', create_status: createRes.status });
  } catch (error) {
    console.error('syncSubscriberToResend error', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});