import React, { createContext, useContext, useLayoutEffect, useState } from 'react';
import Backdrop from '../Components/Backdrop';
import { useContent } from './ContentContext';

// Theme names and images come from ContentContext. Colors live in src/css/theme.css.
const STORAGE_KEY = 'focuspace-theme';
const ThemeContext = createContext(null);

const readTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

export const ThemeProvider = ({ children }) => {
  const { themes } = useContent();
  const [savedId, setThemeId] = useState(readTheme);
  const theme = themes.find((item) => item.id === savedId) || themes[0];
  const themeId = theme.id;

  // A layout effect runs before the browser draws, so the default colors never flash
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = themeId;
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // Storage can be blocked; the theme still works for this visit
    }
  }, [themeId]);

  return (
    <ThemeContext.Provider value={{ themes, themeId, setThemeId }}>
      <Backdrop themes={themes} themeId={themeId} />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
