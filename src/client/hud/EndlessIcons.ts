// Ikony nekonečného režimu: vlastní jednoduché čárové SVG (24×24, barva
// podle textu). Žádná systémová emoji, aby hra vypadala všude stejně.

import { html, svg, SVGTemplateResult } from "lit";

const PATHS = {
  supply: svg`<path d="M12 3 3 7.5v9L12 21l9-4.5v-9z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>`,
  admin: svg`<path d="M3 9h18L12 4z"/><path d="M5.5 9v9M10 9v9M14 9v9M18.5 9v9M3 20h18"/>`,
  unrest: svg`<path d="M12 21c-4 0-7-2.8-7-6.6 0-3 1.9-5 3.4-6.4.3 1.9 1.2 3 2.4 3.4.4-3.2 1.6-5.6 3.7-8.4.5 3.2 5.5 5.6 5.5 11.4 0 3.9-3.1 6.6-8 6.6z"/>`,
  calm: svg`<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>`,
  pin: svg`<path d="M12 21s-6.5-6.4-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.6 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>`,
  research: svg`<path d="M9 3h6M10 3v6.2L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.2V3M7 15h10"/>`,
  crown: svg`<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>`,
  trophy: svg`<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8.5 21h7M9.5 18h5"/>`,
  growth: svg`<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>`,
  war: svg`<path d="M4 4l11 11M20 4 9 15M13.5 17.5l4-4M10.5 17.5l-4-4M16 16l3.5 3.5M8 16l-3.5 3.5"/>`,
  peace: svg`<path d="M5 19c0-8.5 5.5-14 15-14 0 9.5-5.5 15-14 15M5 19l8-8"/>`,
  hourglass: svg`<path d="M6 3h12M6 21h12M7.5 3v2c0 3 4.5 5 4.5 7s-4.5 4-4.5 7v2M16.5 3v2c0 3-4.5 5-4.5 7s4.5 4 4.5 7v2"/>`,
  clock: svg`<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/>`,
  close: svg`<path d="M6 6l12 12M18 6 6 18"/>`,
  conscription: svg`<path d="M4 15a8 8 0 0 1 16 0zM2.5 15h19M12 7V4.5"/>`,
  drill: svg`<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>`,
  fortification: svg`<path d="M6 21V9h12v12M4 21h16M6 9V4h2.5v2.2h2.2V4h2.6v2.2h2.2V4H18v5M10 21v-3.5a2 2 0 0 1 4 0V21"/>`,
  territorialDefense: svg`<path d="M12 3l8 3v6c0 4.6-3.4 8-8 9-4.6-1-8-4.4-8-9V6z"/>`,
  logistics: svg`<path d="M2 6h11v10H2zM13 10h4l4 3.2V16h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>`,
  engineering: svg`<path d="M12.5 3.5l8 8-2.6 2.6-8-8zM11.3 9.7 3.5 17.5l3 3 7.8-7.8"/>`,
  taxation: svg`<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>`,
  play: svg`<path d="M7 4.5v15L19.5 12z"/>`,
  resume: svg`<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/><path d="M10 9v6l5-3z"/>`,
  map: svg`<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20"/>`,
  settings: svg`<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>`,
  help: svg`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.5v.7M12 17v.01"/>`,
  garrison: svg`<path d="M12 3l8 3v6c0 4.6-3.4 8-8 9-4.6-1-8-4.4-8-9V6z"/><path d="M9 9l6 6M15 9l-6 6"/>`,
  troops: svg`<circle cx="12" cy="6.5" r="2.8"/><path d="M6.5 21v-5.5a5.5 5.5 0 0 1 11 0V21M9.5 21v-4M14.5 21v-4"/>`,
  plane: svg`<path d="M12 2.5c-.9 0-1.4.8-1.4 1.8v5.2L3 14v2l7.6-2.3v4.1l-2.3 1.8v1.6l3.7-1.1 3.7 1.1v-1.6l-2.3-1.8v-4.1L21 16v-2l-7.6-4.5V4.3c0-1-.5-1.8-1.4-1.8z"/>`,
  plus: svg`<path d="M12 5v14M5 12h14"/>`,
  minus: svg`<path d="M5 12h14"/>`,
  check: svg`<path d="M4.5 12.5l5 5L20 7"/>`,
  goal: svg`<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>`,
  event: svg`<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.2v.01"/>`,
  book: svg`<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v16H5.5A1.5 1.5 0 0 0 4 20.5zM4 20.5A1.5 1.5 0 0 0 5.5 22H20v-3M8 7h8"/>`,
} satisfies Record<string, SVGTemplateResult>;

export type EndlessIconName = keyof typeof PATHS;

/** Ikona v barvě textu; `size` v pixelech. */
export function icon(name: EndlessIconName, size = 16, cls = "") {
  return html`<svg
    viewBox="0 0 24 24"
    width=${size}
    height=${size}
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="inline-block shrink-0 ${cls}"
  >
    ${PATHS[name]}
  </svg>`;
}
