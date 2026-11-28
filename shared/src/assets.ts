// Original user-supplied images. Paths and intrinsic sizes are managed here only.
export interface ImageSource {
  src: string;
  width: number;
  height: number;
}
export interface ImageAsset extends ImageSource {
  thumbnail?: ImageSource;
  frameThumbnail?: ImageSource;
  blogPosition?: string;
}

export const imageAssets = {
  logo: {
    src: '/images/brand/logo-white.png',
    width: 2220,
    height: 2220,
  },
  favicon: {
    src: '/images/brand/site-icon.png',
    width: 2220,
    height: 2220,
  },
  hero: {
    src: '/images/brand/artist-portrait.jpg',
    width: 715,
    height: 530,
  },
  about: {
    src: '/images/brand/about-portrait.png',
    width: 584,
    height: 396,
  },
  galleryBackground: {
    src: '/images/brand/gallery-pattern.jpg',
    width: 1080,
    height: 694,
  },
  flame: {
    src: '/images/artworks/fire.jpg',
    width: 720,
    height: 1000,
    thumbnail: {
      src: '/images/thumbnails/fire.png',
      width: 276,
      height: 224,
    },
  },
  musician: {
    src: '/images/artworks/performer.jpg',
    width: 608,
    height: 665,
    thumbnail: {
      src: '/images/thumbnails/performer.png',
      width: 276,
      height: 480,
    },
  },
  drawing: {
    src: '/images/artworks/portrait-in-line.jpg',
    width: 1536,
    height: 2048,
    blogPosition: '50% 0%',
    thumbnail: {
      src: '/images/thumbnails/portrait-in-line.png',
      width: 276,
      height: 224,
    },
  },
  reaching: {
    src: '/images/artworks/moment-of-wonder.jpg',
    width: 531,
    height: 844,
    blogPosition: '50% 70%',
    thumbnail: {
      src: '/images/thumbnails/moment-of-wonder.png',
      width: 276,
      height: 480,
    },
  },
  charcoal: {
    src: '/images/artworks/charcoal-portrait.jpg',
    width: 1536,
    height: 2048,
    frameThumbnail: {
      src: '/images/thumbnails/frame-charcoal.png',
      width: 173,
      height: 183,
    },
    thumbnail: {
      src: '/images/thumbnails/charcoal-portrait.png',
      width: 276,
      height: 224,
    },
  },
  colour: {
    src: '/images/artworks/colour-and-form.jpg',
    width: 688,
    height: 959,
    thumbnail: {
      src: '/images/thumbnails/colour-and-form.png',
      width: 276,
      height: 224,
    },
  },
  acrylic: {
    src: '/images/artworks/acrylic-study.jpg',
    width: 2048,
    height: 1457,
  },
  zebras: {
    src: '/images/artworks/natural-rhythms.jpg',
    width: 735,
    height: 508,
  },
  landscape: {
    src: '/images/artworks/quiet-journey.jpg',
    width: 2048,
    height: 1536,
    blogPosition: '50% 70%',
  },
  'frame-eagle': {
    src: '/images/artworks/eagle-study.jpg',
    width: 1785,
    height: 2048,
    thumbnail: {
      src: '/images/thumbnails/eagle-study.png',
      width: 173,
      height: 120,
    },
  },
  'frame-woman': {
    src: '/images/artworks/portrait-in-turquoise.jpg',
    width: 720,
    height: 903,
    thumbnail: {
      src: '/images/thumbnails/portrait-in-turquoise.png',
      width: 170,
      height: 239,
    },
  },
  'frame-hat': {
    src: '/images/artworks/portrait-in-a-hat.jpg',
    width: 720,
    height: 1280,
    thumbnail: {
      src: '/images/thumbnails/portrait-in-a-hat.png',
      width: 170,
      height: 208,
    },
  },
  'frame-man': {
    src: '/images/artworks/illustrated-portrait.jpg',
    width: 536,
    height: 486,
    thumbnail: {
      src: '/images/thumbnails/illustrated-portrait.png',
      width: 173,
      height: 183,
    },
  },
  'recent-sunlit': {
    src: '/images/artworks/sunlit-self-portrait.jpg',
    width: 241,
    height: 241,
    thumbnail: {
      src: '/images/thumbnails/sunlit-self-portrait.png',
      width: 87,
      height: 80,
    },
  },
  'recent-studio': {
    src: '/images/artworks/in-the-studio.jpg',
    width: 871,
    height: 871,
    thumbnail: {
      src: '/images/thumbnails/in-the-studio.png',
      width: 87,
      height: 80,
    },
  },
  'recent-profile': {
    src: '/images/artworks/portrait-in-profile.jpg',
    width: 850,
    height: 850,
    thumbnail: {
      src: '/images/thumbnails/portrait-in-profile.png',
      width: 87,
      height: 80,
    },
  },
  'recent-light': {
    src: '/images/artworks/portrait-in-soft-light.jpg',
    width: 720,
    height: 1021,
    thumbnail: {
      src: '/images/thumbnails/portrait-in-soft-light.png',
      width: 88,
      height: 80,
    },
  },
  'recent-painted': {
    src: '/images/artworks/painted-portrait.jpg',
    width: 850,
    height: 850,
    thumbnail: {
      src: '/images/thumbnails/painted-portrait.png',
      width: 87,
      height: 80,
    },
  },
  'recent-hero': {
    src: '/images/brand/artist-portrait.jpg',
    width: 715,
    height: 530,
    thumbnail: {
      src: '/images/thumbnails/artist-portrait.png',
      width: 88,
      height: 80,
    },
  },
} as const satisfies Record<string, ImageAsset>;

export type ImageAssetKey = keyof typeof imageAssets;
const aliases: Record<string, ImageAssetKey> = { illustration: 'reaching', portrait: 'drawing' };

export function getImageAsset(reference: string | undefined): ImageAsset | undefined {
  if (!reference) return undefined;
  const key = aliases[reference] ?? reference;
  return Object.prototype.hasOwnProperty.call(imageAssets, key)
    ? imageAssets[key as ImageAssetKey]
    : undefined;
}
