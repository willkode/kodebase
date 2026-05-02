import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Admin-only: computes step-by-step funnel completion across sessions.
function matchEvent(step, ev) {
  const v = (step.value || '').trim();
  if (!v) return false;
  switch (step.match_type) {
    case 'page_path': return ev.page_path === v;
    case 'page_path_prefix': return ev.page_path && ev.page_path.startsWith(v);
    case 'event_type': return ev.event_type === v;
    case 'event_name': return (ev.event_name || '').toLowerCase().includes(v.toLowerCase());
    default: return false;
  }
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'forbidden' }, { status: 403 });
    }

    const url = new URL(req.url);
    let body = {};
    if (req.method === 'POST') { try { body = await req.json(); } catch { /* noop */ } }
    const funnelId = body.funnel_id || url.searchParams.get('funnel_id');
    const days = Math.max(1, Math.min(90, parseInt(body.days || url.searchParams.get('days') || '30', 10)));
    if (!funnelId) return Response.json({ error: 'missing_funnel_id' }, { status: 400 });

    const funnel = await base44.asServiceRole.entities.FunnelDefinition.get(funnelId).catch(() => null);
    if (!funnel) return Response.json({ error: 'funnel_not_found' }, { status: 404 });

    const sinceMs = Date.now() - days * 24 * 60 * 60 * 1000;
    const eventsAll = await base44.asServiceRole.entities.UserEvent
      .list('-created_date', 20000)
      .catch(() => []);
    // Filter to window in code, then sort ascending by created_date for chronological funnel walking
    const events = eventsAll
      .filter((e) => {
        const d = e?.created_date ? new Date(e.created_date).getTime() : 0;
        return d >= sinceMs;
      })
      .sort((a, b) => new Date(a.created_date).getTime() - new Date(b.created_date).getTime());

    // Group events by session, in chronological order
    const bySession = new Map();
    for (const e of events) {
      if (!e.session_id) continue;
      if (!bySession.has(e.session_id)) bySession.set(e.session_id, []);
      bySession.get(e.session_id).push(e);
    }

    const steps = funnel.steps || [];
    const stepCounts = steps.map(() => 0);

    for (const [, list] of bySession) {
      let cursor = 0;
      for (let i = 0; i < list.length && cursor < steps.length; i += 1) {
        if (matchEvent(steps[cursor], list[i])) {
          stepCounts[cursor] += 1;
          cursor += 1;
        }
      }
    }

    const stepResults = steps.map((s, i) => {
      const reached = stepCounts[i];
      const prev = i === 0 ? stepCounts[0] : stepCounts[i - 1];
      const dropoff = prev ? +(((prev - reached) / prev) * 100).toFixed(1) : 0;
      return {
        index: i,
        label: s.label || `Step ${i + 1}`,
        match_type: s.match_type,
        value: s.value,
        users_reached: reached,
        dropoff_from_previous: i === 0 ? 0 : dropoff,
      };
    });

    const start = stepCounts[0] || 0;
    const end = stepCounts[stepCounts.length - 1] || 0;
    const completionRate = start ? +((end / start) * 100).toFixed(2) : 0;

    let biggestDropoff = { index: -1, label: null, dropoff: 0 };
    for (let i = 1; i < stepResults.length; i += 1) {
      if (stepResults[i].dropoff_from_previous > biggestDropoff.dropoff) {
        biggestDropoff = {
          index: i,
          label: stepResults[i].label,
          dropoff: stepResults[i].dropoff_from_previous,
        };
      }
    }

    return Response.json({
      funnel: { id: funnel.id, name: funnel.name, description: funnel.description },
      days,
      total_users_started: start,
      total_users_completed: end,
      completion_rate: completionRate,
      biggest_dropoff: biggestDropoff.index >= 0 ? biggestDropoff : null,
      steps: stepResults,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});