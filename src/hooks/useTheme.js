import { useState, useEffect, useCallback } from 'react';

export function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('portfolio-theme') !== 'light';
  });

  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('light-mode');
      document.documentElement.style.backgroundColor = '';
    } else {
      document.body.classList.add('light-mode');
      document.documentElement.style.backgroundColor = '#f4f2f7';
    }
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return { isDark, toggleTheme };
}
