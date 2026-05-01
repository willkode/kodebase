import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';
import conversionTracker from '@/lib/conversionTracker';

// Mounts once at the app root, fires page_view on every route change.
// Safe additive — never throws; never blocks rendering.
export default function ConversionTrackerMount() {
  const { user } = useAuth() || {};
  const location = useLocation();

  useEffect(() => {
    if (user?.id) conversionTracker.setUser(user.id);
  }, [user?.id]);

  useEffect(() => {
    // Defer so the new page DOM/title is settled
    const t = setTimeout(() => conversionTracker.trackPageView(), 50);
    return () => clearTimeout(t);
  }, [location.pathname, location.search]);

  return null;
}