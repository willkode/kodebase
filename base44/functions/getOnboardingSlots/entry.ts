import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Returns available 30-min slots for the next ~14 days, Mon-Fri 9am-5pm CT,
// with a 15-min buffer, filtered against my Google Calendar busy windows.
//
// Payload: { service_order_id: string }
// Response: { slots: [{ start: ISO, end: ISO }] }
//
// Caller must be the buyer of a paid Done-For-You ServiceOrder (or admin).

const TZ = 'America/Chicago';
const SLOT_MINUTES = 30;
const BUFFER_MINUTES = 15;
const WORK_START_HOUR = 9;   // 9am CT
const WORK_END_HOUR = 17;    // 5pm CT
const DAYS_AHEAD = 14;
const LEAD_TIME_HOURS = 2;   // earliest bookable slot is 2h from now

function safeParseJSON(s) { try { return JSON.parse(s || '{}'); } catch (_e) { return {}; } }

// Get the UTC Date for a given local Y/M/D H:M in America/Chicago.
function ctDateToUTC(year, month, day, hour, minute) {
    // Build an ISO timestamp pretending it's UTC, then offset by CT->UTC.
    const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
    // Use Intl to find what that UTC moment looks like in CT, compute offset.
    const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ, hour12: false,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    const parts = fmt.formatToParts(utcGuess).reduce((a, p) => (a[p.type] = p.value, a), {});
    const asCT = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
    const offsetMs = utcGuess.getTime() - asCT;
    return new Date(utcGuess.getTime() + offsetMs);
}

function dayOfWeekInCT(date) {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short' });
    const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return map[fmt.format(date)];
}

function ctYMD(date) {
    const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
    });
    const parts = fmt.formatToParts(date).reduce((a, p) => (a[p.type] = p.value, a), {});
    return { y: +parts.year, m: +parts.month, d: +parts.day };
}

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();
        if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

        const { service_order_id } = await req.json();
        if (!service_order_id) {
            return Response.json({ error: 'service_order_id is required' }, { status: 400 });
        }

        // Verify paid Done-For-You order owned by this user.
        const orders = await base44.asServiceRole.entities.ServiceOrder.filter({ id: service_order_id });
        const order = orders[0];
        if (!order) return Response.json({ error: 'Order not found' }, { status: 404 });
        if (user.role !== 'admin' && (order.email || '').toLowerCase() !== (user.email || '').toLowerCase()) {
            return Response.json({ error: 'Forbidden' }, { status: 403 });
        }
        if (order.payment_status !== 'paid') {
            return Response.json({ error: 'Order is not paid' }, { status: 403 });
        }
        const meta = safeParseJSON(order.notes);
        const isSetup = meta?.mode === 'setup' || /done-?for-?you setup/i.test(order.package_name || '');
        if (!isSetup) {
            return Response.json({ error: 'This order is not a Done-For-You setup' }, { status: 400 });
        }

        // Build candidate slots in CT business hours.
        const now = new Date();
        const earliest = new Date(now.getTime() + LEAD_TIME_HOURS * 60 * 60 * 1000);
        const horizon = new Date(now.getTime() + DAYS_AHEAD * 24 * 60 * 60 * 1000);

        const candidates = [];
        const cursor = new Date(earliest);
        for (let day = 0; day <= DAYS_AHEAD; day++) {
            const probe = new Date(cursor.getTime() + day * 24 * 60 * 60 * 1000);
            const dow = dayOfWeekInCT(probe);
            if (dow === 0 || dow === 6) continue; // skip Sat/Sun
            const { y, m, d } = ctYMD(probe);
            for (let h = WORK_START_HOUR; h < WORK_END_HOUR; h++) {
                for (const min of [0, 30]) {
                    const start = ctDateToUTC(y, m, d, h, min);
                    const end = new Date(start.getTime() + SLOT_MINUTES * 60 * 1000);
                    if (start < earliest) continue;
                    if (end > horizon) continue;
                    candidates.push({ start, end });
                }
            }
        }

        if (candidates.length === 0) return Response.json({ slots: [] });

        // Ask Google Calendar for busy windows over the whole window.
        const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlecalendar');
        const fbBody = {
            timeMin: candidates[0].start.toISOString(),
            timeMax: candidates[candidates.length - 1].end.toISOString(),
            timeZone: 'UTC',
            items: [{ id: 'primary' }],
        };
        const fbRes = await fetch('https://www.googleapis.com/calendar/v3/freeBusy', {
            method: 'POST',
            headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(fbBody),
        });
        const fbJson = await fbRes.json();
        if (!fbRes.ok) {
            console.error('freeBusy error:', JSON.stringify(fbJson));
            return Response.json({ error: 'Calendar lookup failed' }, { status: 502 });
        }
        const busy = (fbJson.calendars?.primary?.busy || []).map((b) => ({
            start: new Date(b.start).getTime(),
            end: new Date(b.end).getTime(),
        }));

        // Also block out existing OnboardingBookings (defense in depth).
        const existingBookings = await base44.asServiceRole.entities.OnboardingBooking.filter({ status: 'confirmed' });
        for (const b of existingBookings) {
            if (!b.start_time || !b.end_time) continue;
            busy.push({
                start: new Date(b.start_time).getTime(),
                end: new Date(b.end_time).getTime(),
            });
        }

        const bufferMs = BUFFER_MINUTES * 60 * 1000;
        const free = candidates.filter(({ start, end }) => {
            const s = start.getTime() - bufferMs;
            const e = end.getTime() + bufferMs;
            return !busy.some((b) => b.start < e && b.end > s);
        });

        return Response.json({
            slots: free.map(({ start, end }) => ({ start: start.toISOString(), end: end.toISOString() })),
            timezone: TZ,
        });
    } catch (error) {
        console.error('getOnboardingSlots error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});