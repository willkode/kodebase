import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';
import mailchimp from 'npm:@mailchimp/mailchimp_marketing@3.0.80';
import { Resend } from 'npm:resend@3.2.0';

mailchimp.setConfig({
  apiKey: Deno.env.get("MAILCHIMP_API_KEY"),
  server: Deno.env.get("MAILCHIMP_SERVER_PREFIX"),
});

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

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
        const subscriberHash = Array.from(
          new Uint8Array(
            await crypto.subtle.digest('MD5', new TextEncoder().encode(email.toLowerCase()))
          )
        ).map(b => b.toString(16).padStart(2, '0')).join('');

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