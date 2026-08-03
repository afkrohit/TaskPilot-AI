import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

/**
 * Enhanced Theme Hook for TaskPulse Pro.
 * Manages Dark/Light mode and Accent Themes ('purple', 'blue', 'emerald', 'rose', 'amber').
 */
export const useTheme = () => {
  const getSystemTheme = () => 
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  const [theme, setTheme] = useLocalStorage('taskpulse_theme_v2', getSystemTheme());
  const [accent, setAccent] = useLocalStorage('taskpulse_accent_v3', 'red');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return {
    theme,
    setTheme,
    toggleTheme,
    isDark: theme === 'dark',
    accent,
    setAccent
  };
};
