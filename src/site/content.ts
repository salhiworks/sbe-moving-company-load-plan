// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any removals firm:
// no business name, no town, no claim (the demo's Upsticks-and-Manchester
// words are in demo.ts). Bounded on purpose: the owner changes content, never
// the layout. Field ids are permanent — rename a label, never an id.
// See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

const sizeNote = (id: string, label: string, text: string) => ({
  id: `load.size.${id}`,
  type: 'longText' as const,
  label,
  default: text,
  maxLength: 260,
  help: 'What this size of move usually involves, in general terms. Leave empty to use the general note.',
});
const itemNote = (id: string, label: string, text: string) => ({
  id: `load.item.${id}`,
  type: 'text' as const,
  label,
  default: text,
  maxLength: 160,
  help: 'Shown when a visitor adds this to the Load Plan. Leave empty to leave the item off.',
});

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Removals & storage', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Removals · packing · storage', maxLength: 60, help: 'For example your services and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Up sticks. *We’ll carry the rest.*', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to set them in the accent style.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Homes, flats and offices packed, wrapped, carried and set down room by room — planned from a survey, so the quotation is for the move you really have.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '4:5, portrait', help: 'Portrait, at least 1200 px wide: your own crew, van or a packed room. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Get a moving quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.labelTitle', type: 'text', label: 'The parcel label: title', default: 'Start with the label', maxLength: 40, help: 'The small From / To form on the photo.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Load the van', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#load-plan', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'load',
      label: 'The Load Plan',
      description: 'The drawn van on the home page that visitors load to the size of their home. The drawing is fixed; the words are yours.',
      fields: [
        { id: 'load.show', type: 'toggle', label: 'Show the Load Plan', default: true },
        { id: 'load.title', type: 'text', label: 'Title', default: 'Load the van', maxLength: 60 },
        { id: 'load.intro', type: 'longText', label: 'Introduction', default: 'Choose the size of your home and watch it go in — heavy and square at the front, soft and light on top, every box labelled for its room. Add anything that needs special handling.', maxLength: 300 },
        { id: 'load.disclaimer', type: 'text', label: 'Small print under the drawing', default: 'A drawing, not a survey: every move is quoted after we have seen it.', maxLength: 120 },
        sizeNote('studio', 'Studio or one room', 'A studio or a single room is often a few hours with a small van — less when the stairs are kind. A short video call is usually enough to quote it.'),
        sizeNote('1-bed', 'One bedroom', 'A one-bedroom flat usually fits one van in a morning or an afternoon. Stairs, lifts and parking at both ends make most of the difference.'),
        sizeNote('2-bed', 'Two bedrooms', 'Two bedrooms is often a day’s work for a crew of two or three. The survey settles the van and the crew; packing the day before saves the morning.'),
        sizeNote('3-bed', 'Three bedrooms', 'A three-bedroom home is usually a full day, often with packing the day before. The crew and the vans are planned from the survey, not from the bedroom count.'),
        sizeNote('4-bed', 'Four bedrooms', 'Four bedrooms often means a second van or a second trip, and packing over a day or two. A survey is the only honest way to say which.'),
        sizeNote('5-bed', 'Five bedrooms or more', 'A larger home is planned over several days — packing, the move, sometimes storage in between. We walk round with you before anything is quoted.'),
        itemNote('piano', 'A piano', 'A piano trolley, straps and an extra pair of hands — tell us about the stairs and the turns.'),
        itemNote('fridge', 'A large fridge-freezer', 'Defrosted and dry the night before; we check it fits the doorways at both ends.'),
        itemNote('glass', 'Mirrors, glass and pictures', 'Packed upright in picture cartons or a made-to-size crate, never flat under anything.'),
        itemNote('antiques', 'Antique or delicate furniture', 'Wrapped in blankets and strapped on its own, with drawers and doors secured.'),
        itemNote('gym', 'Gym equipment', 'Heavy and awkward: partly taken apart where the maker allows, and carried, not dragged.'),
        itemNote('garden', 'Garden furniture or pots', 'Loaded last at the back, so it comes off first and stays out of the house.'),
        itemNote('bikes', 'Bikes', 'Pedals and handlebars turned, wrapped against the paintwork, and strapped upright.'),
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'Everything that goes in the van', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Six kinds of move, from a single piano to a whole family home.', maxLength: 300 },
        { id: 'home.careTitle', type: 'text', label: 'Care: title', default: 'Wrapped before it leaves the room.', maxLength: 80 },
        {
          id: 'home.careBody',
          type: 'longText',
          label: 'Care: text',
          default:
            'Furniture goes into blankets in the room it stands in, before it meets a doorframe. Floors and banisters are covered where we carry, and every box is labelled with the room it is going to — so on the other side, it is set down there, not in the hall.\n\nWe would rather see a move than guess at it: a short survey, on a video call or in person, is how the van, the crew and the time are planned.',
          maxLength: 900,
        },
        { id: 'home.privacyTitle', type: 'text', label: 'What we never ask: title', default: 'What we will never ask you', maxLength: 60 },
        {
          id: 'home.privacyItems',
          type: 'list',
          label: 'What we never ask',
          itemLabel: 'Item',
          maxItems: 6,
          fields: [{ id: 'text', type: 'text', label: 'Item', default: '', maxLength: 120, required: true }],
          default: [
            { text: 'Your full address — an area and the first half of the postcode is enough until you go ahead' },
            { text: 'A list of your valuables or what they are worth' },
            { text: 'Alarm codes, key-safe codes or where a key is hidden' },
            { text: 'When your home will be empty, beyond the move itself' },
            { text: 'Bank details or ID before you have accepted a quotation' },
          ],
        },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'From recent moves', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Packed rooms, wrapped furniture and loaded vans — the work you see on moving day.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How a quote works: title', default: 'From a request to the last box', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a quote works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You send the label', body: 'Where from, where to, how big, roughly when. A few minutes, and it commits you to nothing.' },
            { title: 'We see the move', body: 'A video call or a visit: the furniture, the stairs, the parking at both ends.' },
            { title: 'A written quotation', body: 'The crew, the van, the packing and any storage — itemised, to read in your own time.' },
            { title: 'You decide, then we book', body: 'Nothing is booked until you accept. If your completion date moves, tell us as soon as you know.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Where are you moving to?', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts the conversation; you decide once you have the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Removers who plan the move before they lift anything.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We move homes, flats, offices and the awkward pieces in between — and pack, store and unpack them when that helps.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'Most of a good move happens before moving day: the survey, the plan for the stairs and the parking, the boxes packed and labelled by room. We take the time those need and write them into the quotation, so you can see what you are paying for.\n\nOn the day, the crew you meet is the crew that planned it. Furniture is wrapped where it stands, the van is loaded so the first things you need come off first, and nothing is left in the hall.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:3', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Seen, not guessed', body: 'Every move is quoted after a survey — a video call or a visit — and the quotation says what it is based on.' },
            { title: 'Wrapped where it stands', body: 'Blankets go on in the room, not at the van, and floors and banisters are covered where we carry.' },
            { title: 'Labelled for the new home', body: 'Boxes travel marked with the room they belong in, and are set down there.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we move people from', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'These are the areas we start most moves from. Moving further, or from somewhere not listed? Ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a quotation is the request form. For anything else — a date that has moved, a question about storage — call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Saturday, 8 am to 6 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks for a quotation. Nothing is booked until you have read the written quotation and accepted it.' },
            { question: 'Why do you want to see the home first?', answer: 'Because two homes with the same number of bedrooms can need very different moves. A survey — a video call or a visit — shows the furniture, the stairs and the parking, and the quotation is based on it.' },
            { question: 'Our completion date is not fixed yet. Can we still ask?', answer: 'Yes. Tell us the window you expect; we can survey and quote now. Dates usually only become certain when contracts are exchanged, so tell us as soon as yours is.' },
            { question: 'Why don’t you ask for our full address?', answer: 'We do not need it to reply. An area and the first half of the postcode tell us enough about distance and parking to start; the full address comes later, if you go ahead.' },
            { question: 'Are our things insured while you move them?', answer: 'Ask us for the details of our cover in writing with your quotation, and check what your own home insurance includes for a move.' },
            { question: 'Can you keep our things between two completion dates?', answer: 'Often, yes — choose storage in the request and say roughly how long. We collect, store and deliver when your new home is ready.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the areas you are moving from and to (and the postcode districts, if you give them), your answers about the move and any notes. We use them only to reply to you and to prepare a quotation.\n\nWe do not ask for your full address, a list or valuation of your belongings, alarm or key-safe codes, when your home will be empty, ID documents or bank details — please do not put them in the notes.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Homes packed, carried and set down room by room.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Home removals, flats and small moves, packing and unpacking, storage, office moves and specialist items such as pianos — quoted after a survey.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
