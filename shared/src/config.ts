export const artworkCategories = ['nature', 'people', 'still-life', 'street'] as const;

export const sectionPaths = {
  home: '/',
  about: '/about',
  blog: '/blog',
  portfolio: '/portfolio',
  frames: '/frames',
  contact: '/contact',
} as const;

export type SiteSection = keyof typeof sectionPaths;

export function sectionForPath(pathname: string): SiteSection | undefined {
  const path = pathname.replace(/\/+$/, '') || '/';
  return (Object.keys(sectionPaths) as SiteSection[]).find(
    (section) => sectionPaths[section] === path,
  );
}

export const siteConfig = {
  name: 'Kyaw Zan Maung',
  workshop: 'Aar | Art Workshop',
  domain: 'kyawzanmaung.com',
  tagline: 'Everything is line, shape, form, dark, light and colour.',
  introduction:
    'Art has many, many possibilities. Avoiding being tagged oneself because a label limits freedom. Understanding nature, interpreting it and then listening to the change of heart. Evading argument against a limit, a new path will be found.',
  navigation: [
    { label: 'Home', href: sectionPaths.home },
    { label: 'About', href: sectionPaths.about },
    { label: 'Blog', href: sectionPaths.blog },
    { label: 'Portfolio', href: sectionPaths.portfolio },
    { label: 'Contact', href: sectionPaths.contact },
  ],
  categories: ['all', ...artworkCategories] as const,
  categoryLabels: {
    all: 'All',
    nature: 'Nature',
    people: 'People',
    'still-life': 'Still life',
    street: 'Street',
  },
  collections: {
    frames: ['frame-eagle', 'frame-woman', 'charcoal', 'frame-hat', 'frame-man'],
    recentWorks: [
      'recent-sunlit',
      'recent-hero',
      'recent-studio',
      'recent-profile',
      'recent-light',
      'recent-painted',
    ],
  },
  apiPrefix: '/api/v1',
} as const;

export type Category = Exclude<(typeof siteConfig.categories)[number], 'all'>;
export type CategoryFilterValue = Category | 'all';
