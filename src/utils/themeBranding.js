function applyCssThemeColors(primary, secondary) {
  const root = document.documentElement;
  if (primary) root.style.setProperty('--primary-color', primary);
  if (secondary) root.style.setProperty('--secondary-color', secondary);
}

function setMetaThemeColor(hex) {
  if (!hex) return;
  const ensure = (name) => {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', hex);
  };
  ensure('theme-color');
  ensure('msapplication-TileColor');
}

/**
 * Applies default primary/secondary colors on first paint.
 * Uses static brand colors: #102A43 (Midnight Navy) and #C6A15B (Champagne Gold).
 */
export function applyCachedThemeColorsFromStorage() {
  applyCssThemeColors('#102A43', '#C6A15B');
  setMetaThemeColor('#102A43');
  return { primary: '#102A43', secondary: '#C6A15B' };
}
