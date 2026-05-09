import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Daily sitemap audit.
// Runs at 4am CT, fetches the live dynamic sitemap, fetches the static
// public/sitemap.xml as it currently exists, diffs them, and emails Will Kode
// a report of any URLs missing from the static file.
// Admin-only when invoked manually; the platform scheduler bypasses auth.

const SITE_URL = 'https://kodebase.us';
const REPORT_EMAIL = 'will@kodebase.us';

function extractLocsFromXml(xml) {
  if (!xml || typeof xml !== 'string') return [];
  const matches = xml.match(/<loc>([^<]+)<\/loc>/gi) || [];
  return matches.map(m => m.replace(/<\/?loc>/gi, '').trim());
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // If called by an end user (not the scheduler), require admin.
    let user = null;
    try { user = await base44.auth.me(); } catch (_e) { /* scheduler context */ }
    if (user && user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // 1) Get the LIVE dynamic sitemap (source of truth) as JSON.
    const dynRes = await fetch(`${SITE_URL}/functions/sitemap?format=json`);
    const dyn = await dynRes.json();
    const dynamicUrls = Array.isArray(dyn?.urls) ? dyn.urls : [];

    // 2) Get the STATIC sitemap.xml as it currently exists.
    let staticUrls = [];
    try {
      const staticRes = await fetch(`${SITE_URL}/sitemap.xml`, {
        headers: { 'Cache-Control': 'no-cache' },
      });
      if (staticRes.ok) {
        const xml = await staticRes.text();
        staticUrls = extractLocsFromXml(xml);
      }
    } catch (e) {
      console.error('Static sitemap fetch failed:', e.message);
    }

    // 3) Diff.
    const staticSet = new Set(staticUrls);
    const dynamicSet = new Set(dynamicUrls);
    const missingFromStatic = dynamicUrls.filter(u => !staticSet.has(u));
    const staleInStatic = staticUrls.filter(u => !dynamicSet.has(u));

    const summary = {
      checked_at: new Date().toISOString(),
      dynamic_count: dynamicUrls.length,
      static_count: staticUrls.length,
      missing_from_static_count: missingFromStatic.length,
      stale_in_static_count: staleInStatic.length,
      missing_from_static: missingFromStatic,
      stale_in_static: staleInStatic,
    };

    // 4) Email report (only if there are differences OR on manual invocation).
    const hasDiffs = missingFromStatic.length > 0 || staleInStatic.length > 0;
    if (hasDiffs) {
      const buildList = (urls) => urls.length
        ? `<ul>${urls.map(u => `<li><a href="${u}">${u}</a></li>`).join('')}</ul>`
        : '<p style="color:#666;">None.</p>';

      const html = `
        <div style="font-family: -apple-system, sans-serif; max-width: 640px;">
          <h2 style="color:#0a0e17;">Sitemap Audit — ${new Date().toLocaleDateString('en-US', { timeZone: 'America/Chicago', dateStyle: 'medium' })}</h2>
          <p>Live dynamic sitemap has <strong>${dynamicUrls.length}</strong> URLs. Static <code>public/sitemap.xml</code> has <strong>${staticUrls.length}</strong>.</p>

          <h3 style="color:#dc2626;">Missing from static sitemap (${missingFromStatic.length})</h3>
          ${buildList(missingFromStatic)}

          <h3 style="color:#ca8a04;">Stale in static (no longer in live) (${staleInStatic.length})</h3>
          ${buildList(staleInStatic)}

          <hr style="border:none;border-top:1px solid #eee;margin:24px 0;" />
          <p style="color:#666;font-size:13px;">
            Note: The live sitemap is now served dynamically at
            <a href="${SITE_URL}/functions/sitemap">${SITE_URL}/functions/sitemap</a>
            and is always up-to-date. The static <code>public/sitemap.xml</code> is now optional —
            this audit is a safety check in case a search engine still references it.
          </p>
        </div>
      `;

      try {
        await base44.asServiceRole.integrations.Core.SendEmail({
          to: REPORT_EMAIL,
          from_name: 'KodeBase Sitemap Audit',
          subject: `Sitemap Audit: ${missingFromStatic.length} missing, ${staleInStatic.length} stale`,
          body: html,
        });
      } catch (mailErr) {
        console.error('SendEmail failed:', mailErr.message);
      }
    }

    return Response.json(summary);
  } catch (error) {
    console.error('auditSitemap error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});