import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

// Returns the current user's credit/plan state for UI display.

const DEFAULT_FREE_ALLOTMENT = 50;
const WELCOME_BONUS = 100;
const LAUNCH_DATE = new Date('2026-05-09T00:00:00Z');

function isProActive(record) {
  if (!record) return false;
  if (record.plan !== 'pro') return false;
  if (record.subscription_status === 'active') return true;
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
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (user.role === 'admin') {
      return Response.json({
        plan: 'admin',
        balance: Infinity,
        unlimited: true,
        is_admin: true,
      });
    }

    let records = await base44.asServiceRole.entities.UserCredits.filter({ user_email: user.email });
    let record = records?.[0];

    if (!record) {
      const userCreatedAt = user.created_date ? new Date(user.created_date) : new Date();
      const isExistingUser = userCreatedAt < LAUNCH_DATE;
      const startingBalance = isExistingUser ? WELCOME_BONUS : DEFAULT_FREE_ALLOTMENT;
      record = await base44.asServiceRole.entities.UserCredits.create({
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
    }

    const proActive = isProActive(record);

    return Response.json({
      plan: proActive ? 'pro' : 'free',
      balance: record.balance,
      monthly_allotment: record.monthly_allotment,
      last_reset_date: record.last_reset_date,
      lifetime_used: record.lifetime_used || 0,
      unlimited: proActive,
      is_admin: false,
      subscription_status: record.subscription_status,
      subscription_ends_at: record.subscription_ends_at,
    });
  } catch (error) {
    console.error('getMyCredits error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});