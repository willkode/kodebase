import { useEffect } from 'react';
import { base44 } from '@/api/base44Client';

// Mounts once near the app root. When a logged-in user is detected,
// calls syncUserToNewsletter to ensure they exist in the newsletter list
// (which then syncs to Resend via entity automation). Runs at most once per session.
export default function UserNewsletterSync() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const flag = sessionStorage.getItem('kb_user_newsletter_synced');
        if (flag === '1') return;

        const authed = await base44.auth.isAuthenticated();
        if (!authed || cancelled) return;

        await base44.functions.invoke('syncUserToNewsletter', {});
        if (!cancelled) {
          try { sessionStorage.setItem('kb_user_newsletter_synced', '1'); } catch (_e) { /* non-blocking */ }
        }
      } catch (_e) {
        // non-blocking
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return null;
}