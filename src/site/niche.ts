// Upsticks's services and the questions the request form asks for each — what
// a removals firm needs before it can reply and arrange a survey (DESIGN.md,
// "The business"): where from and where to (an AREA and a postcode DISTRICT
// only — never a street address before the business replies), how big the
// home is, the access at both ends, a date window and how fixed it is,
// packing, storage, furniture to take apart and the things that need special
// handling. Never: inventories or values of belongings, alarm or key-safe
// codes, dates the home stands empty, ID documents or bank details.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning. The home_size and special_items option
// ids are the Load Plan's ids (src/components/LoadPlan.tsx).
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

const ACCESS = options(
  ['stairs', 'Stairs inside the home'],
  ['upper-no-lift', 'A flat above the ground floor, no lift'],
  ['lift', 'A flat with a lift'],
  ['long-carry', 'A long walk from where a van can stop'],
  ['permit', 'Parking needs a permit or a bay suspension'],
  ['narrow', 'A narrow street, a low arch or a tight turn'],
  ['easy', 'None of these — straightforward'],
);

export const niche = defineServiceNiche({
  id: 'removals',
  label: 'Moving Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  questions: {
    moving_to: {
      kind: 'place',
      label: 'Moving to',
      help: 'The area or town, and the postcode district if you know it — just the first half, such as SK4. No street address yet: we only need it once you decide to go ahead.',
      required: true,
      postcode: 'optional',
    },
    home_size: {
      kind: 'select',
      label: 'How big is the home you are leaving?',
      required: true,
      options: options(
        ['studio', 'A studio or one room'],
        ['1-bed', 'One bedroom'],
        ['2-bed', 'Two bedrooms'],
        ['3-bed', 'Three bedrooms'],
        ['4-bed', 'Four bedrooms'],
        ['5-bed', 'Five bedrooms or more'],
      ),
    },
    load_size: {
      kind: 'select',
      label: 'How much is moving?',
      required: true,
      options: options(['items', 'A few large items'], ['student', 'A student room'], ['room', 'About a room’s worth'], ['studio', 'A studio or a small flat']),
    },
    access_from: {
      kind: 'multiSelect',
      label: 'Getting things out: the home you are leaving',
      help: 'Choose all that apply. Stairs, lifts and parking decide how many people and how long.',
      required: true,
      options: ACCESS,
    },
    access_to: {
      kind: 'multiSelect',
      label: 'Getting things in: the new home',
      help: 'If you know. Choose all that apply.',
      options: ACCESS,
    },
    move_window: {
      kind: 'select',
      label: 'When are you hoping to move?',
      required: true,
      options: options(['soon', 'In the next two weeks'], ['weeks', 'In two to six weeks'], ['months', 'In two to three months'], ['later', 'Later than that'], ['unsure', 'Not sure yet']),
    },
    move_date: {
      kind: 'date',
      label: 'A date, if you have one',
      help: 'A preference, not a booking. Buying or selling? The date is usually only fixed once contracts are exchanged.',
      maxDaysAhead: 365,
    },
    date_fixed: {
      kind: 'select',
      label: 'How fixed is that date?',
      options: options(['fixed', 'Fixed — a completion or tenancy date'], ['expected', 'Expected, not confirmed yet'], ['flexible', 'Flexible']),
    },
    packing: {
      kind: 'select',
      label: 'What about packing?',
      options: options(
        ['self', 'We’ll pack everything ourselves'],
        ['fragile', 'Please pack the fragile things — glass, china, pictures'],
        ['full', 'Please pack everything'],
        ['materials', 'Just boxes and packing materials'],
        ['unsure', 'Not sure yet'],
      ),
    },
    pack_scope: {
      kind: 'multiSelect',
      label: 'What should we pack?',
      required: true,
      options: options(
        ['everything', 'Everything'],
        ['kitchen', 'The kitchen'],
        ['fragile', 'Glass, china and ornaments'],
        ['pictures', 'Pictures and mirrors'],
        ['books', 'Books and records'],
        ['wardrobes', 'Wardrobes — hanging clothes'],
        ['unpack', 'Unpacking at the new home'],
      ),
    },
    dismantle: {
      kind: 'yesNo',
      label: 'Any furniture to take apart and put back together?',
      help: 'Beds, wardrobes or tables that will not fit through a door in one piece.',
    },
    storage_need: {
      kind: 'select',
      label: 'Will you need storage?',
      help: 'Useful when one completion day does not line up with the next.',
      options: options(['no', 'No'], ['between', 'For a few days between homes'], ['weeks', 'For a few weeks'], ['months', 'For months'], ['unsure', 'Not sure yet']),
    },
    special_items: {
      kind: 'multiSelect',
      label: 'Anything that needs special handling?',
      help: 'Just the kind of thing — there is no need to list, photograph or value what you own.',
      options: options(
        ['piano', 'A piano'],
        ['fridge', 'A large or American-style fridge-freezer'],
        ['glass', 'Large mirrors, glass or pictures'],
        ['antiques', 'Antique or delicate furniture'],
        ['gym', 'Gym equipment'],
        ['garden', 'Garden furniture or pots'],
        ['bikes', 'Bikes'],
      ),
    },
    survey: {
      kind: 'select',
      label: 'How would you like us to see what is moving?',
      help: 'A remover quotes properly after a survey — seeing the home, the furniture and the access. It commits you to nothing.',
      options: options(['video', 'A video call — you walk us round on your phone'], ['visit', 'A visit in person'], ['phone', 'Talk it through on the phone'], ['unsure', 'Whatever you suggest']),
    },
    storage_amount: {
      kind: 'select',
      label: 'Roughly how much to store?',
      required: true,
      options: options(['boxes', 'A few boxes'], ['room', 'About a room’s worth'], ['small-home', 'A one- or two-bedroom home'], ['large-home', 'A larger home']),
    },
    storage_length: {
      kind: 'select',
      label: 'For how long?',
      required: true,
      options: options(['weeks', 'A few weeks'], ['months', 'A few months'], ['long', 'Six months or more'], ['unsure', 'Not sure yet']),
    },
    storage_access: {
      kind: 'select',
      label: 'Will you need anything out while it is stored?',
      options: options(['no', 'No — it can stay packed until it comes out'], ['sometimes', 'Now and then, with notice'], ['unsure', 'Not sure']),
    },
    storage_collect: {
      kind: 'select',
      label: 'Collection and delivery',
      options: options(['both', 'Collect it now, deliver it to a new home later'], ['collect', 'Collect it; we’ll arrange the rest'], ['unsure', 'Not sure yet']),
    },
    office_size: {
      kind: 'select',
      label: 'How big is the office or studio?',
      required: true,
      options: options(['small', 'Up to 5 desks'], ['medium', '6 to 15 desks'], ['large', '16 to 40 desks'], ['xl', 'More than 40 desks']),
    },
    office_timing: {
      kind: 'select',
      label: 'When can the move happen?',
      options: options(['weekday', 'During the working week'], ['evening', 'In the evenings'], ['weekend', 'At a weekend'], ['any', 'Whenever suits the move']),
    },
    it_kit: {
      kind: 'yesNo',
      label: 'Computers and screens to pack and carry?',
      help: 'We wrap, pack and carry them. Disconnecting and setting up again is for your own IT support.',
    },
    specialist_item: {
      kind: 'select',
      label: 'What needs moving?',
      required: true,
      options: options(
        ['piano-upright', 'An upright piano'],
        ['piano-grand', 'A grand or baby grand piano'],
        ['antique', 'Antique or delicate furniture'],
        ['glass', 'A large mirror, glass or a framed picture'],
        ['heavy', 'A large appliance or gym equipment'],
        ['other', 'Something else — tell us in the notes'],
      ),
    },
  },
  services: [
    {
      slug: 'home-removals',
      name: 'Home removals',
      summary: 'Whole homes, packed, carried and set down room by room — across town or across the country.',
      description:
        'A whole home moved in one go. It starts with a survey — a video call or a visit — so the van, the crew and the time are planned from what is really there, not guessed. On the day, furniture is wrapped in blankets before it leaves the room, boxes travel labelled by room, and everything is set down where you want it at the other end.\n\n- A survey before the quotation\n- Furniture wrapped and protected\n- Beds and wardrobes taken apart and rebuilt\n- Boxes placed in the right rooms\n- Packing and storage if you need them',
      priceNote: 'Quoted after a survey',
      questions: ['moving_to', 'home_size', 'access_from', 'access_to', 'move_window', 'move_date', 'date_fixed', 'packing', 'dismantle', 'storage_need', 'special_items', 'survey'],
    },
    {
      slug: 'small-moves',
      name: 'Flats and small moves',
      summary: 'Studios, student rooms and a few large pieces — a smaller van, the same care.',
      description:
        'Not every move is a house. A studio flat, a student room, a sofa from one flat to another: smaller loads get a smaller van and the same care with stairs, doorways and walls.\n\n- Studios and one-bedroom flats\n- Student rooms\n- Single large items: a sofa, a wardrobe, a bed\n- Stairs and flats without a lift',
      priceNote: 'Quoted from your answers',
      questions: ['moving_to', 'load_size', 'access_from', 'access_to', 'move_window', 'move_date', 'dismantle', 'special_items'],
    },
    {
      slug: 'packing-service',
      name: 'Packing and unpacking',
      summary: 'Fragile things, the kitchen or the whole home, packed in the days before the move.',
      description:
        'Packing is the longest part of most moves. We can do all of it or just the parts people dread: the kitchen, the glass and china, the pictures and mirrors. Boxes are packed with paper, sealed, and labelled with the room they are going to; wardrobes travel in hanging boxes.\n\n- Full or part packing\n- Fragile packing: glass, china, pictures\n- Wardrobe boxes for hanging clothes\n- Boxes, paper and tape supplied\n- Unpacking at the new home',
      priceNote: 'Quoted after a survey',
      questions: ['home_size', 'pack_scope', 'special_items', 'move_window', 'move_date', 'survey'],
    },
    {
      slug: 'storage',
      name: 'Storage',
      summary: 'A few boxes or a whole home, kept between one completion day and the next.',
      description:
        'For when one completion day does not meet the next, a renovation runs over, or a room needs clearing. Your things are collected, wrapped, kept and delivered when you are ready.\n\n- Short and longer stays\n- Collection and delivery\n- Furniture wrapped before storing\n- Access by arrangement',
      priceNote: 'Quoted for the amount and the time',
      questions: ['storage_amount', 'storage_length', 'storage_access', 'storage_collect', 'move_window'],
    },
    {
      slug: 'office-moves',
      name: 'Office and studio moves',
      summary: 'Desks, files and screens moved around your working week, with a plan agreed first.',
      description:
        'Small offices, studios and shops moved with as little lost work as possible: a walk-round first, a plan for what goes when, crates and labels for each desk, and a move in the evening or at a weekend if that suits you better.\n\n- A walk-round and a written plan\n- Desks taken apart and rebuilt\n- Screens and computers wrapped and carried\n- Crates and labels for each desk\n- Evening and weekend moves by arrangement',
      priceNote: 'Quoted after a walk-round',
      questions: ['office_size', 'moving_to', 'access_from', 'access_to', 'office_timing', 'it_kit', 'move_window', 'move_date', 'date_fixed', 'survey'],
    },
    {
      slug: 'specialist-items',
      name: 'Pianos and specialist items',
      summary: 'Pianos, antiques, large glass and heavy appliances — planned around the stairs and the doorways.',
      description:
        'The pieces that need more than two strong people: a piano, a long mirror, an old dresser that has stood in one place for years. Each is planned for the route out — stairs, turns, door widths — then wrapped, strapped and moved with the right equipment.\n\n- Upright and grand pianos\n- Antique and delicate furniture\n- Large mirrors, glass and framed pictures\n- American-style fridge-freezers and gym equipment',
      priceNote: 'Quoted for each piece',
      questions: ['specialist_item', 'moving_to', 'access_from', 'access_to', 'move_window', 'move_date'],
    },
  ],
});

export default niche;
