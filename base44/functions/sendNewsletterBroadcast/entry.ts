import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';
import { Resend } from 'npm:resend';

const resend = new Resend(Deno.env.get('RESEND_API_KEY'));

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { broadcastId, testEmail } = await req.json();
    if (!broadcastId) {
      return Response.json({ error: 'broadcastId is required' }, { status: 400 });
    }

    const broadcasts = await base44.asServiceRole.entities.NewsletterBroadcast.filter({ id: broadcastId });
    const broadcast = broadcasts[0];
    if (!broadcast) {
      return Response.json({ error: 'Broadcast not found' }, { status: 404 });
    }

    const fromName = broadcast.from_name || 'KodeBase';
    const fromEmail = broadcast.from_email || 'noreply@kodebase.us';
    const fromHeader = `${fromName} <${fromEmail}>`;

    // Test send — just send to one address, don't change broadcast status
    if (testEmail) {
      const { data, error } = await resend.emails.send({
        from: fromHeader,
        to: testEmail,
        subject: `[TEST] ${broadcast.subject}`,
        html: broadcast.html,
      });
      if (error) {
        return Response.json({ error: error.message }, { status: 400 });
      }
      return Response.json({ success: true, test: true, id: data.id });
    }

    if (broadcast.status === 'sent' || broadcast.status === 'sending') {
      return Response.json({ error: 'Broadcast already sent or in progress' }, { status: 400 });
    }

    // Get all subscribed subscribers
    const subscribers = await base44.asServiceRole.entities.NewsletterSubscriber.filter({ status: 'subscribed' });

    if (!subscribers || subscribers.length === 0) {
      await base44.asServiceRole.entities.NewsletterBroadcast.update(broadcastId, {
        status: 'failed',
        error_message: 'No subscribers to send to',
      });
      return Response.json({ error: 'No subscribers' }, { status: 400 });
    }

    await base44.asServiceRole.entities.NewsletterBroadcast.update(broadcastId, {
      status: 'sending',
      recipients_count: subscribers.length,
    });

    let success = 0;
    let failed = 0;
    const errors = [];

    // Resend free tier allows 5 requests/sec. We send in batches of 4 per second to stay safely under the limit.
    const BATCH_SIZE = 4;
    const BATCH_DELAY_MS = 1100; // slightly over 1s for safety

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    const sendOne = async (sub, attempt = 0) => {
      try {
        const { error } = await resend.emails.send({
          from: fromHeader,
          to: sub.email,
          subject: broadcast.subject,
          html: broadcast.html,
        });
        if (error) {
          // Retry once on rate-limit errors after a short backoff
          if (attempt === 0 && /rate limit|too many requests/i.test(error.message || '')) {
            await sleep(1500);
            return sendOne(sub, 1);
          }
          failed++;
          errors.push(`${sub.email}: ${error.message}`);
        } else {
          success++;
        }
      } catch (e) {
        failed++;
        errors.push(`${sub.email}: ${e.message}`);
      }
    };

    for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
      const batch = subscribers.slice(i, i + BATCH_SIZE);
      await Promise.all(batch.map((sub) => sendOne(sub)));
      if (i + BATCH_SIZE < subscribers.length) {
        await sleep(BATCH_DELAY_MS);
      }
    }

    await base44.asServiceRole.entities.NewsletterBroadcast.update(broadcastId, {
      status: failed === subscribers.length ? 'failed' : 'sent',
      sent_at: new Date().toISOString(),
      success_count: success,
      failed_count: failed,
      error_message: errors.length > 0 ? errors.slice(0, 10).join('\n') : undefined,
    });

    return Response.json({ success: true, sent: success, failed });
  } catch (error) {
    console.error('sendNewsletterBroadcast error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});