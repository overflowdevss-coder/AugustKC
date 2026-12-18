// Every business fact the site shows lives here.
// PLACEHOLDER values are marked and must be replaced with August KC's real details before launch.

export const BUSINESS = {
  name: 'August KC',
  // Domain not confirmed yet: the reserved .example domain makes that obvious. Also set in astro.config.mjs.
  url: 'https://augustkc.example',
  area: 'Toronto & the GTA',
  phoneDisplay: '(416) 555-0123', // PLACEHOLDER (555 number from the mockup)
  phoneTel: '+14165550123', // PLACEHOLDER
  email: 'hello@augustkc.example', // PLACEHOLDER
  contactIsPlaceholder: true,
}

// Our mission section. Real projects replace these: add `neighbourhood` and `timeline`, drop `concept`.
// Images: public/img/work/<image>-800.avif|webp and -1400.avif|webp.
export const WORK = [
  {
    image: 'work-kitchen',
    title: 'Open-plan white oak kitchen',
    category: 'Custom kitchen',
    materials: 'Rift-cut white oak cabinetry, honed limestone-look counters, linen pendants',
    neighbourhood: null,
    timeline: null,
    concept: true,
    alt: 'Open-plan kitchen with white oak cabinets to the ceiling, a pale stone island and wooden stools',
  },
  {
    image: 'work-countertop',
    title: 'Mitred marble waterfall',
    category: 'Countertops',
    materials: 'Calacatta marble, mitred waterfall edge with matched veining, undermount sink',
    neighbourhood: null,
    timeline: null,
    concept: true,
    alt: 'Close-up of a white marble countertop with a mitred waterfall edge and a brass faucet',
  },
  {
    image: 'work-closet',
    title: 'Smoked oak walk-in',
    category: 'Custom closet',
    materials: 'Smoked oak panels, glass-front uppers, integrated LED shelving, leather-lined island',
    neighbourhood: null,
    timeline: null,
    concept: true,
    alt: 'Walk-in closet with smoked oak cabinetry, lit shelves and a central island',
  },
]

// Service detail. Describes common practice for premium custom work: confirm each point with August KC before launch.
export const SERVICES = [
  {
    id: 'kitchens',
    title: 'Custom kitchens',
    intro:
      'A kitchen is furniture you use a hundred times a day. We design it around how you cook, store and gather, then build every cabinet to your room rather than to a catalogue size.',
    points: [
      ['Material selection', 'Door styles from slab to shaker to inset, in white oak, walnut or paint-grade maple. You choose species, grain and sheen from physical samples, seen in your own light.'],
      ['Cabinet construction', 'Boxes are built square and rigid so doors stay aligned for years. We explain the difference between furniture-grade plywood and high-density panel so the choice is yours, not a hidden cost.'],
      ['Joinery', 'Drawer boxes with dovetailed corners, glued and pinned carcass joints, and scribed panels where cabinets meet uneven walls.'],
      ['Hardware', 'Concealed soft-close hinges and full-extension undermount slides rated for real loads: pots, pans and pantry stock.'],
      ['Finishing', 'Sprayed and cured off-site for an even, durable surface, with hand-rubbed oil available on natural woods.'],
      ['Installation and aftercare', 'Installed level and plumb, with fillers and trim fitted on site. After a few weeks of use, doors and drawers are fine-tuned as the house settles.'],
    ],
  },
  {
    id: 'countertops',
    title: 'Countertops',
    intro:
      'Stone is the surface people touch first. Getting it right is half material choice and half precision: the template, the seam and the edge.',
    points: [
      ['Material selection', 'Quartz for low maintenance, quartzite for natural stone that resists etching, marble for character, porcelain for thin and heat-tolerant. We talk through how each one ages.'],
      ['Templating', 'Counters are templated after the cabinets are installed, so every measurement comes from the real boxes and walls, not the drawings.'],
      ['Edge profiles', 'Eased, bevelled, mitred or waterfall. A mitred edge folds the slab around the corner so the veining continues unbroken.'],
      ['Fabrication', 'Slabs are laid out with you so seams fall where they are least visible and veining is matched across joints, sink cut-outs and backsplash.'],
      ['Installation', 'Set level on the cabinets, seams bonded and colour-matched, sinks mounted and sealed.'],
      ['Aftercare', 'Natural stone is sealed at installation. You get plain guidance on cleaning and on when to reseal.'],
    ],
  },
  {
    id: 'closets',
    title: 'Custom closets',
    intro:
      'A closet works when every section is sized to what goes in it. We start with an inventory of your hanging, folding and shoes, then draw the space around it.',
    points: [
      ['Planning', 'Rod heights for long and short hanging, shelf spacing for folded stacks, and drawers sized to what you actually keep.'],
      ['Construction', 'Rigid panels with adjustable shelving, so the layout can change as your wardrobe does.'],
      ['Hardware and lighting', 'Soft-close drawers, pull-out valet rods and accessory trays, with integrated LED lighting that switches on with the door.'],
      ['Finishes', 'Wood veneers, painted finishes and glass fronts, chosen to sit naturally with the rest of your home.'],
      ['Installation and aftercare', 'Fitted wall to wall and scribed to the ceiling, with shelves rebalanced on a follow-up visit once you have moved in.'],
    ],
  },
]

export const NAV = [
  { href: '/#work', label: 'Our work', id: 'work' },
  { href: '/#mission', label: 'Our mission', id: 'mission' },
  { href: '/#services', label: 'Services', id: 'services' },
  { href: '/#contact', label: 'Contact', id: 'contact' },
]
