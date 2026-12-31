export type FinishId = 'arctic' | 'midnight';

export type Product = {
  id: FinishId;
  name: string;
  finish: string;
  price: number;
  mrp: number;
  image: string;
  swatch: string;
  swatchRing: string;
  tagline: string;
  glow: string;
};

export const products: Product[] = [
  {
    id: 'arctic',
    name: 'CRYSTAL One',
    finish: 'Arctic White',
    price: 44900,
    mrp: 49900,
    image: '/images/hero-dispense.jpg',
    swatch: '#f4f8fa',
    swatchRing: '#8fd8ee',
    tagline: 'A calm, light countertop form with a soft halo that tells you it is ready.',
    glow: 'rgba(97, 228, 255, 0.55)',
  },
  {
    id: 'midnight',
    name: 'CRYSTAL One',
    finish: 'Midnight Edition',
    price: 46900,
    mrp: 51900,
    image: '/images/hero-dark.jpg',
    swatch: '#111a24',
    swatchRing: '#3b5163',
    tagline: 'A deep graphite finish that lets the light move through every purification layer.',
    glow: 'rgba(57, 180, 255, 0.5)',
  },
];

export const productById = (id: string): Product | undefined =>
  products.find((product) => product.id === id);

export const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

/** Shared product facts. No efficiency figures or certifications are claimed. */
export const productFacts = [
  { label: 'Purification', value: 'Multi-stage process' },
  { label: 'Control', value: 'Touch halo indicator' },
  { label: 'Dispensing', value: 'Integrated outlet arm' },
  { label: 'Form', value: 'Countertop purifier' },
  { label: 'Finish', value: 'Arctic White or Midnight' },
  { label: 'Warranty', value: '2-year warranty' },
];
