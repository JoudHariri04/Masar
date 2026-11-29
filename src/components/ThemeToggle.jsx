import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ThemeToggle() {
  const { lang } = useLanguage();
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('masar-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('masar-theme', theme);
  }, [theme]);

  const isDark = theme === 'dark';
  const label = lang === 'ar'
    ? (isDark ? 'الوضع الفاتح' : 'الوضع الداكن')
    : (isDark ? 'Light mode' : 'Dark mode');

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
    >
      <span className="theme-toggle-icon" aria-hidden="true">{isDark ? '☀' : '☾'}</span>
      <span>{label}</span>
    </button>
  );
}
