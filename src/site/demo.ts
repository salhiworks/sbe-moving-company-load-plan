// The demo: a complete fictional Upsticks Removals, run entirely in the
// browser by the engine's Demo Engine (`npm run dev:demo`, `npm run
// build:demo`). It makes no Supabase or Resend request and is never indexed.
// Everything here is invented: the business, its contact details (a reserved
// .example domain and an Ofcom drama-range Manchester number) and the
// requests. The projects are EXAMPLES of how Upsticks presents its work,
// illustrated with real stock photographs (Pexels, PHOTOS.md): they describe
// only what each photograph shows — no client, address, date or outcome is
// claimed. No prices are set: a starting price is the owner's to choose
// (CUSTOMIZE.md).
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});
const EXAMPLE = 'An example of how a move is presented here, illustrated with a stock photograph (credited in the starter). The notes describe what the photograph shows and how this kind of job is usually done.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'upsticks-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Removals · Manchester and around',
    'home.intro': 'Homes, flats and offices across Manchester packed, wrapped, carried and set down room by room — planned from a survey, so the quotation is for the move you really have.',
    'about.intro': 'Upsticks Removals moves homes, flats and small offices from Manchester and the towns around it — from Victorian terraces with steep stairs to flats with a lift and a loading bay — and packs, stores and unpacks them when that helps.',
    'areas.intro': 'Most of our moves start in south and central Manchester, Salford and Stockport. Moving further, or from somewhere not listed? Ask anyway — we will tell you straight away whether we can help.',
    'footer.note': 'Homes packed, carried and set down room by room, from Manchester.',
    'seo.description': 'Upsticks Removals moves homes across Manchester: house removals, flats and small moves, packing, storage, office moves and pianos — quoted after a survey.',
  },
  business: {
    name: 'Upsticks Removals',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'hello@upsticks-removals.example',
    phone: '0161 496 0347',
  },
  prices: {
    'home-removals': { startingPriceMinor: null },
    'small-moves': { startingPriceMinor: null },
    'packing-service': { startingPriceMinor: null },
    storage: { startingPriceMinor: null },
    'office-moves': { startingPriceMinor: null },
    'specialist-items': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Didsbury', postcodePrefixes: ['M20'] },
    { name: 'Chorlton', postcodePrefixes: ['M21'] },
    { name: 'Levenshulme', postcodePrefixes: ['M19'] },
    { name: 'Ancoats and the Northern Quarter', postcodePrefixes: ['M4'] },
    { name: 'Salford Quays', postcodePrefixes: ['M50'] },
    { name: 'Prestwich', postcodePrefixes: ['M25'] },
    { name: 'Heaton Moor', postcodePrefixes: ['SK4'] },
    { name: 'Sale', postcodePrefixes: ['M33'] },
  ],
  projects: [
    {
      slug: 'labelled-for-the-new-rooms',
      title: 'Labelled for the new rooms',
      summary: 'Example: packed boxes marked “Kitchen” and “Office”, ready to go.',
      story: `${EXAMPLE}\n\nA box marked with the room it is going to is set down in that room, not in the hall. The photograph shows two sealed boxes labelled “Kitchen” and “Office” on a table between house plants.`,
      services: ['packing-service'],
      featured: true,
      images: [photo('labels')],
    },
    {
      slug: 'a-van-loaded-from-the-front',
      title: 'A van loaded from the front',
      summary: 'Example: boxes stacked inside a van, its back doors open to the street.',
      story: `${EXAMPLE}\n\nA load is built from the front of the van backwards, heavy and square pieces low, so it cannot shift on the road. The photograph shows cardboard boxes stacked in an empty van, looking out of its open back doors.`,
      services: ['home-removals'],
      featured: true,
      images: [photo('van')],
    },
    {
      slug: 'an-old-upright-piano',
      title: 'An old upright piano',
      summary: 'Example: a black upright piano with sheet music on its stand.',
      story: `${EXAMPLE}\n\nA piano is planned for the route out — stairs, turns and door widths — and moved on a piano trolley with straps. The photograph shows an old black upright piano with music open on its stand.`,
      services: ['specialist-items'],
      featured: true,
      images: [photo('piano')],
    },
    {
      slug: 'china-in-paper',
      title: 'China, one piece at a time',
      summary: 'Example: cups and bowls wrapped in brown paper and packed into a box.',
      story: `${EXAMPLE}\n\nGlass and china are wrapped piece by piece and packed on their edges, with paper between them and at the top of the box. The photograph shows hands packing ceramic cups and bowls in brown paper.`,
      services: ['packing-service'],
      images: [photo('china')],
    },
    {
      slug: 'a-chair-wrapped-for-the-journey',
      title: 'A chair wrapped for the journey',
      summary: 'Example: an upholstered chair wrapped before it leaves the room.',
      story: `${EXAMPLE}\n\nUpholstery is wrapped in the room it stands in, before it meets a doorframe. The photograph shows a chair wrapped in bubble wrap beside a bright window.`,
      services: ['home-removals'],
      images: [photo('wrapped-chair')],
    },
    {
      slug: 'an-attic-room-ready-to-go',
      title: 'An attic room, ready to go',
      summary: 'Example: boxes and suitcases on a bed under a skylight.',
      story: `${EXAMPLE}\n\nTop-floor rooms decide how long a move takes: every box goes down the stairs. The photograph shows taped boxes and two suitcases on a bed in an attic room.`,
      services: ['small-moves'],
      images: [photo('attic')],
    },
    {
      slug: 'a-room-down-to-boxes',
      title: 'A room down to boxes',
      summary: 'Example: an empty white room with piles of cardboard boxes.',
      story: `${EXAMPLE}\n\nThe last day before a move often looks like this. The photograph shows piles of cardboard boxes, some still open, across the floor of an empty white room.`,
      services: ['home-removals'],
      images: [photo('stack')],
    },
    {
      slug: 'storage-on-the-mezzanine',
      title: 'Storage on the mezzanine',
      summary: 'Example: a row of steel storage units along a walkway.',
      story: `${EXAMPLE}\n\nWhen one completion day does not meet the next, a home can wait in storage. The photograph shows a long row of steel storage units along a mezzanine walkway.`,
      services: ['storage'],
      images: [photo('storage')],
    },
  ],
  leads: [
    { name: 'Imogen Partridge', service: 'home-removals', ageHours: 5, status: 'new', area: 'Didsbury', seen: false, note: 'Three-bed terrace to Heaton Moor; completion expected but not fixed.' },
    { name: 'Desmond Achterberg', service: 'specialist-items', ageHours: 30, status: 'contacted', area: 'Chorlton' },
    { name: 'Ruth Okonjo', service: 'small-moves', ageHours: 76, status: 'quote_sent', estimatedValueMinor: 48000, area: 'Levenshulme' },
    { name: 'Mara Lindqvist', service: 'office-moves', ageHours: 172, status: 'won', estimatedValueMinor: 265000, area: 'Ancoats and the Northern Quarter' },
  ],
  owner: { email: 'owner@upsticks-removals.example', password: 'upsticks-demo' },
};

export default demo;
