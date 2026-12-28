// The editor and server share labels and character limits.
export const heritageFields = [
  ['badge', 'Intro label', 90],
  ['heading', 'Page heading', 120],
  ['intro', 'Introduction', 700],
  ['missionLabel', 'Story label', 90],
  ['missionTitle', 'Story heading', 120],
  ['history', 'History', 2500],
  ['craft', 'Craftsmanship', 2500],
  ['highlights', 'Highlights (one per line)', 1200],
  ['forestryTitle', 'Sustainability heading', 120],
  ['forestry', 'Sustainability story', 1800],
  ['button', 'Collection button', 55],
  ['seoTitle', 'SEO title', 85],
  ['seoDescription', 'Meta description', 200],
] as const;
export type Heritage = Record<(typeof heritageFields)[number][0], string> & {
  gallery: { src: string; alt: string }[];
  updatedAt?: string;
};
// Preserve the original page until an administrator publishes changes.
export const defaultHeritage: Heritage = {
  badge: 'HERITAGE BOTANICALS • PURE MYSORE CHANDAN',
  heading: 'Rooted in Vedic Sacred Forests. Crafted for Royalty.',
  intro:
    'Green Gold Organics was founded to resurrect the uncompromised purity of genuine Indian Sandalwood (Santalum album) — free from artificial perfumes, synthetic sawdust fillers, and premature harvesting.',
  missionLabel: 'OUR MISSION & INTEGRITY',
  missionTitle: 'The Legend of Mysore Sandalwood (Chandan)',
  history:
    'In Ayurvedic pharmacology, Sandalwood (Chandana) is classified as Sheeta Virya (deeply cooling) and Varnya (complexion-illuminating). Yet in modern markets, over 90% of commercial "sandalwood powders" and "incense" are adulterated with bleached sawdust, chemical musks, or synthetic fixatives.',
  craft:
    'At Green Gold Organics, we operate with unbending reverence for authenticity. Every stick, log, and pouch originates from sustainably managed mature Sandalwood heartwood aged over 25 years. We employ low-temperature granite pulverizers that prevent frictional heat degradation, locking in the natural alpha and beta santalol essential oils.',
  forestryTitle: 'Ethical Forestry & Ecological Regeneration',
  forestry:
    'Sandalwood is a protected national treasure in India. For every mature tree harvested by our certified forest partners in Karnataka, five new saplings are planted and nurtured under forest-department supervision. By purchasing Green Gold Organics, you actively participate in the conservation of this sacred heritage tree.',
  button: 'Explore The Pure Collection',
  highlights:
    '100% Certified Santalum Album (Mysore Botanical Strain)\nEco-Friendly Resealable Kraft Pouches with Aroma Lock\nHandmade Rigid Sliding Drawer Packaging with Hot Gold Foil\nZero Animal Cruelty, Chemical Binders, or Artificial Colors',
  gallery: [
    { src: '/images/products/chandan-pouch.jpg', alt: 'Green Gold Organics Chandan Pouch' },
    { src: '/images/products/chandan-sticks.jpg', alt: 'Royal Mysore Sandalwood Sticks' },
    { src: '/images/products/chandan-box.jpg', alt: 'Luxury Sandalwood Drawer Box' },
  ],
  seoTitle: 'Our Heritage & Mysore Sandalwood',
  seoDescription:
    'Explore the story of Green Gold Organics, from the origins of Mysore sandalwood to our approach to sourcing, milling and packaging chandan.',
};
