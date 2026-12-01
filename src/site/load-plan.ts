// The Load Plan's model: home sizes, special items, the pieces of furniture
// with their drawn sizes, and the loader that stacks them into vans. Plain
// data and arithmetic (no React), shared by the drawing (LoadPlan.tsx), the
// parcel label (Hero.tsx) and the tests. Size and item ids are the request
// form's option ids (niche.ts).

export const HOME_SIZES = [
  { id: 'studio', label: 'A studio or one room', short: 'Studio' },
  { id: '1-bed', label: 'One bedroom', short: '1 bed' },
  { id: '2-bed', label: 'Two bedrooms', short: '2 bed' },
  { id: '3-bed', label: 'Three bedrooms', short: '3 bed' },
  { id: '4-bed', label: 'Four bedrooms', short: '4 bed' },
  { id: '5-bed', label: 'Five bedrooms or more', short: '5+ bed' },
] as const;
export type HomeSize = (typeof HOME_SIZES)[number]['id'];

export const SPECIAL_ITEMS = [
  { id: 'piano', label: 'A piano' },
  { id: 'fridge', label: 'A large fridge-freezer' },
  { id: 'glass', label: 'Mirrors, glass and pictures' },
  { id: 'antiques', label: 'Antique or delicate furniture' },
  { id: 'gym', label: 'Gym equipment' },
  { id: 'garden', label: 'Garden furniture or pots' },
  { id: 'bikes', label: 'Bikes' },
] as const;
export type SpecialItem = (typeof SPECIAL_ITEMS)[number]['id'];

export type Kind =
  | 'box'
  | 'book-box'
  | 'wardrobe'
  | 'fridge'
  | 'washer'
  | 'sofa'
  | 'armchair'
  | 'mattress'
  | 'table'
  | 'chairs'
  | 'bookcase'
  | 'chest'
  | 'desk'
  | 'lamp'
  | 'plant'
  | 'piano'
  | 'american-fridge'
  | 'glass'
  | 'dresser'
  | 'treadmill'
  | 'garden'
  | 'bike';

/** Width and height in grid units (one unit = 20 drawing pixels); `order` decides where it is loaded: low first, at the front. */
export const SHAPES: Record<Kind, { w: number; h: number; order: number; name: string }> = {
  piano: { w: 7, h: 7, order: 0, name: 'a piano' },
  'american-fridge': { w: 5, h: 9, order: 1, name: 'an American-style fridge-freezer' },
  treadmill: { w: 7, h: 4, order: 2, name: 'a treadmill' },
  fridge: { w: 3, h: 8, order: 3, name: 'a fridge-freezer' },
  washer: { w: 3, h: 4, order: 3, name: 'a washing machine' },
  wardrobe: { w: 4, h: 10, order: 4, name: 'a wardrobe' },
  bookcase: { w: 3, h: 9, order: 5, name: 'a bookcase' },
  dresser: { w: 5, h: 6, order: 5, name: 'an antique dresser' },
  chest: { w: 4, h: 4, order: 6, name: 'a chest of drawers' },
  desk: { w: 5, h: 4, order: 6, name: 'a desk' },
  sofa: { w: 9, h: 4, order: 7, name: 'a sofa' },
  armchair: { w: 4, h: 4, order: 8, name: 'an armchair' },
  mattress: { w: 1, h: 9, order: 9, name: 'a mattress' },
  table: { w: 1, h: 7, order: 9, name: 'a table top' },
  glass: { w: 1, h: 7, order: 9, name: 'a picture crate' },
  chairs: { w: 3, h: 4, order: 10, name: 'stacked chairs' },
  box: { w: 3, h: 3, order: 11, name: 'a box' },
  'book-box': { w: 2, h: 2, order: 12, name: 'a book box' },
  lamp: { w: 1, h: 4, order: 13, name: 'a lamp' },
  plant: { w: 2, h: 3, order: 14, name: 'a plant' },
  garden: { w: 4, h: 4, order: 15, name: 'garden furniture' },
  bike: { w: 5, h: 4, order: 16, name: 'a bike' },
};

const many = (kind: Kind, n: number): Kind[] => Array.from({ length: n }, () => kind);
const ONE_BED: Kind[] = ['fridge', 'washer', 'wardrobe', 'mattress', 'sofa', 'chest', 'table', 'lamp', ...many('box', 4), ...many('book-box', 2)];
const TWO_BED: Kind[] = [...ONE_BED, 'wardrobe', 'mattress', 'armchair', 'plant', ...many('box', 3), ...many('book-box', 4)];
const THREE_BED: Kind[] = [...TWO_BED, 'bookcase', 'mattress', 'chest', ...many('book-box', 2)];
const FOUR_BED: Kind[] = [...THREE_BED, 'wardrobe', 'sofa', 'desk', 'mattress', 'chairs', ...many('box', 6)];
const HOMES: Record<HomeSize, Kind[]> = {
  studio: ['mattress', 'armchair', 'chest', 'table', 'lamp', 'plant', ...many('box', 4), ...many('book-box', 3)],
  '1-bed': ONE_BED,
  '2-bed': TWO_BED,
  '3-bed': THREE_BED,
  '4-bed': FOUR_BED,
  '5-bed': [...FOUR_BED, 'wardrobe', 'bookcase', 'mattress', 'chest', 'lamp', ...many('box', 5), ...many('book-box', 2)],
};
const SPECIAL_KINDS: Record<SpecialItem, Kind[]> = {
  piano: ['piano'],
  fridge: ['american-fridge'],
  glass: ['glass', 'glass'],
  antiques: ['dresser'],
  gym: ['treadmill'],
  garden: ['garden', 'plant'],
  bikes: ['bike', 'bike'],
};
/** A big fridge-freezer replaces the ordinary one. */
const REPLACES: Partial<Record<SpecialItem, Kind>> = { fridge: 'fridge' };

/** Room colours of the box labels (drawing colours, named in the legend beside the van). */
export const ROOMS = [
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'living', label: 'Living room' },
  { id: 'bedroom', label: 'Bedrooms' },
  { id: 'bathroom', label: 'Bathroom' },
  { id: 'study', label: 'Study' },
] as const;

export const COLS = 33;
export const ROWS = 12;
export const U = 20;
const K = 1.5;
/** The inside of the van body in the drawing: front wall (x) and floor (y). */
export const IN_X = 252;
export const FLOOR = 320;

export interface Placed {
  kind: Kind;
  col: number;
  row: number;
  room: number;
}

/**
 * Loads the pieces van by van: each one goes in low and as far forward as it
 * fits, on top of what is already there (a skyline across the van's length).
 * A piece that fits in no van started so far starts the next one.
 */
export function loadVans(kinds: Kind[]): Placed[][] {
  const sorted = kinds.map((k, i) => ({ k, i })).sort((a, b) => SHAPES[a.k].order - SHAPES[b.k].order || a.i - b.i);
  const vans: Array<{ sky: number[]; load: Placed[] }> = [];
  const newVan = () => {
    const van = { sky: Array(COLS).fill(0) as number[], load: [] as Placed[] };
    vans.push(van);
    return van;
  };
  // The lowest place it fits, the furthest forward of those: the load is built up evenly from the front.
  const fit = (sky: number[], w: number, h: number) => {
    let best: { c: number; base: number } | null = null;
    for (let c = 0; c + w <= COLS; c++) {
      const base = Math.max(...sky.slice(c, c + w));
      if (base + h <= ROWS && (!best || c + base * K < best.c + best.base * K)) best = { c, base };
    }
    return best;
  };
  let box = 0;
  for (const { k } of sorted) {
    const { w, h } = SHAPES[k];
    let van = vans.find((v) => fit(v.sky, w, h)) ?? null;
    if (!van) van = newVan();
    const at = fit(van.sky, w, h);
    if (!at) continue;
    for (let c = at.c; c < at.c + w; c++) van.sky[c] = at.base + h;
    van.load.push({ kind: k, col: at.c, row: at.base, room: k === 'box' || k === 'book-box' ? box++ % ROOMS.length : -1 });
  }
  return vans.map((v) => v.load);
}

export function loadFor(size: HomeSize, items: SpecialItem[]): Placed[][] {
  let kinds = [...HOMES[size]];
  for (const item of items) {
    const replaced = REPLACES[item];
    if (replaced) {
      const at = kinds.indexOf(replaced);
      if (at >= 0) kinds.splice(at, 1);
    }
    kinds = [...kinds, ...SPECIAL_KINDS[item]];
  }
  return loadVans(kinds);
}

