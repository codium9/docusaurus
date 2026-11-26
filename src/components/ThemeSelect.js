import React, { useEffect, useState } from 'react';
import { useColorMode } from '@docusaurus/theme-common';

// id = valeur de data-site-theme (voir src/css/themes.css), dark = mode Docusaurus associé
export const THEMES = [
  { id: 'light', label: 'Clair', icon: '☀️', dark: false },
  { id: 'dark', label: 'Sombre', icon: '🌙', dark: true },
  { id: 'cerulean', label: 'Cerulean', icon: '🌊', dark: false },
  { id: 'litera', label: 'Litera', icon: '📚', dark: false },
  { id: 'sandstone', label: 'Sandstone', icon: '🏜️', dark: false },
  { id: 'spacelab', label: 'Spacelab', icon: '🚀', dark: false },
  { id: 'united', label: 'United', icon: '🤝', dark: false },
  { id: 'yeti', label: 'Yeti', icon: '🏔️', dark: false },
  { id: 'zephyr', label: 'Zephyr', icon: '🌬️', dark: false },
  { id: 'darkly', label: 'Darkly', icon: '🦇', dark: true },
  { id: 'slate', label: 'Slate', icon: '🪨', dark: true },
  { id: 'solar', label: 'Solar', icon: '🌞', dark: true },
  { id: 'superhero', label: 'Superhero', icon: '🦸', dark: true },
  { id: 'vapor', label: 'Vapor', icon: '🌫️', dark: true },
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
          {t.icon} {t.label}
        </option>
      ))}
    </select>
  );
}
