export interface OccasionCategory {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: {
    src: string;
    alt: string;
    label: string;
  };
}

export interface StoreHour {
  day: string;
  hours: string;
}

export const BOUTIQUE = {
  name: 'EnchanDress',
  tagline: 'Elegant Apparel',
  category: 'Apparel & Clothing · Formalwear Boutique',
  inventoryNote: '500+ New Dresses in Stock',
  address: {
    street: '50 Brookwood Ave',
    city: 'Carlisle',
    state: 'PA',
    zip: '17015',
    full: '50 Brookwood Ave, Carlisle, PA 17015',
  },
  phone: '(223) 533-6140',
  phoneHref: 'tel:+12235336140',
  email: 'enchandress626@gmail.com',
  emailHref: 'mailto:enchandress626@gmail.com',
  facebookUrl: 'https://www.facebook.com/EnchanDress626/',
  hours: [
    { day: 'Monday', hours: 'Closed' },
    { day: 'Tuesday', hours: '1:00 PM – 6:30 PM' },
    { day: 'Wednesday', hours: '1:00 PM – 6:30 PM' },
    { day: 'Thursday', hours: '1:00 PM – 6:30 PM' },
    { day: 'Friday', hours: '1:00 PM – 7:30 PM' },
    { day: 'Saturday', hours: '10:00 AM – 5:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ] as StoreHour[],
} as const;

export const BOUTIQUE_PHOTOS = {
  logo: {
    src: '/images/enchandress-logo.png',
    alt: 'EnchanDress — Elegant Apparel botanical plum and forest-green logo',
  },
  mauve: {
    src: '/images/gown-mauve.jpg',
    alt: 'Mauve off-shoulder floral-appliqué corset gown with front slit displayed at EnchanDress',
    label: 'Floral Corset Slit Gown',
  },
  black: {
    src: '/images/gown-black.jpg',
    alt: 'Black strapless velvet and sheer-corset evening gown displayed in the purple floral boutique',
    label: 'Velvet Sheer-Corset Gown',
  },
  red: {
    src: '/images/gown-red.jpg',
    alt: 'Crimson red beaded-corset slit gown displayed on mannequin at EnchanDress',
    label: 'Beaded Crimson Gown',
  },
  emerald: {
    src: '/images/gown-emerald.jpg',
    alt: 'Emerald green satin gown with crystal-beaded open back and sweep train',
    label: 'Emerald Beaded-Back Gown',
  },
} as const;

export const OCCASIONS: OccasionCategory[] = [
  {
    id: 'prom',
    slug: 'Prom',
    name: 'Prom',
    tagline: 'Statement silhouettes, corset bodices & dramatic slits',
    description:
      'Stand-out prom gowns in satin, velvet, and floral-appliqué finishes—ready to try on across a wide range of colors and styles.',
    highlights: [
      'Corset, off-shoulder, and beaded-back styles',
      'Rich jewel tones, pastels, and classic black',
      'All-new dresses ready to browse in-store',
    ],
    image: BOUTIQUE_PHOTOS.mauve,
  },
  {
    id: 'homecoming',
    slug: 'Homecoming',
    name: 'Homecoming',
    tagline: 'Fresh seasonal looks built for dancing',
    description:
      'Fun, flattering homecoming dresses with vibrant colors, sparkly accents, and comfortable fits for high school and college celebrations.',
    highlights: [
      'Bright seasonal shades and shimmer textures',
      'Easy in-store try-ons during Tue–Sat hours',
      'Curated selection from 500+ in-stock dresses',
    ],
    image: BOUTIQUE_PHOTOS.red,
  },
  {
    id: 'bridesmaids',
    slug: 'Bridesmaids',
    name: 'Bridesmaids',
    tagline: 'Coordinated elegance for bridal parties',
    description:
      'Graceful, photo-ready gowns suited for cohesive wedding palettes—from soft mauve and sage tones to deep emerald and classic evening shades.',
    highlights: [
      'Flattering necklines across diverse body types',
      'Satin, chiffon, and structured formal fabrics',
      'Coordinated group visits welcome by inquiry',
    ],
    image: BOUTIQUE_PHOTOS.emerald,
  },
  {
    id: 'gala',
    slug: 'Gala',
    name: 'Gala',
    tagline: 'Black-tie poise with refined detail',
    description:
      'Floor-length evening gowns designed for charity galas, formal dinners, and red-carpet community events.',
    highlights: [
      'Beaded bodices and sweep-train silhouettes',
      'Sophisticated velvet and satin draping',
      'Personal in-store styling assistance',
    ],
    image: BOUTIQUE_PHOTOS.black,
  },
  {
    id: 'banquet',
    slug: 'Banquet',
    name: 'Banquet',
    tagline: 'Polished formalwear for awards & milestone evenings',
    description:
      'Classic, dignified silhouettes tailored for school banquets, civic ceremonies, and formal recognition dinners.',
    highlights: [
      'Timeless cuts with subtle sparkle or clean lines',
      'Comfortable movement for seated dinners',
      'New arrivals refreshed throughout the year',
    ],
    image: BOUTIQUE_PHOTOS.emerald,
  },
  {
    id: 'party',
    slug: 'Party & Special Events',
    name: 'Party & Special Events',
    tagline: 'Holiday parties, formals & milestone celebrations',
    description:
      'Versatile special-occasion dresses for winter formals, birthday milestones, holiday gatherings, and celebratory nights out.',
    highlights: [
      'Ready-to-wear new inventory without long wait times',
      'Holiday and seasonal favorites in stock',
      'Convenient Carlisle location off Brookwood Ave',
    ],
    image: BOUTIQUE_PHOTOS.red,
  },
];
