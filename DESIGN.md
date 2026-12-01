# Upsticks Removals — design

**Upsticks Removals (Manchester, UK) is a fictional demonstration business.**
“Up sticks” is the British idiom for moving house. Its contact details are a
reserved `.example` domain and an Ofcom drama-range number (0161 496 0347);
its example moves are illustrated with credited stock photographs (PHOTOS.md).

**Starter:** `moving-company-load-plan` · **Design:** The Load Plan ·
**Concepts:** `concepts/moving-company-load-plan/` (three directions; why this
one won).

## The business (research, 2026-11-28)

What a removals firm sells, and how a customer asks for it — from the British
Association of Removers' consumer guide (“Avoid the headache”), the Home
Owners' Alliance and Which? guidance on choosing a remover, and the request
forms of several UK firms:

- **Six kinds of work:** whole-home removals, flats and small moves (studios,
  student rooms, single large items), packing and unpacking, storage
  (typically between two completion days), office moves, and specialist items
  (pianos, antiques, large glass, heavy appliances).
- **A quotation follows a survey.** Removers quote properly after seeing the
  home — in person or, increasingly, on a video call. Online “instant prices”
  are estimates. So the form asks how the customer would like the move to be
  seen, and every service says “Quoted after a survey”.
- **What decides the job:** the size of the home (bedrooms are the industry's
  shorthand), the access at **both ends** (stairs, flats with or without a
  lift, the walk from the van, parking restrictions and bay suspensions, narrow
  streets), the date, packing, furniture to dismantle, storage, and items that
  need special handling.
- **Dates are not the remover's.** In a sale or purchase, the date is fixed
  only when contracts are exchanged, and keys can be released late on
  completion day. So the form asks for a **window** (“in two to six weeks”),
  an optional date, and **how fixed** it is — never a promise.
- **What not to ask before replying:** the full address (an area and the
  postcode district — “M20” — tell the remover about distance and parking),
  a list or valuation of belongings, alarm or key-safe codes, when the home
  will be empty, ID documents or bank details. The form asks none of these,
  its help text says not to type them, and the home page says so as a promise
  (“What we will never ask you”).
- **Not claimed:** no insurance amounts, no BAR or other membership, no
  “guaranteed” dates or prices, no volumes or crew sizes as a quotation. The
  owner adds their own registrations and cover (CUSTOMIZE.md).

## The idea: the Load Plan

A home becomes a load and a load becomes a home again — that is the job. The
signature is a removal van drawn from the side with its body cut away. The
visitor picks the size of their home and the van is **loaded on the page** the
way a crew loads one: heavy and square at the front (fridge-freezer, washing
machine, wardrobes in blue quilted blankets), soft and light on top (mattresses
on edge, sofas in blankets), boxes stacked with **colour-coded room labels**
(kitchen yellow, living room blue, bedrooms pink, bathroom teal, study green —
a real removals practice, with a written legend). A larger home spills into
a second van, captioned “a second van or a second trip”. Seven toggles add
what changes a quotation: a piano, a large fridge-freezer, mirrors and glass,
antiques, gym equipment, garden things, bikes.

The card beside it says, in the owner's words, what that size of move usually
involves and what each special item needs, and **“Ask for a quote for this
move”** opens the request with the home size and the items already chosen
(`/quote/?service=home-removals&size=3-bed&items=piano,bikes`). The drawing
carries no figures — no cubic feet, no hours, no crew count — and says so:
“A drawing, not a survey: every move is quoted after we have seen it.”

How it works: `src/site/load-plan.ts` is plain data and arithmetic. Each piece
has a size on a 33 × 12 grid; the loader sorts them heaviest first and places
each in the lowest, most-forward place it fits on top of what is already
there (a skyline across the van's length), trying earlier vans before starting
a new one. It is deterministic, so the page written at build time and the
browser draw the same SVG. Pieces slide in from the open back doors one after
another (24 ms apart); with reduced motion they are simply there. The whole
drawing is one `role="img"` with a sentence describing the load (“…12 boxes
labelled by room, a fridge-freezer, a washing machine, a wardrobe…”); the
controls are native buttons with `aria-pressed`; the card is a polite live
region. Without JavaScript the drawing shows the two-bedroom load and a list
of every size's note replaces the controls.

### The parcel label

The hero's photograph carries a kraft shipping tag — punched hole, barcode,
“This way up” — with three fields: **From** and **To** (area or postcode
district) and **Home** (size). It is a plain GET form to `/quote/`: it works
without JavaScript, and the request form picks the answers up from the
address once. “No street address needed.”

## The homepage, in order

1. **Hero** — Young Serif headline with its asterisked words set on a strip of
   sticker-yellow tape (“Up sticks. *We'll carry the rest.*”), three stencil
   marks (Surveyed first · Wrapped in the room · Labelled by room), a portrait
   photograph with the parcel label pinned across its corner.
2. **The Load Plan** — on blanket navy with a quilted diamond texture.
3. **Services as a stack of boxes** — kraft cards with a torn strip of tape
   across the lid, a photograph inside, a white box label with the stencilled
   word and “2 / 6”; sizes vary like a real stack (a wide box first, a long
   low box last).
4. **On the day** — two photographs as prints (a chair in bubble wrap, a box
   being taped) beside the care text, and the **“What we will never ask you”**
   card: each line crossed with a red ✕.
5. **From recent moves** — example moves as photo prints, “Demonstration”
   stickers on each.
6. **From a request to the last box** — the process printed on a run of
   parcel tape, slightly askew.
7. **Areas** as postcode-district stickers (“M20 · Didsbury”).
8. **Closing** on blanket navy (“Where are you moving to?”) and a footer that
   starts with a strip of yellow tape printed “This way up · Handle with care”.

What it shares with no other starter: no route line or map (the plumbing
starter's transit map is its own), no dial, no drawn plan from above; its
type pairing, palette and section rhythm are its own.

## Type

| Use | Face | Fallback (metric-matched, `scripts/measure-fonts.mjs`) |
|---|---|---|
| Headlines, card titles | **Young Serif** 400 — sturdy, friendly, a little homely | Georgia at `size-adjust: 113.2%` |
| Text and interface | **Onest** (variable, 400–650) — clear and warm | Arial at 105.2% (regular), 100.4% (bold) |
| Labels only | **Big Shoulders Stencil** (variable, 700–800) — the stencil on a crate | Arial Narrow at 85.6% |

Headline measures are set in `em`, not `ch`, so a late font cannot change
where the hero breaks (`tests/fonts.spec.ts`). The stencil face never sets a
sentence: kickers, box labels, steps, the tape.

## Colour

| Token | Value | Use |
|---|---|---|
| Paper | `#f6f1e7` | page |
| Card (kraft) | `#ecdfc8` | boxes, the parcel label, cards |
| Ink | `#1d2130` | text — 14.21:1 on paper, 12.16:1 on card |
| Muted | `#545a6b` | secondary text — 6.11:1 on paper, 5.23:1 on card |
| Blanket navy | `#1f2c4f` | the Load Plan and closing bands; text on it is paper (12.18:1) or `#c9cede` |
| Sticker yellow | `#f4c542` | labels, tape, buttons on navy (ink text 9.84:1) |
| Accent (owner's) | Pillar-box red `#b3302a` (default), Blanket blue `#2a4d8f`, Canal green `#1e5f4e`, Heather `#6b3b66`, Ink `#1d2130` | buttons and links — each ≥ 4.73:1 as text on card, ≥ 6.23:1 with white text (`src/site/palette.ts`) |

Room-label and drawing colours are fills next to written labels, never text.
On navy, buttons are always sticker yellow, whatever the accent, so no accent
has to stand on navy. Focus: a 3 px accent ring (sticker yellow on navy).

## The request form

Six steps, each a cardboard box in the progress strip that is **taped shut**
when its step is done (done steps are buttons back to that step):

1. **The move** — the service, then its size question (home size, how much
   for a small move, desks for an office, amount and length for storage, the
   item for specialist moves, what to pack).
2. **From and to** — “Areas and postcode districts only — no street address
   until you decide to go ahead.” Area or town and postcode district for
   where the move starts (worded per service: “Where are things now?” for
   storage), the same for where it goes, and access at both ends. A full
   postcode typed gets a gentle offer, never an error: “The first half is all
   we need for now. **Keep only M20**.”
3. **When** — the window, an optional date, how fixed it is.
4. **Packing and extras** — packing, furniture to take apart, storage, special
   items (“no need to list, photograph or value what you own”), how the
   survey should happen, and notes (whose help text names what not to type).
5. **Your details** — name, email or phone, how to reply.
6. **Check and send** — a review grouped by step with “Change” links, and
   “This asks for a quotation — it is not a booking.”

The receipt is a shipping label: reference in stencil, received time, what
happens next. Every rule — validation, the request key, retries, a paused or
changed form, Turnstile — is the engine's form controller's.

## Photography

Warm, daylight interiors and hands at work, no faces: packed rooms, paper and
bubble wrap, a van's hold, a storage mezzanine, an upright piano, a Manchester
street of red brick and terracotta. Fifteen Pexels photographs by eleven
photographers (PHOTOS.md). They appear as **prints** — white borders, a slight
turn — or inside the kraft boxes, never as full-bleed hero backgrounds, which
keeps the stock look out and the craft in.

## Motion

Pieces loading into the van; a box card lifting and turning slightly on hover;
links' arrows nudging. All of it stops under `prefers-reduced-motion`
(`tests/a11y.spec.ts`, `tests/loadplan.spec.ts`).
