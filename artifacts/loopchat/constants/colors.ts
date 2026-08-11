/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#19233b',
    tint: '#ff7657',

    // Core surfaces
    background: '#fffaf6',
    foreground: '#19233b',

    // Cards / elevated surfaces
    card: '#ffffff',
    cardForeground: '#19233b',

    // Primary action color (buttons, links, active states)
    primary: '#ff7657',
    primaryForeground: '#ffffff',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#f4eee8',
    secondaryForeground: '#19233b',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#f8eee8',
    mutedForeground: '#8d8793',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#d8f3ec',
    accentForeground: '#193c39',

    // Destructive actions (delete, error states)
    destructive: '#e05b61',
    destructiveForeground: '#ffffff',

    // Borders and input outlines
    border: '#eee4df',
    input: '#eadfd9',
  },

  dark: {
    text: '#fffaf6',
    tint: '#ff9076',
    background: '#161b2c',
    foreground: '#fffaf6',
    card: '#20263a',
    cardForeground: '#fffaf6',
    primary: '#ff9076',
    primaryForeground: '#241b2b',
    secondary: '#2a3044',
    secondaryForeground: '#fffaf6',
    muted: '#242b40',
    mutedForeground: '#a9a5b4',
    accent: '#21443f',
    accentForeground: '#d8f3ec',
    destructive: '#f2787f',
    destructiveForeground: '#241b2b',
    border: '#353b4e',
    input: '#3b4052',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 16,
};

export default colors;
