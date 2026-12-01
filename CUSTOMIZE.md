# Making Upsticks Removals yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours a design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the wordmark, the page titles and
the footer), phone, email, address, messaging link, the website's address,
**Region and currency** (language, time zone, currency — prices show only
once a currency is chosen), **Service areas** (name + postcode beginnings),
taking online requests on or off, the urgent notice, **Email** (the sender
name and address request emails come from — a separate setting: change the
sender name too when you rename the business). The default words
of the website name no business and no town: read every section of
**Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** list on the service page; blank lines separate paragraphs.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give a pair of photos
the roles **Before** and **After** with the same pair number and the project
page shows a before-and-after comparison. Only published projects are public.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the name is set as the wordmark beside the “this way up” box mark), accent colour (Pillar-box red, Blanket blue, Canal green, Heather, Ink — every one keeps text readable), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (put words between `*asterisks*` to set them on the yellow tape), the introduction, the main photo (portrait), the button, the parcel label's title, and the second link (by default it jumps to the Load Plan) |
| The Load Plan | the drawn van on the home page: show it or not, its title, introduction and small print, your note for each home size (studio to five bedrooms or more), and your note for each special item (piano, large fridge-freezer, glass, antiques, gym equipment, garden things, bikes). **Leave an item note empty to leave that item off** — e.g. clear “A piano” if you do not move pianos. Keep the notes general: the drawing is never a quotation. The drawings and the loading are code |
| Home page — sections | the box stack's title and introduction, the “On the day” title and text, **“What we will never ask you”** (up to six lines — keep it true to how you work), the moves introduction, the four steps of “From a request to the last box”, the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and Request a quote |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

## Selling outside the UK

The demo business is in Manchester, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
  *Measurements* — metric or imperial.
- **Postcode districts.** The form asks for an area and, optionally, the
  first half of a UK postcode (“M20”), and offers to shorten a full postcode
  to its district. Elsewhere, relabel “Postcode district” in
  `src/quote/QuoteForm.tsx` (the offer only recognises UK postcodes and stays
  silent otherwise).
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`, so the international form (`+33 1 23 45 67 89`) works from
  anywhere. Visitors may type any number of 6–15 digits, with spaces,
  brackets, dots, dashes and a leading `+`.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in
  `src/quote/QuoteForm.tsx` and `src/components`; change them there for
  another language or for “ZIP code”. Everything the owner writes is in the
  dashboard.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast as text on paper (`#f6f1e7`) and card (`#ecdfc8`), and with white text on it — check before adding one |
| What goes in the van for each home size, or a new special item | `src/site/load-plan.ts` (`HOMES`, `SHAPES`, `SPECIAL_KINDS`) and the drawing in `src/components/LoadPlan.tsx` | A new item also needs its note field in `content.ts` and its option in `niche.ts` → `special_items` (same id) |
| Which steps of the form a question appears on | `src/quote/QuoteForm.tsx` → `MOVE_KEYS` (“The move”), `WHERE_KEYS` (“From and to”), `WHEN_KEYS` (“When”); every other question is on “Packing and extras” | — |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, a changed
  form, a paused business) belong to the engine's form controller. Change the
  layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.

## Your registrations, memberships and insurance

The demo names none, because a demonstration business has none. If you are a
member of a trade association such as the British Association of Removers
(BAR), follow a code of practice, are registered with a dispute-resolution
scheme, or hold goods-in-transit and public liability insurance, add it **in
your own words** — in the About page text, an answer in Questions and
answers, or the footer's legal line — only when it is true and current, with
the cover stated exactly as your policy states it. Never copy wording or a
logo from another business. The default FAQ answer about insurance says only
that you give the details of your cover in writing with the quotation: keep
it that honest.

The same goes for dates and prices: a completion date is fixed by the
solicitors, not by you, and a moving quotation is based on a survey. Never
promise a guaranteed date or a fixed price on the website.

## What the form never asks

The form asks for an area and a postcode district — never a street address —
and never for a list or value of belongings, alarm or key-safe codes, the
dates a home will stand empty, ID documents or bank details. The home page
says so (“What we will never ask you”). If you change the questions in the
dashboard, keep it that way; you collect the full address once the customer
has accepted a quotation, by phone or email.
