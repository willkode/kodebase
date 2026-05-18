import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Core credit-check + deduction function.
// Called as a wrapper at the top of every paid backend function.
// Admins are unlimited. Pro (active or within billing period) is unlimited.
// Free users are checked, deducted, and logged.
//
// Payload: { tool: string, action: string, dry_run?: boolean }
// Returns: { ok: true, plan, balance, deducted, admin } on success
// Returns: { ok: false, error, plan, balance } with status 402 on insufficient

const CREDIT_COSTS = {
  'mvp.create_mvp': 10,
  'mvp.generate_tasks': 5,
  'mvp.create_dev_prompt': 2,
  'mvp.create_dev_prompts_bulk': 5,
  'mvp.duplicate_project': 3,
  'mvp.refresh_stage': 2,
  'mvp.app_suggestions': 2,
  'codereview.scan_url': 5,
  'codereview.start_review': 15,
  'codereview.refactor_suggestions': 3,
  'codereview.convert_issue_to_task': 1,
  'codereview.prioritize_issues': 2,
  'codereview.generate_docs': 5,
  'prompt.engineer': 3,
  'prompt.analyze': 2,
  'prompt.improve_template': 2,
  'resources.recommend': 3,
  'mvp.plan_with_ai': 8,
};

const DEFAULT_FREE_ALLOTMENT = 50;
const WELCOME_BONUS = 100;
const LAUNCH_DATE = new Date('2026-05-09T00:00:00Z'); // anyone created before this gets the welcome bonus

async function ensureUserCreditsRecord(base44, user) {
  const existing = await base44.asServiceRole.entities.UserCredits.filter({ user_email: user.email });
  if (existing && existing.length > 0) return existing[0];

  // Determine if this user qualifies for the welcome bonus.
  const userCreatedAt = user.created_date ? new Date(user.created_date) : new Date();
  const isExistingUser = userCreatedAt < LAUNCH_DATE;
  const startingBalance = isExistingUser ? WELCOME_BONUS : DEFAULT_FREE_ALLOTMENT;

  const created = await base44.asServiceRole.entities.UserCredits.create({
    user_email: user.email,
    plan: 'free',
    balance: startingBalance,
    monthly_allotment: DEFAULT_FREE_ALLOTMENT,
    last_reset_date: new Date().toISOString(),
    lifetime_used: 0,
    subscription_status: 'none',
    welcome_bonus_granted: isExistingUser,
  });

  if (isExistingUser) {
    await base44.asServiceRole.entities.CreditTransaction.create({
      user_email: user.email,
      tool: 'system',
      action: 'welcome_bonus',
      credits: WELCOME_BONUS,
      balance_after: WELCOME_BONUS,
      type: 'welcome_bonus',
      notes: 'One-time launch welcome bonus for existing user',
    });
  }

  return created;
}

function isProActive(record) {
  if (!record) return false;
  if (record.plan !== 'pro') return false;
  if (record.subscription_status === 'active') return true;
  // User cancelled but still within billing period
  if (record.subscription_status === 'cancelled' && record.subscription_ends_at) {
    return new Date(record.subscription_ends_at) > new Date();
  }
  return false;
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { tool, action, dry_run } = body || {};
    const key = `${tool}.${action}`;
    const cost = CREDIT_COSTS[key];

    if (typeof cost !== 'number') {
      return Response.json({ ok: false, error: `Unknown action: ${key}` }, { status: 400 });
    }

    // Admins bypass entirely.
    if (user.role === 'admin') {
      return Response.json({ ok: true, plan: 'admin', balance: Infinity, deducted: 0, admin: true });
    }

    const record = await ensureUserCreditsRecord(base44, user);

    // Pro = unlimited, no deduction, but log spend at $0 for analytics.
    if (isProActive(record)) {
      if (!dry_run) {
        await base44.asServiceRole.entities.CreditTransaction.create({
          user_email: user.email,
          tool,
          action,
          credits: 0,
          balance_after: record.balance,
          type: 'spend',
          notes: 'Pro plan — no deduction',
        });
      }
      return Response.json({ ok: true, plan: 'pro', balance: Infinity, deducted: 0 });
    }

    // Free plan — check + deduct.
    if (record.balance < cost) {
      return Response.json({
        ok: false,
        error: 'Insufficient credits',
        plan: 'free',
        balance: record.balance,
        cost,
      }, { status: 402 });
    }

    if (dry_run) {
      return Response.json({ ok: true, plan: 'free', balance: record.balance, deducted: 0, would_deduct: cost });
    }

    const newBalance = record.balance - cost;
    await base44.asServiceRole.entities.UserCredits.update(record.id, {
      balance: newBalance,
      lifetime_used: (record.lifetime_used || 0) + cost,
    });
    await base44.asServiceRole.entities.CreditTransaction.create({
      user_email: user.email,
      tool,
      action,
      credits: -cost,
      balance_after: newBalance,
      type: 'spend',
    });

    return Response.json({ ok: true, plan: 'free', balance: newBalance, deducted: cost });
  } catch (error) {
    console.error('checkAndDeductCredits error:', error.message);
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
});