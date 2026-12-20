import type { CurrencyCode, Garment, MeasurementKey, OptionGroup } from '../types';

export const CURRENCIES: { code: CurrencyCode; symbol: string; ngnPerUnit: number; label: string }[] = [
  { code: 'NGN', symbol: '₦', ngnPerUnit: 1, label: 'Nigerian Naira' },
  { code: 'USD', symbol: '$', ngnPerUnit: 1550, label: 'US Dollar' },
  { code: 'GBP', symbol: '£', ngnPerUnit: 1950, label: 'British Pound' },
  { code: 'EUR', symbol: '€', ngnPerUnit: 1680, label: 'Euro' },
];

export const GARMENTS: Garment[] = [
  {
    id: 'executive-2-piece',
    name: 'The Executive 2-Piece Suit',
    category: 'Suits',
    description: 'A sharp two-piece silhouette, cut precisely to your measurements.',
    basePrice: 850000,
    pieces: ['Jacket', 'Trousers'],
  },
  {
    id: 'boardroom-3-piece',
    name: 'The Boardroom 3-Piece Suit',
    category: 'Suits',
    description: 'Three-piece tailoring with a waistcoat for the boardroom and beyond.',
    basePrice: 1150000,
    pieces: ['Jacket', 'Waistcoat', 'Trousers'],
  },
  {
    id: 'midnight-tuxedo',
    name: 'The Midnight Tuxedo',
    category: 'Tuxedo',
    description: 'Black-tie dressing with a classic shawl lapel and satin finish.',
    basePrice: 1450000,
    pieces: ['Dinner jacket', 'Trousers'],
  },
  {
    id: 'royal-agbada',
    name: 'The Royal Agbada',
    category: 'Traditional',
    description: 'A flowing three-piece Agbada ensemble, embroidered to order.',
    basePrice: 980000,
    pieces: ['Agbada', 'Roule', 'Sokoto'],
  },
  {
    id: 'senator-ensemble',
    name: 'The Senator Ensemble',
    category: 'Traditional',
    description: 'Impeccable senator wear with subtle trim and a perfect fit.',
    basePrice: 1200000,
    pieces: ['Senator tunic', 'Trousers', 'Cap'],
  },
  {
    id: 'grooms-classic',
    name: "The Groom's Classic Suit",
    category: 'Suits',
    description: 'Wedding-day tailoring with monogram detailing and a fitting session.',
    basePrice: 1050000,
    pieces: ['Jacket', 'Trousers', 'Waistcoat'],
  },
];

export const OPTION_GROUPS: OptionGroup[] = [
  {
    key: 'fabric',
    label: 'Fabric',
    options: [
      { id: 'wool-120', name: 'Italian Wool 120s', priceDelta: 0 },
      { id: 'wool-150', name: 'Italian Wool 150s', priceDelta: 150000 },
      { id: 'linen-blend', name: 'Linen Blend', swatch: '#D8CBB0', priceDelta: 80000 },
      { id: 'cashmere', name: 'Cashmere Blend', swatch: '#B9A88F', priceDelta: 250000 },
    ],
  },
  {
    key: 'colour',
    label: 'Colour',
    options: [
      { id: 'charcoal', name: 'Charcoal', swatch: '#3A3A3A', priceDelta: 0 },
      { id: 'midnight-navy', name: 'Midnight Navy', swatch: '#1F2A44', priceDelta: 0 },
      { id: 'camel', name: 'Camel', swatch: '#B08D57', priceDelta: 50000 },
      { id: 'ivory', name: 'Ivory', swatch: '#F1EAD9', priceDelta: 50000 },
      { id: 'oxblood', name: 'Oxblood', swatch: '#5C2230', priceDelta: 70000 },
    ],
  },
  {
    key: 'lapel',
    label: 'Lapel',
    options: [
      { id: 'notch', name: 'Notch', priceDelta: 0 },
      { id: 'peak', name: 'Peak', priceDelta: 50000 },
      { id: 'shawl', name: 'Shawl', priceDelta: 70000 },
    ],
  },
  {
    key: 'pockets',
    label: 'Pockets',
    options: [
      { id: 'welt', name: 'Welt', priceDelta: 0 },
      { id: 'flap', name: 'Flap', priceDelta: 0 },
      { id: 'jetted', name: 'Jetted', priceDelta: 30000 },
    ],
  },
  {
    key: 'vents',
    label: 'Vents',
    options: [
      { id: 'single', name: 'Single', priceDelta: 0 },
      { id: 'double', name: 'Double', priceDelta: 20000 },
      { id: 'none', name: 'None', priceDelta: 0 },
    ],
  },
  {
    key: 'buttons',
    label: 'Buttons',
    options: [
      { id: 'horn', name: 'Horn', priceDelta: 0 },
      { id: 'mother-of-pearl', name: 'Mother of Pearl', priceDelta: 25000 },
      { id: 'gold-tone', name: 'Gold Tone', priceDelta: 40000 },
    ],
  },
  {
    key: 'lining',
    label: 'Lining',
    options: [
      { id: 'cotton-twill', name: 'Cotton Twill', priceDelta: 0 },
      { id: 'bemberg', name: 'Bemberg Silk', priceDelta: 90000 },
      { id: 'tartan', name: 'Tartan Accent', priceDelta: 120000 },
    ],
  },
];

export const MEASUREMENT_FIELDS: {
  key: MeasurementKey;
  label: string;
  guide: string;
  minCm: number;
  maxCm: number;
}[] = [
  { key: 'chest', label: 'Chest', guide: 'Around the fullest part of your chest, tape level under the arms.', minCm: 80, maxCm: 160 },
  { key: 'waist', label: 'Waist', guide: 'Around your natural waistline, snug but comfortable.', minCm: 70, maxCm: 150 },
  { key: 'shoulders', label: 'Shoulders', guide: 'Seat to seat across the shoulder blades.', minCm: 38, maxCm: 60 },
  { key: 'sleeve', label: 'Sleeve length', guide: 'From shoulder point to wrist along the outside of the arm.', minCm: 50, maxCm: 70 },
  { key: 'neck', label: 'Neck', guide: 'Around the base of your neck where a collar sits.', minCm: 34, maxCm: 50 },
  { key: 'trouserLength', label: 'Trouser length', guide: 'From waistband to desired hem, wearing your usual shoes.', minCm: 90, maxCm: 115 },
  { key: 'inseam', label: 'Inseam', guide: 'From crotch seam to hem along the inside of the leg.', minCm: 70, maxCm: 90 },
];

export const FIT_PREFERENCES: { id: 'Slim' | 'Classic' | 'Relaxed'; description: string }[] = [
  { id: 'Slim', description: 'A close, modern cut through the body.' },
  { id: 'Classic', description: 'Our signature tailored fit.' },
  { id: 'Relaxed', description: 'Extra ease through chest and seat.' },
];

export const DELIVERY_COUNTRIES = [
  'Nigeria',
  'Ghana',
  'United Kingdom',
  'United States',
  'Canada',
  'Germany',
  'Other',
];

export const ORDER_STAGES: { name: string; blurb: string }[] = [
  { name: 'Order Confirmed', blurb: "We've received your order and paired it with a tailor." },
  { name: 'Design Studio', blurb: 'Your patterns and fabric are being prepared.' },
  { name: 'In the Atelier', blurb: 'Your garment is being handcrafted.' },
  { name: 'Fitting & Refinement', blurb: 'Review the fit and request any adjustments.' },
  { name: 'Dispatched & Delivered', blurb: 'Your garment is on its way to you.' },
];
