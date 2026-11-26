import React, { useEffect, useState } from 'react';
import { useColorMode } from '@docusaurus/theme-common';

// id = valeur de data-site-theme (voir src/css/themes.css), dark = mode Docusaurus associé
export const THEMES = [
  { id: 'light', label: 'Clair', dark: false },
  { id: 'dark', label: 'Sombre', dark: true },
  { id: 'cerulean', label: 'Cerulean', dark: false },
  { id: 'flatly', label: 'Flatly', dark: false },
  { id: 'journal', label: 'Journal', dark: false },
  { id: 'lux', label: 'Lux', dark: false },
  { id: 'minty', label: 'Minty', dark: false },
  { id: 'united', label: 'United', dark: false },
  { id: 'cyborg', label: 'Cyborg', dark: true },
  { id: 'darkly', label: 'Darkly', dark: true },
  { id: 'slate', label: 'Slate', dark: true },
  { id: 'solar', label: 'Solar', dark: true },
  { id: 'superhero', label: 'Superhero', dark: true },
];

export default function ThemeSelect({ mobile }) {
  const { colorMode, setColorMode } = useColorMode();
  const [theme, setTheme] = useState(colorMode);

  // Au montage : relire le thème posé par static/js/site-theme.js
  useEffect(() => {
    const saved = document.documentElement.dataset.siteTheme;
    if (THEMES.some((t) => t.id === saved)) setTheme(saved);
  }, []);

  const onChange = (e) => {
    const def = THEMES.find((t) => t.id === e.target.value) ?? THEMES[0];
    setTheme(def.id);
    document.documentElement.dataset.siteTheme = def.id;
    try { localStorage.setItem('site-theme', def.id); } catch {}
    setColorMode(def.dark ? 'dark' : 'light');
  };

  return (
    <select
      className={`theme-select${mobile ? ' menu__link' : ''}`}
      aria-label="Thème du site"
      value={theme}
      onChange={onChange}>
      {THEMES.map((t) => (
        <option key={t.id} value={t.id}>
          {t.dark ? '🌙' : '☀️'} {t.label}
        </option>
      ))}
    </select>
  );
}
