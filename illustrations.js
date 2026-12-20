// Flashback — Editorial Spot Illustrations (100% offline inline SVG)
// Each icon returns a crisp, monochrome-friendly editorial vignette SVG.

(function (global) {
  const ICONS = {
    monument: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 40h32M12 40V22M20 40V22M28 40V22M36 40V22M7 22h34L24 9 7 22Z"/>
      <circle cx="24" cy="16.5" r="2" fill="currentColor" stroke="none"/>
    </svg>`,

    scroll: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M13 10h21a5 5 0 0 1 5 5v2H18v-2a5 5 0 0 0-5-5Zm0 0a5 5 0 0 0-5 5v18a5 5 0 0 0 5 5h20a5 5 0 0 0 5-5v-2H18v2a5 5 0 0 1-5 5"/>
      <path d="M18 17v14M23 21h9M23 26h7"/>
    </svg>`,

    crown: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 34 6 16l10 8 8-12 8 12 10-8-2 18H8Z"/>
      <path d="M9 39h30"/>
      <circle cx="24" cy="27" r="1.8" fill="currentColor" stroke="none"/>
    </svg>`,

    compass: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="24" cy="24" r="16"/>
      <polygon points="31,17 26.5,26.5 17,31 21.5,21.5" fill="currentColor" fill-opacity="0.14"/>
      <path d="M24 8v3M24 37v3M8 24h3M37 24h3"/>
      <circle cx="24" cy="24" r="1.6" fill="currentColor" stroke="none"/>
    </svg>`,

    book: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M24 13c-4-3-10-4-15-3v25c5-1 11 0 15 3m0-25c4-3 10-4 15-3v25c-5-1-11 0-15 3m0-25v25"/>
      <path d="M13 18h6M13 24h6M29 18h6M29 24h6"/>
    </svg>`,

    atom: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="17" ry="7" transform="rotate(30 24 24)"/>
      <ellipse cx="24" cy="24" rx="17" ry="7" transform="rotate(-30 24 24)"/>
      <ellipse cx="24" cy="24" rx="17" ry="7" transform="rotate(90 24 24)"/>
      <circle cx="24" cy="24" r="2.6" fill="currentColor" stroke="none"/>
    </svg>`,

    rocket: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M24 8c6 4 9 11 9 19l-5 5H20l-5-5c0-8 3-15 9-19Z"/>
      <path d="M15 24l-5 5v4l6-2M33 24l5 5v4l-6-2M20 35l4 5 4-5"/>
      <circle cx="24" cy="20" r="2.8"/>
    </svg>`,

    gear: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="24" cy="24" r="7"/>
      <path d="M24 8v4M24 36v4M8 24h4M36 24h4M12.7 12.7l2.8 2.8M32.5 32.5l2.8 2.8M35.3 12.7l-2.8 2.8M15.5 32.5l-2.8 2.8"/>
      <circle cx="24" cy="24" r="12.5" stroke-dasharray="4 3"/>
    </svg>`,

    film: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="12" width="32" height="24" rx="3"/>
      <path d="M15 12v24M33 12v24M8 18h7M8 24h7M8 30h7M33 18h7M33 24h7M33 30h7"/>
      <polygon points="22,20 28,24 22,28" fill="currentColor" stroke="none"/>
    </svg>`,

    music: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M19 34V14l18-4v20"/>
      <circle cx="15" cy="34" r="4"/>
      <circle cx="33" cy="30" r="4"/>
      <path d="M19 20l18-4"/>
    </svg>`,

    palette: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M24 9c9 0 16 6.2 16 14 0 4.5-3.2 7-7 7h-3.5a2.5 2.5 0 0 0-2.5 2.5c0 1.4 1.1 2.2 1.1 3.8 0 1.7-1.4 2.7-3.6 2.7C14.8 39 8 32.5 8 24c0-8.5 7.2-15 16-15Z"/>
      <circle cx="16.5" cy="21" r="1.8" fill="currentColor" stroke="none"/>
      <circle cx="22.5" cy="16" r="1.8" fill="currentColor" stroke="none"/>
      <circle cx="29.5" cy="17.5" r="1.8" fill="currentColor" stroke="none"/>
      <circle cx="33" cy="23.5" r="1.8" fill="currentColor" stroke="none"/>
    </svg>`,

    skyline: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 40h36M10 40V22h8v18M18 40V14l4-5 4 5v26M26 40V20h12v20"/>
      <path d="M22 9V6M14 27v2M14 33v2M22 19v2M22 25v2M22 31v2M30 25v2M34 25v2M30 31v2M34 31v2"/>
    </svg>`,

    bridge: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 31h36M14 14v22M34 14v22"/>
      <path d="M6 25c4 0 8-5 8-11 4 9 16 9 20 0 0 6 4 11 8 11"/>
      <path d="M19 23v8M24 25v6M29 23v8M8 37c4-2 8-2 12 0s8 2 12 0 8-2 10 0"/>
    </svg>`,

    laurel: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M17 12h14v9a7 7 0 0 1-14 0v-9Z"/>
      <path d="M17 15h-5a4 4 0 0 0 4 6h1M31 15h5a4 4 0 0 1-4 6h-1M24 28v8M18 36h12"/>
    </svg>`,

    medicine: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 10c0 8 16 8 16 14s-16 6-16 14M32 10c0 8-16 8-16 14s16 6 16 14"/>
      <path d="M18 14h12M19 24h10M18 34h12"/>
    </svg>`,

    signal: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none"/>
      <path d="M18 18a8.5 8.5 0 0 0 0 12M30 18a8.5 8.5 0 0 1 0 12M13 13a15.5 15.5 0 0 0 0 22M35 13a15.5 15.5 0 0 1 0 22"/>
      <path d="M24 27v13M19 40h10"/>
    </svg>`,

    chip: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="14" y="14" width="20" height="20" rx="3"/>
      <rect x="20" y="20" width="8" height="8" rx="1"/>
      <path d="M19 14V9M24 14V9M29 14V9M19 39v-5M24 39v-5M29 39v-5M14 19H9M14 24H9M14 29H9M39 19h-5M39 24h-5M39 29h-5"/>
    </svg>`,

    scale: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M24 10v28M16 38h16M11 16h26"/>
      <path d="M11 16l-4 10h8l-4-10ZM37 16l-4 10h8l-4-10Z"/>
    </svg>`,

    globe: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="24" cy="24" r="15"/>
      <ellipse cx="24" cy="24" rx="7" ry="15"/>
      <path d="M9.5 24h29M12 16h24M12 32h24"/>
    </svg>`,

    train: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="13" y="10" width="22" height="22" rx="4"/>
      <path d="M13 22h22M18 32l-4 7M30 32l4 7M16 36h16"/>
      <circle cx="18.5" cy="27" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="29.5" cy="27" r="1.5" fill="currentColor" stroke="none"/>
    </svg>`,
  };

  function getIconSvg(name) {
    return ICONS[name] || ICONS.globe;
  }

  global.FlashbackIcons = { ICONS, getIconSvg };
})(window);
