import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'kb_theme';

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
  setTheme: () => {},
});

/**
 * ThemeProvider — additive light/dark theme support.
 *
 * - Default: 'dark' (preserves current site behavior)
 * - Persistence: localStorage
 * - Applies the `dark` class to <html> for Tailwind's darkMode: 'class' strategy.
 *
 * Pages currently use hard-coded dark hex values, so light mode will not
 * visually change page bodies until each page is migrated in subsequent batches.
 */
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_e) { /* ignore */ }
    return 'dark';
  });

  // Sync the theme to <html class="dark"> + persist.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try { window.localStorage.setItem(STORAGE_KEY, theme); } catch (_e) { /* ignore */ }
  }, [theme]);

  const setTheme = (next) => {
    if (next === 'light' || next === 'dark') setThemeState(next);
  };

  const toggleTheme = () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}