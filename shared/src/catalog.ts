import type { Artwork, BlogPost } from './contracts.js';

const id = (value: number) => `10000000-0000-4000-8000-${String(value).padStart(12, '0')}`;

// Descriptive sample captions; not verified titles or artist biography.
export const sampleArtworks: Artwork[] = [
  {
    id: id(1),
    title: 'A study in fire',
    category: 'nature',
    medium: 'Painting',
    description: 'Light and movement, captured in warm colour.',
    imageUrl: '',
    reference: 'flame',
    featured: true,
    sortOrder: 0,
  },
  {
    id: id(2),
    title: 'The quiet performer',
    category: 'people',
    medium: 'Portrait painting',
    description: 'An intimate study of a figure emerging from darkness.',
    imageUrl: '',
    reference: 'musician',
    featured: true,
    sortOrder: 1,
  },
  {
    id: id(3),
    title: 'Lines of a portrait',
    category: 'people',
    medium: 'Ink drawing',
    description: 'Character expressed through the simplicity of a line.',
    imageUrl: '',
    reference: 'drawing',
    featured: true,
    sortOrder: 2,
  },
  {
    id: id(4),
    title: 'A moment of wonder',
    category: 'street',
    medium: 'Illustration',
    description: 'A small story told through gesture and imagination.',
    imageUrl: '',
    reference: 'reaching',
    featured: true,
    sortOrder: 3,
  },
  {
    id: id(5),
    title: 'In charcoal',
    category: 'people',
    medium: 'Charcoal',
    description: 'A study of texture, shadow, and expression.',
    imageUrl: '',
    reference: 'charcoal',
    featured: true,
    sortOrder: 4,
  },
  {
    id: id(6),
    title: 'Colour and form',
    category: 'still-life',
    medium: 'Mixed media',
    description: 'An exploration of shape through bold blocks of colour.',
    imageUrl: '',
    reference: 'colour',
    featured: true,
    sortOrder: 5,
  },
  {
    id: id(7),
    title: 'Acrylic study',
    category: 'people',
    medium: 'Acrylic',
    description: 'Layers of light reveal the character of a portrait.',
    imageUrl: '',
    reference: 'acrylic',
    featured: false,
    sortOrder: 6,
  },
  {
    id: id(8),
    title: 'Natural rhythms',
    category: 'nature',
    medium: 'Encaustic',
    description: 'Pattern and movement meet in a study of the natural world.',
    imageUrl: '',
    reference: 'zebras',
    featured: false,
    sortOrder: 7,
  },
  {
    id: id(9),
    title: 'A quiet journey',
    category: 'street',
    medium: 'Oil painting',
    description: 'A solitary figure and an open landscape.',
    imageUrl: '',
    reference: 'landscape',
    featured: false,
    sortOrder: 8,
  },
  {
    id: id(10),
    title: 'An illustrated story',
    category: 'street',
    medium: 'Illustration',
    description: 'Drawing opens a window into another world.',
    imageUrl: '',
    reference: 'illustration',
    featured: false,
    sortOrder: 9,
  },
  {
    id: id(11),
    title: 'Portrait in line',
    category: 'people',
    medium: 'Drawing',
    description: 'An expressive portrait built from light and dark.',
    imageUrl: '',
    reference: 'portrait',
    featured: false,
    sortOrder: 10,
  },
  ...[
    {
      reference: 'frame-eagle',
      title: 'Eagle study',
      medium: 'Ink drawing',
      category: 'nature' as const,
    },
    { reference: 'frame-woman', title: 'Portrait in turquoise', medium: 'Portrait painting' },
    { reference: 'frame-hat', title: 'Portrait in a hat', medium: 'Portrait painting' },
    { reference: 'frame-man', title: 'An illustrated portrait', medium: 'Illustration' },
    { reference: 'recent-sunlit', title: 'A sunlit self-portrait', medium: 'Portrait painting' },
    { reference: 'recent-hero', title: 'The artist', medium: 'Photography' },
    { reference: 'recent-studio', title: 'In the studio', medium: 'Photography' },
    { reference: 'recent-profile', title: 'Portrait in profile', medium: 'Portrait painting' },
    { reference: 'recent-light', title: 'Portrait in soft light', medium: 'Photography' },
    { reference: 'recent-painted', title: 'A painted portrait', medium: 'Portrait painting' },
  ].map((artwork, index): Artwork => ({
    id: id(index + 12),
    category: 'people',
    description: 'A work from the supplied Aar Art Workshop collection.',
    imageUrl: '',
    featured: false,
    sortOrder: index + 11,
    ...artwork,
  })),
];

/** Keep designer-selected works in order, with a useful fallback for custom catalogs/filters. */
export function selectCollection(artworks: Artwork[], references: readonly string[]): Artwork[] {
  const selected = references
    .map((reference) => artworks.find((artwork) => artwork.reference === reference))
    .filter((artwork): artwork is Artwork => Boolean(artwork));
  return selected.length ? selected : artworks.slice(0, references.length);
}

export const samplePosts: BlogPost[] = [
  {
    id: id(101),
    title: 'Acrylic',
    excerpt:
      'A conversation between colour and canvas. Explore the marks, layers, and small discoveries that bring a portrait to life.',
    artworkIds: [id(7), id(6)],
    sortOrder: 0,
  },
  {
    id: id(102),
    title: 'Encaustic',
    excerpt:
      'Texture, rhythm, and the natural world. A closer look at the possibilities of a different surface.',
    artworkIds: [id(8), id(1)],
    sortOrder: 1,
  },
  {
    id: id(103),
    title: 'Oil painting',
    excerpt:
      'Finding stillness in a changing landscape. Light guides the eye; colour carries the feeling.',
    artworkIds: [id(9), id(2)],
    sortOrder: 2,
  },
  {
    id: id(104),
    title: 'Illustration',
    excerpt:
      'Every line has a story. A collection of observations, imagined moments, and everyday inspiration.',
    artworkIds: [id(10), id(4)],
    sortOrder: 3,
  },
  {
    id: id(105),
    title: 'Drawing',
    excerpt:
      'Back to the essentials: a line, a shadow, an expression. Discover the portrait studies.',
    artworkIds: [id(11), id(3), id(5)],
    sortOrder: 4,
  },
];
