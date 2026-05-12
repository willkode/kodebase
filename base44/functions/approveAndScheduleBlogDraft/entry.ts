import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Admin-only. Takes a draft BlogPost ID, finds the next available
// 8am / 10am / 3pm / 6pm CT slot (max 4 per day, DST-aware), and flips
// the post to status='scheduled' with that scheduled_publish_date.
// Auto-publish happens via the existing publishScheduledBlogPosts cron.

const SLOT_HOURS = [8, 10, 15, 18]; // 8am, 10am, 3pm, 6pm CT

// Convert a wall-clock CT date+hour to a UTC ISO string (DST-aware).
function ctWallClockToUtcIso(year, monthIdx0, day, hour) {
  const tentativeUtc = new Date(Date.UTC(year, monthIdx0, day, hour, 0, 0, 0));
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
  const parts = fmt.formatToParts(tentativeUtc).reduce((acc, p) => {
    if (p.type !== 'literal') acc[p.type] = p.value;
    return acc;
  }, {});
  const ctHour = parseInt(parts.hour, 10);
  const diffHours = hour - ctHour;
  return new Date(tentativeUtc.getTime() + diffHours * 3600 * 1000).toISOString();
}

function ctTodayParts() {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hour12: false,
  });
  const parts = fmt.formatToParts(new Date()).reduce((acc, p) => {
    if (p.type !== 'literal') acc[p.type] = p.value;
    return acc;
  }, {});
  return {
    year: parseInt(parts.year, 10),
    month: parseInt(parts.month, 10) - 1,
    day: parseInt(parts.day, 10),
  };
}

async function nextAvailableSlot(base44) {
  const existing = await base44.asServiceRole.entities.BlogPost.filter({
    scheduled_publish_date: { $ne: null },
  });
  const taken = new Set(
    (existing || []).map(p => p.scheduled_publish_date).filter(Boolean)
  );

  const today = ctTodayParts();
  const nowMs = Date.now();

  for (let dayOffset = 0; dayOffset < 60; dayOffset++) {
    const baseUtc = new Date(Date.UTC(today.year, today.month, today.day + dayOffset, 12, 0, 0));
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = fmt.formatToParts(baseUtc).reduce((acc, p) => {
      if (p.type !== 'literal') acc[p.type] = p.value;
      return acc;
    }, {});
    const year = parseInt(parts.year, 10);
    const monthIdx0 = parseInt(parts.month, 10) - 1;
    const day = parseInt(parts.day, 10);

    for (const hour of SLOT_HOURS) {
      const iso = ctWallClockToUtcIso(year, monthIdx0, day, hour);
      const slotMs = new Date(iso).getTime();
      if (slotMs <= nowMs) continue;
      if (taken.has(iso)) continue;
      return iso;
    }
  }
  return null;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const { post_id } = body || {};
    if (!post_id) {
      return Response.json({ error: 'post_id is required' }, { status: 400 });
    }

    const slot = await nextAvailableSlot(base44);
    if (!slot) {
      return Response.json({ error: 'No available slot found in the next 60 days' }, { status: 400 });
    }

    const updated = await base44.asServiceRole.entities.BlogPost.update(post_id, {
      status: 'scheduled',
      scheduled_publish_date: slot,
    });

    return Response.json({ post: updated, scheduled_for: slot });
  } catch (error) {
    console.error('approveAndScheduleBlogDraft error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});