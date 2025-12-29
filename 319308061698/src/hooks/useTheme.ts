import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    // 更新文档类名
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    
    // 更新存储的主题
    localStorage.setItem('theme', theme);
    
    // 优雅的主题切换过渡
    document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  };
} 