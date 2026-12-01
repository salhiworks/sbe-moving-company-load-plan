// Upsticks's colours.
//  - ACCENTS colour buttons and links on paper (#f6f1e7) and kraft card
//    (#ecdfc8). Every one keeps white text readable on it and stays readable
//    as text on paper and on card (WCAG AA, 4.5:1 or more; measured ratios
//    beside each: as text on paper / on card / white text on the accent).
//    The owner picks one in the dashboard and cannot pick anything else.
//  - On the blanket-navy Load Plan band and the closing band, buttons are
//    sticker yellow with ink text (9.84:1) whatever the accent, so no accent
//    ever has to stand on navy.
//  - The room-label colours of the Load Plan's boxes are drawing colours (SVG
//    fills next to a written legend), never text, so they are not the owner's.

export const ACCENTS = [
  { value: '#b3302a', label: 'Pillar-box red' }, // 5.53 / 4.73 / 6.23
  { value: '#2a4d8f', label: 'Blanket blue' }, // 7.30 / 6.24 / 8.21
  { value: '#1e5f4e', label: 'Canal green' }, // 6.66 / 5.69 / 7.49
  { value: '#6b3b66', label: 'Heather' }, // 7.64 / 6.53 / 8.60
  { value: '#1d2130', label: 'Ink' }, // 14.21 / 12.16 / 16.00
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.8);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
