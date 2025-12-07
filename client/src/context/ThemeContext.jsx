import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); // 'light' (default), 'dark', 'retro'

  // Define styles for themes
  // Ideally these would be in CSS files or styled-components theme objects,
  // but CSS variables are great for runtime switching.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.style.setProperty('--bg-color', '#ffffff');
      root.style.setProperty('--text-color', '#000000');
      root.style.setProperty('--primary-color', '#58cc02'); // Duolingo Green-ish
      root.style.setProperty('--secondary-color', '#e5e5e5');
    } else if (theme === 'dark') {
      root.style.setProperty('--bg-color', '#121212');
      root.style.setProperty('--text-color', '#ffffff');
      root.style.setProperty('--primary-color', '#58cc02');
      root.style.setProperty('--secondary-color', '#333333');
    } else if (theme === 'retro') {
      root.style.setProperty('--bg-color', '#2b211e'); // Sepia/Dark
      root.style.setProperty('--text-color', '#ffcc00'); // Amber
      root.style.setProperty('--primary-color', '#ffcc00');
      root.style.setProperty('--secondary-color', '#4a3b32');
    }
  }, [theme]);

  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
