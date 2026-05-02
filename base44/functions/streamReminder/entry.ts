import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';
import mailchimp from 'npm:@mailchimp/mailchimp_marketing@3.0.80';
import { Resend } from 'npm:resend@3.2.0';

mailchimp.setConfig({
  apiKey: Deno.env.get("MAILCHIMP_API_KEY"),
  server: Deno.env.get("MAILCHIMP_SERVER_PREFIX"),
});

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

// Minimal MD5 (Deno's SubtleCrypto doesn't support MD5; Mailchimp requires it for member hashes)
function md5(str) {
  function rh(n) { let s = '', j; for (j = 0; j <= 3; j++) s += ((n >> (j * 8 + 4)) & 0x0F).toString(16) + ((n >> (j * 8)) & 0x0F).toString(16); return s; }
  function ad(x, y) { const l = (x & 0xFFFF) + (y & 0xFFFF); return (((x >> 16) + (y >> 16) + (l >> 16)) << 16) | (l & 0xFFFF); }
  function rol(n, c) { return (n << c) | (n >>> (32 - c)); }
  function cmn(q, a, b, x, s, t) { return ad(rol(ad(ad(a, q), ad(x, t)), s), b); }
  function ff(a, b, c, d, x, s, t) { return cmn((b & c) | ((~b) & d), a, b, x, s, t); }
  function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & (~d)), a, b, x, s, t); }
  function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
  function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | (~d)), a, b, x, s, t); }
  function sb(s) { const n = s.length, b = []; for (let i = 0; i < n * 8; i += 8) b[i >> 5] |= (s.charCodeAt(i / 8) & 0xFF) << (i % 32); return b; }
  const x = sb(unescape(encodeURIComponent(str))); const len = str.length * 8;
  x[len >> 5] |= 0x80 << ((len) % 32); x[(((len + 64) >>> 9) << 4) + 14] = len;
  let a = 1732584193, b = -271733879, c = -1732584194, d = 271733878;
  for (let i = 0; i < x.length; i += 16) {
    const oa = a, ob = b, oc = c, od = d;
    a = ff(a, b, c, d, x[i], 7, -680876936); d = ff(d, a, b, c, x[i + 1], 12, -389564586); c = ff(c, d, a, b, x[i + 2], 17, 606105819); b = ff(b, c, d, a, x[i + 3], 22, -1044525330);
    a = ff(a, b, c, d, x[i + 4], 7, -176418897); d = ff(d, a, b, c, x[i + 5], 12, 1200080426); c = ff(c, d, a, b, x[i + 6], 17, -1473231341); b = ff(b, c, d, a, x[i + 7], 22, -45705983);
    a = ff(a, b, c, d, x[i + 8], 7, 1770035416); d = ff(d, a, b, c, x[i + 9], 12, -1958414417); c = ff(c, d, a, b, x[i + 10], 17, -42063); b = ff(b, c, d, a, x[i + 11], 22, -1990404162);
    a = ff(a, b, c, d, x[i + 12], 7, 1804603682); d = ff(d, a, b, c, x[i + 13], 12, -40341101); c = ff(c, d, a, b, x[i + 14], 17, -1502002290); b = ff(b, c, d, a, x[i + 15], 22, 1236535329);
    a = gg(a, b, c, d, x[i + 1], 5, -165796510); d = gg(d, a, b, c, x[i + 6], 9, -1069501632); c = gg(c, d, a, b, x[i + 11], 14, 643717713); b = gg(b, c, d, a, x[i], 20, -373897302);
    a = gg(a, b, c, d, x[i + 5], 5, -701558691); d = gg(d, a, b, c, x[i + 10], 9, 38016083); c = gg(c, d, a, b, x[i + 15], 14, -660478335); b = gg(b, c, d, a, x[i + 4], 20, -405537848);
    a = gg(a, b, c, d, x[i + 9], 5, 568446438); d = gg(d, a, b, c, x[i + 14], 9, -1019803690); c = gg(c, d, a, b, x[i + 3], 14, -187363961); b = gg(b, c, d, a, x[i + 8], 20, 1163531501);
    a = gg(a, b, c, d, x[i + 13], 5, -1444681467); d = gg(d, a, b, c, x[i + 2], 9, -51403784); c = gg(c, d, a, b, x[i + 7], 14, 1735328473); b = gg(b, c, d, a, x[i + 12], 20, -1926607734);
    a = hh(a, b, c, d, x[i + 5], 4, -378558); d = hh(d, a, b, c, x[i + 8], 11, -2022574463); c = hh(c, d, a, b, x[i + 11], 16, 1839030562); b = hh(b, c, d, a, x[i + 14], 23, -35309556);
    a = hh(a, b, c, d, x[i + 1], 4, -1530992060); d = hh(d, a, b, c, x[i + 4], 11, 1272893353); c = hh(c, d, a, b, x[i + 7], 16, -155497632); b = hh(b, c, d, a, x[i + 10], 23, -1094730640);
    a = hh(a, b, c, d, x[i + 13], 4, 681279174); d = hh(d, a, b, c, x[i], 11, -358537222); c = hh(c, d, a, b, x[i + 3], 16, -722521979); b = hh(b, c, d, a, x[i + 6], 23, 76029189);
    a = hh(a, b, c, d, x[i + 9], 4, -640364487); d = hh(d, a, b, c, x[i + 12], 11, -421815835); c = hh(c, d, a, b, x[i + 15], 16, 530742520); b = hh(b, c, d, a, x[i + 2], 23, -995338651);
    a = ii(a, b, c, d, x[i], 6, -198630844); d = ii(d, a, b, c, x[i + 7], 10, 1126891415); c = ii(c, d, a, b, x[i + 14], 15, -1416354905); b = ii(b, c, d, a, x[i + 5], 21, -57434055);
    a = ii(a, b, c, d, x[i + 12], 6, 1700485571); d = ii(d, a, b, c, x[i + 3], 10, -1894986606); c = ii(c, d, a, b, x[i + 10], 15, -1051523); b = ii(b, c, d, a, x[i + 1], 21, -2054922799);
    a = ii(a, b, c, d, x[i + 8], 6, 1873313359); d = ii(d, a, b, c, x[i + 15], 10, -30611744); c = ii(c, d, a, b, x[i + 6], 15, -1560198380); b = ii(b, c, d, a, x[i + 13], 21, 1309151649);
    a = ii(a, b, c, d, x[i + 4], 6, -145523070); d = ii(d, a, b, c, x[i + 11], 10, -1120210379); c = ii(c, d, a, b, x[i + 2], 15, 718787259); b = ii(b, c, d, a, x[i + 9], 21, -343485551);
    a = ad(a, oa); b = ad(b, ob); c = ad(c, oc); d = ad(d, od);
  }
  return rh(a) + rh(b) + rh(c) + rh(d);
}

function generateICS(event) {
  const eventDate = event.date; // e.g. "2026-03-20"
  const eventTime = event.time; // e.g. "2:00 PM CST"
  
  // Parse time string to get hours/minutes
  const timeMatch = eventTime.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  let hours = parseInt(timeMatch[1]);
  const minutes = parseInt(timeMatch[2]);
  const ampm = timeMatch[3].toUpperCase();
  
  if (ampm === 'PM' && hours !== 12) hours += 12;
  if (ampm === 'AM' && hours === 12) hours = 0;
  
  // CST is UTC-6
  const utcHours = hours + 6;
  
  const dateParts = eventDate.split('-');
  const startDate = new Date(Date.UTC(
    parseInt(dateParts[0]),
    parseInt(dateParts[1]) - 1,
    parseInt(dateParts[2]),
    utcHours,
    minutes
  ));
  
  // 2 hour duration
  const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000);
  
  const formatDate = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const now = new Date();
  
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KodeBase//Stream Reminder//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `DTSTART:${formatDate(startDate)}`,
    `DTEND:${formatDate(endDate)}`,
    `DTSTAMP:${formatDate(now)}`,
    `UID:kodebase-${event.id}@kodebase.app`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:Join Will Kode live on YouTube!\\n\\nhttps://www.youtube.com/@kodebaseofficial`,
    `URL:https://www.youtube.com/@kodebaseofficial`,
    'LOCATION:YouTube Live - https://www.youtube.com/@kodebaseofficial',
    'STATUS:CONFIRMED',
    `ORGANIZER;CN=KodeBase:mailto:noreply@kodebase.app`,
    'BEGIN:VALARM',
    'TRIGGER:-PT1H',
    'ACTION:DISPLAY',
    'DESCRIPTION:KodeBase stream starts in 1 hour!',
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT5M',
    'ACTION:DISPLAY',
    'DESCRIPTION:KodeBase stream starts in 5 minutes!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email, event } = await req.json();

    // Validate
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return Response.json({ error: 'Valid email is required' }, { status: 400 });
    }
    if (!event || !event.title || !event.date || !event.time) {
      return Response.json({ error: 'Event details are required' }, { status: 400 });
    }

    // 1. Add to Mailchimp with "Live Stream" tag
    try {
      await mailchimp.lists.addListMember(
        Deno.env.get("MAILCHIMP_AUDIENCE_ID"),
        {
          email_address: email,
          status: "subscribed",
          tags: ["Live Stream"],
        }
      );
    } catch (mcError) {
      // If already subscribed, just add the tag
      if (mcError.status === 400 && mcError.response?.body?.title === 'Member Exists') {
        const subscriberHash = md5(email.toLowerCase());

        await mailchimp.lists.updateListMemberTags(
          Deno.env.get("MAILCHIMP_AUDIENCE_ID"),
          subscriberHash,
          { tags: [{ name: "Live Stream", status: "active" }] }
        );
      } else {
        console.error('Mailchimp error:', mcError.message);
      }
    }

    // 2. Generate calendar invite
    const icsContent = generateICS(event);
    const icsBase64 = btoa(icsContent);

    // 3. Send email with calendar invite
    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0a0e17; color: #ffffff; padding: 40px 30px; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png" alt="KodeBase" style="height: 40px;" />
        </div>
        
        <h1 style="color: #ffffff; font-size: 24px; text-align: center; margin-bottom: 8px;">You're In! 🎬</h1>
        <p style="color: #9ca3af; text-align: center; font-size: 16px; margin-bottom: 30px;">Your stream reminder has been set</p>
        
        <div style="background-color: #1a2332; border: 1px solid #374151; border-radius: 12px; padding: 24px; margin-bottom: 30px;">
          <h2 style="color: #ffffff; font-size: 18px; margin: 0 0 16px 0;">${event.title}</h2>
          <div style="color: #9ca3af; font-size: 14px; line-height: 2;">
            <div>📅 ${event.date} at ${event.time}</div>
            <div>📍 YouTube Live</div>
            <div>🎯 ${event.type || 'Live Build'}</div>
          </div>
        </div>
        
        <div style="text-align: center; margin-bottom: 30px;">
          <p style="color: #9ca3af; font-size: 14px; margin-bottom: 16px;">A calendar invite is attached — open it to add this event to your calendar.</p>
          <a href="https://www.youtube.com/@kodebaseofficial" style="display: inline-block; background-color: #dc2626; color: #ffffff; text-decoration: none; padding: 12px 32px; border-radius: 8px; font-weight: 600; font-size: 14px;">Visit YouTube Channel</a>
        </div>
        
        <div style="border-top: 1px solid #1f2937; padding-top: 20px; text-align: center;">
          <p style="color: #6b7280; font-size: 12px; margin: 0;">KodeBase — Where vibe coders come to build</p>
        </div>
      </div>
    `;

    await resend.emails.send({
      from: 'KodeBase <noreply@kodebase.dev>',
      to: email,
      subject: `🔴 Reminder Set: ${event.title}`,
      html: emailHtml,
      attachments: [
        {
          filename: 'kodebase-stream.ics',
          content: icsBase64,
          contentType: 'text/calendar',
        }
      ],
    });

    // 3. Create EventReminder record if user is authenticated
    try {
      const user = await base44.auth.me();
      if (user) {
        await base44.entities.EventReminder.create({
          event_id: event.id,
          event_title: event.title,
          event_date: `${event.date}T${String(parseInt(event.time)).padStart(2, '0')}:00:00`,
          user_email: email,
        });
      }
    } catch (e) {
      // Not authenticated — that's fine, skip EventReminder creation
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Stream reminder error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});