import type { Rich } from './types';

export const NAME = 'emilie efendy';

export const EMAIL = 'eefendy@college.harvard.edu';

export const SOCIALS = {
  github: 'https://github.com/emefendy',
  linkedin: 'https://www.linkedin.com/in/emilie-efendy-587153243/',
} as const;

export const REPO = 'https://github.com/emefendy/emilieefendy-site';

/** The header nav, in order. */
export const NAV: readonly { label: string; to: string }[] = [
  { label: 'home', to: '/' },
  { label: 'experience', to: '/experience' },
  { label: 'projects', to: '/projects' },
  { label: 'awards', to: '/awards' },
];

/** The paragraphs in the box on the home page. */
export const BIO: readonly Rich[] = [
  [
    'Hi! I’m Emilie. I study computer science and physics at ',
    { text: 'Harvard', to: '/education/harvard' },
    ', with a concurrent master’s in CS. I love building things that real people use, mostly with local and global ',
    { text: 'nonprofits', to: '/projects' },
    '.',
  ],
  [
    'I also love teaching! I lead weekly lectures for Harvard Tech for Social Good and hold office hours for Theoretical Physics.',
  ],
];

/** "Things I’ve worked on" on the home page: a page on this site, then a few words. */
export const HIGHLIGHTS: readonly { label: string; to: string; note: string }[] = [
  { label: 'CHW Central', to: '/projects/chw-central', note: 'AI search for 60,000+ health workers' },
  { label: 'Computers 4 People', to: '/projects/computers-4-people', note: 'AI help for first-time users' },
  { label: '412 Food Rescue', to: '/projects/412-food-rescue', note: 'its volunteer app in 3 languages' },
  { label: 'QuEra', to: '/experience/quera', note: 'data pipelines and agents for photonics' },
];
