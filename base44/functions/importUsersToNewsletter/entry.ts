import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Fetch all users
    const allUsers = await base44.asServiceRole.entities.User.list('-created_date', 5000);
    // Fetch all existing subscribers
    const existingSubs = await base44.asServiceRole.entities.NewsletterSubscriber.list('-created_date', 5000);
    const existingEmails = new Set(
      existingSubs.map(s => (s.email || '').trim().toLowerCase()).filter(Boolean)
    );

    const toCreate = [];
    const seenInBatch = new Set();
    const skipped = [];

    for (const u of allUsers) {
      const email = (u.email || '').trim().toLowerCase();
      if (!email) {
        skipped.push({ reason: 'no_email', id: u.id });
        continue;
      }
      if (existingEmails.has(email) || seenInBatch.has(email)) {
        skipped.push({ reason: 'already_subscribed', email });
        continue;
      }
      seenInBatch.add(email);
      toCreate.push({
        email,
        first_name: u.full_name || '',
        source: 'user_import',
        status: 'subscribed',
        subscribed_at: new Date().toISOString(),
      });
    }

    let created = 0;
    let failed = 0;
    const errors = [];

    if (toCreate.length > 0) {
      // Bulk create in chunks of 100
      const chunkSize = 100;
      for (let i = 0; i < toCreate.length; i += chunkSize) {
        const chunk = toCreate.slice(i, i + chunkSize);
        try {
          await base44.asServiceRole.entities.NewsletterSubscriber.bulkCreate(chunk);
          created += chunk.length;
        } catch (err) {
          // Fall back to individual creates
          for (const item of chunk) {
            try {
              await base44.asServiceRole.entities.NewsletterSubscriber.create(item);
              created += 1;
            } catch (e) {
              failed += 1;
              errors.push({ email: item.email, error: e.message });
            }
          }
        }
      }
    }

    return Response.json({
      success: true,
      total_users: allUsers.length,
      already_subscribed: skipped.filter(s => s.reason === 'already_subscribed').length,
      no_email: skipped.filter(s => s.reason === 'no_email').length,
      created,
      failed,
      errors: errors.slice(0, 20),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});