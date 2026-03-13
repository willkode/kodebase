import { base44 } from "@/api/base44Client";

/**
 * Send email via the Resend-backed sendEmail backend function.
 * Drop-in replacement for base44.integrations.Core.SendEmail
 */
export async function sendResendEmail({ to, subject, body, html, from }) {
  const res = await base44.functions.invoke('sendEmail', {
    to,
    subject,
    body,
    html,
    from,
  });
  return res.data;
}