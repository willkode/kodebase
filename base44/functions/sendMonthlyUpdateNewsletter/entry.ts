import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { Resend } from 'npm:resend';

const resend = new Resend(Deno.env.get('RESEND_API_KEY'));
const LOGO_URL = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png';
const SITE_URL = 'https://kodebase.us';
const BRAND_RED = '#dc2626';
const BG_DARK = '#0a0e17';
const CARD_BG = '#111827';
const BORDER = '#1f2937';
const TEXT = '#e5e7eb';
const MUTED = '#9ca3af';

// Generates and sends a monthly "what's new" newsletter to all subscribers.
// - body { testEmail }: sends only to that address (does NOT create a broadcast or update subscribers)
// - no body / scheduled: creates a NewsletterBroadcast and sends to every subscribed user
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const isScheduled = req.headers.get('x-base44-automation') === 'true';
    let body = {};
    if (req.method === 'POST') { try { body = await req.json(); } catch { /* noop */ } }

    if (!isScheduled) {
      const user = await base44.auth.me().catch(() => null);
      if (!user || user.role !== 'admin') {
        return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
      }
    }

    const testEmail = body.testEmail;
    const lookbackDays = Math.max(7, Math.min(90, parseInt(body.days || 30, 10)));
    const sinceMs = Date.now() - lookbackDays * 24 * 60 * 60 * 1000;
    const within = (rec) => {
      const d = rec.created_date ? new Date(rec.created_date).getTime() : 0;
      return d >= sinceMs;
    };

    // Pull latest content then filter to lookback window in code (more reliable than $gte filters)
    const [blogPostsAll, videosAll, events, promptsAll, servicesAll] = await Promise.all([
      base44.asServiceRole.entities.BlogPost.filter({ status: 'published' }, '-created_date', 30).catch(() => []),
      base44.asServiceRole.entities.Video.filter({ status: 'published' }, '-created_date', 30).catch(() => []),
      base44.asServiceRole.entities.Event.filter({ status: 'upcoming' }, 'date', 4).catch(() => []),
      base44.asServiceRole.entities.PromptTemplate.list('-created_date', 30).catch(() => []),
      base44.asServiceRole.entities.PromptPackageAsset.list('-created_date', 30).catch(() => []),
    ]);

    const blogPosts = blogPostsAll.filter(within).slice(0, 8);
    const videos = videosAll.filter(within).slice(0, 6);
    const prompts = promptsAll.filter(within).slice(0, 5);
    const services = servicesAll.filter(within).slice(0, 5);

    const monthName = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });
    const subject = `What's new at KodeBase — ${monthName}`;
    const html = buildHtml({ monthName, blogPosts, videos, events, prompts, services });

    // Test send — bypass subscriber list and broadcast tracking
    if (testEmail) {
      const { data, error } = await resend.emails.send({
        from: 'KodeBase <noreply@kodebase.us>',
        to: testEmail,
        subject: `[TEST] ${subject}`,
        html,
      });
      if (error) return Response.json({ error: error.message }, { status: 400 });
      return Response.json({ success: true, test: true, id: data?.id, monthName, items: { blogPosts: blogPosts.length, videos: videos.length, events: events.length, prompts: prompts.length, services: services.length } });
    }

    // Production send — create broadcast and email every subscriber
    const subscribers = await base44.asServiceRole.entities.NewsletterSubscriber
      .filter({ status: 'subscribed' })
      .catch(() => []);

    const broadcast = await base44.asServiceRole.entities.NewsletterBroadcast.create({
      subject,
      html,
      from_name: 'KodeBase',
      from_email: 'noreply@kodebase.us',
      status: 'sending',
      recipients_count: subscribers.length,
    });

    if (!subscribers.length) {
      await base44.asServiceRole.entities.NewsletterBroadcast.update(broadcast.id, {
        status: 'failed',
        error_message: 'No subscribers to send to',
      });
      return Response.json({ error: 'No subscribers' }, { status: 400 });
    }

    let success = 0;
    let failed = 0;
    const errors = [];

    for (const sub of subscribers) {
      try {
        const { error } = await resend.emails.send({
          from: 'KodeBase <noreply@kodebase.us>',
          to: sub.email,
          subject,
          html,
        });
        if (error) { failed += 1; errors.push(`${sub.email}: ${error.message}`); }
        else success += 1;
      } catch (e) {
        failed += 1; errors.push(`${sub.email}: ${e.message}`);
      }
    }

    await base44.asServiceRole.entities.NewsletterBroadcast.update(broadcast.id, {
      status: failed === subscribers.length ? 'failed' : 'sent',
      sent_at: new Date().toISOString(),
      success_count: success,
      failed_count: failed,
      error_message: errors.length ? errors.slice(0, 10).join('\n') : undefined,
    });

    return Response.json({ success: true, sent: success, failed, broadcast_id: broadcast.id });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});

/* ---------------- HTML builders ---------------- */

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function ytThumb(url) {
  const m = (url || '').match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([^&?\s]{11})/);
  return m ? `https://img.youtube.com/vi/${m[1]}/maxresdefault.jpg` : null;
}

function blogUrl(p) {
  const cat = (p.categories?.[0] || 'guides').toLowerCase().replace(/\s+/g, '-');
  return `${SITE_URL}/resources/${cat}/${p.slug}`;
}

function section(title, items, renderItem) {
  if (!items || items.length === 0) return '';
  return `
    <tr><td style="padding:32px 24px 8px;">
      <h2 style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#ffffff;font-size:20px;font-weight:700;margin:0;display:flex;align-items:center;gap:10px;">
        <span style="display:inline-block;width:4px;height:22px;background:linear-gradient(to bottom,#ef4444,#f97316);border-radius:9999px;"></span>
        ${escapeHtml(title)}
      </h2>
    </td></tr>
    ${items.map(renderItem).join('')}
  `;
}

function card({ image, eyebrow, title, description, href, ctaText = 'Read more' }) {
  return `
    <tr><td style="padding:12px 24px;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${CARD_BG};border:1px solid ${BORDER};border-radius:12px;overflow:hidden;">
        ${image ? `
          <tr><td>
            <a href="${escapeHtml(href)}" style="display:block;">
              <img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" width="552" style="display:block;width:100%;max-width:552px;height:auto;border:0;outline:none;text-decoration:none;" />
            </a>
          </td></tr>` : ''}
        <tr><td style="padding:18px 20px;">
          ${eyebrow ? `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:11px;color:#fca5a5;text-transform:uppercase;letter-spacing:1.5px;font-weight:700;margin-bottom:8px;">${escapeHtml(eyebrow)}</div>` : ''}
          <a href="${escapeHtml(href)}" style="text-decoration:none;color:#ffffff;">
            <h3 style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#ffffff;font-size:17px;font-weight:700;margin:0 0 8px;line-height:1.35;">${escapeHtml(title)}</h3>
          </a>
          ${description ? `<p style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:${MUTED};font-size:14px;line-height:1.6;margin:0 0 14px;">${escapeHtml(description)}</p>` : ''}
          <a href="${escapeHtml(href)}" style="display:inline-block;background:${BRAND_RED};color:#ffffff;text-decoration:none;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:13px;font-weight:700;padding:10px 18px;border-radius:8px;">${escapeHtml(ctaText)} →</a>
        </td></tr>
      </table>
    </td></tr>
  `;
}

function buildHtml({ monthName, blogPosts, videos, events, prompts, services }) {
  const totalNew = (blogPosts?.length || 0) + (videos?.length || 0) + (prompts?.length || 0) + (services?.length || 0);

  const blogSection = section('New on the blog', blogPosts, (p) => card({
    image: p.featured_image,
    eyebrow: p.categories?.[0] || 'Article',
    title: p.title,
    description: p.excerpt,
    href: blogUrl(p),
    ctaText: 'Read article',
  }));

  const videoSection = section('Fresh videos', videos, (v) => card({
    image: v.cover_image || ytThumb(v.youtube_url),
    eyebrow: v.category || 'Video',
    title: v.title,
    description: '',
    href: v.youtube_url,
    ctaText: 'Watch on YouTube',
  }));

  const eventSection = section('Upcoming live streams & events', events, (e) => card({
    image: e.featured_image || e.image,
    eyebrow: `${e.type || 'Live'} · ${e.date || ''}${e.time ? ` · ${e.time}` : ''}`,
    title: e.title,
    description: e.subtitle || '',
    href: `${SITE_URL}/events`,
    ctaText: 'Set a reminder',
  }));

  const promptSection = section('New prompts in the library', prompts, (p) => card({
    image: p.featured_image || p.cover_image,
    eyebrow: p.category || 'Prompt',
    title: p.title || p.name,
    description: p.description || p.summary || '',
    href: `${SITE_URL}/PromptLibrary`,
    ctaText: 'View prompt',
  }));

  const serviceSection = section('Newest packages & services', services, (s) => card({
    image: s.featured_image || s.cover_image,
    eyebrow: s.category || 'Package',
    title: s.title || s.name,
    description: s.description || s.summary || '',
    href: `${SITE_URL}/services/prompt-packages`,
    ctaText: 'See package',
  }));

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>What's new at KodeBase — ${escapeHtml(monthName)}</title>
</head>
<body style="margin:0;padding:0;background:${BG_DARK};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;">Your monthly KodeBase update — new articles, videos, events, prompts, and services from the past month.</div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${BG_DARK};">
    <tr><td align="center" style="padding:24px 12px;">
      <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;">

        <!-- Header / logo -->
        <tr><td align="center" style="padding:8px 24px 24px;">
          <a href="${SITE_URL}" style="display:inline-block;text-decoration:none;">
            <img src="${LOGO_URL}" alt="KodeBase" height="44" style="display:block;border:0;outline:none;height:44px;width:auto;" />
          </a>
        </td></tr>

        <!-- Hero card -->
        <tr><td style="padding:0 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:linear-gradient(135deg,#1a1f2e 0%,#0f1422 100%);border:1px solid ${BORDER};border-radius:16px;overflow:hidden;">
            <tr><td style="padding:32px 28px;">
              <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:11px;color:#fca5a5;text-transform:uppercase;letter-spacing:2px;font-weight:700;margin-bottom:12px;">Monthly Update · ${escapeHtml(monthName)}</div>
              <h1 style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#ffffff;font-size:28px;font-weight:800;margin:0 0 12px;line-height:1.2;">What's new at KodeBase</h1>
              <p style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:${TEXT};font-size:15px;line-height:1.6;margin:0;">
                Here's everything we've shipped this month — new articles, videos, live streams, prompts and packages. ${totalNew > 0 ? `<strong style="color:#ffffff;">${totalNew} new items</strong> to dive into.` : 'Catch up on what\'s coming next.'}
              </p>
            </td></tr>
          </table>
        </td></tr>

        ${totalNew === 0 && (events?.length || 0) === 0 ? `
          <tr><td style="padding:32px 24px;">
            <p style="color:${MUTED};font-size:14px;line-height:1.6;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
              No new items this month — but plenty on the way. Stay tuned.
            </p>
          </td></tr>
        ` : ''}

        ${blogSection}
        ${videoSection}
        ${eventSection}
        ${promptSection}
        ${serviceSection}

        <!-- CTA strip -->
        <tr><td style="padding:32px 24px 8px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${CARD_BG};border:1px solid ${BORDER};border-radius:12px;">
            <tr><td align="center" style="padding:24px;">
              <h3 style="color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:17px;font-weight:700;margin:0 0 8px;">Need help on your build?</h3>
              <p style="color:${MUTED};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:14px;line-height:1.6;margin:0 0 16px;">Book a 1-on-1 Kode Session, request an ER fix, or grab a security audit.</p>
              <a href="${SITE_URL}/services" style="display:inline-block;background:${BRAND_RED};color:#ffffff;text-decoration:none;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:14px;font-weight:700;padding:12px 24px;border-radius:8px;">Browse Services →</a>
            </td></tr>
          </table>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:32px 24px 24px;" align="center">
          <p style="color:#6b7280;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:12px;line-height:1.6;margin:0 0 8px;">
            You're getting this because you subscribed at <a href="${SITE_URL}" style="color:#9ca3af;text-decoration:none;">kodebase.us</a>.
          </p>
          <p style="color:#6b7280;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:12px;line-height:1.6;margin:0;">
            © ${new Date().getFullYear()} KodeBase · <a href="${SITE_URL}" style="color:#9ca3af;text-decoration:none;">kodebase.us</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}