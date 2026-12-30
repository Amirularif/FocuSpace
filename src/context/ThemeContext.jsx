import React, { createContext, useContext, useEffect, useState } from 'react';

// Colors for each theme live in src/css/theme.css.
// Images live in public/backgrounds/<id>.webp. If one is missing, the gradient shows instead.
export const THEMES = [
  { id: 'cafe', name: 'Lo-fi Cafe', fallback: 'linear-gradient(160deg, #1a1440, #5b2a5e 60%, #0b2a4a)' },
  { id: 'desert', name: 'Desert', fallback: 'linear-gradient(180deg, #f0a35e, #c8643b 55%, #5e2a1c)' },
  { id: 'beach', name: 'Beach', fallback: 'linear-gradient(180deg, #8fd3f0, #4fb3c8 55%, #f2dcae)' },
  { id: 'forest', name: 'Forest', fallback: 'linear-gradient(180deg, #7fa98a, #2f5d43 50%, #10261b)' },
];

export const backgroundUrl = (file) => `url(${process.env.PUBLIC_URL}/backgrounds/${file}.webp)`;

const STORAGE_KEY = 'focuspace-theme';
const ThemeContext = createContext(null);

const readTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return THEMES.some((theme) => theme.id === saved) ? saved : THEMES[0].id;
  } catch {
    return THEMES[0].id;
  }
};

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState(readTheme);
  const theme = THEMES.find((item) => item.id === themeId);

  useEffect(() => {
    document.documentElement.dataset.theme = themeId;
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // Storage can be blocked; the theme still works for this visit
    }
  }, [themeId]);

  return (
    <ThemeContext.Provider value={{ themeId, setThemeId }}>
      <div
        className="backdrop"
        style={{ backgroundImage: `${backgroundUrl(themeId)}, ${theme.fallback}` }}
      />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
