import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPalette } from '@fortawesome/free-solid-svg-icons';
import { THEMES, useTheme } from '../context/ThemeContext';
import '../css/ThemePicker.css';

const ThemePicker = () => {
  const { themeId, setThemeId } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (e) => {
      if (!rootRef.current.contains(e.target)) setOpen(false);
    };
    const closeOnEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <div className="theme-picker" ref={rootRef}>
      {open && (
        <div className="theme-menu" role="group" aria-label="Themes">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              className="theme-option"
              aria-pressed={theme.id === themeId}
              onClick={() => setThemeId(theme.id)}
            >
              <span className="theme-swatch" style={{ backgroundImage: theme.fallback }} />
              {theme.name}
            </button>
          ))}
        </div>
      )}
      <button className="theme-toggle" aria-label="Theme" aria-expanded={open} onClick={() => setOpen(!open)}>
        <FontAwesomeIcon icon={faPalette} />
        <span>Theme</span>
      </button>
    </div>
  );
};

export default ThemePicker;
