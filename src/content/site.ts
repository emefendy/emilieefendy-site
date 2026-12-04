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
  { label: 'research', to: '/research' },
  { label: 'projects', to: '/projects' },
  { label: 'cv', to: '/cv' },
];

/** The paragraphs in the box on the home page. */
export const BIO: readonly Rich[] = [
  [
    'I study computer science and physics at ',
    { text: 'Harvard', to: '/cv/harvard' },
    ', with a concurrent S.M. in computer science. My focus is ',
    { text: 'multi-agent systems', to: '/research' },
    '.',
  ],
  [
    'Most recently, at QuEra, I designed and built a three-agent system for photonics R&D, with per-agent tool scopes, human-gated actions and skills tied to evals. Before that, I did research in the ',
    { text: 'PTL Lab', to: '/research/rice' },
    ' at the Rice University Quantum Computing Initiative, with Dr. Tirthak Patel, and in the ',
    { text: 'Game2Learn Lab', to: '/research/nc-state' },
    ' at NC State, with Dr. Veronica Catete.',
  ],
  [
    'I also build software for ',
    { text: 'nonprofits', to: '/projects' },
    ' with Harvard Tech for Social Good, and I am a course assistant for Theoretical Physics.',
  ],
];

/** "Selected work" on the home page: a page on this site, then a few words. */
export const HIGHLIGHTS: readonly { label: string; to: string; note: string }[] = [
  { label: 'QuEra', to: '/research/quera', note: 'a human-gated three-agent system for photonics R&D' },
  { label: 'Mercor', to: '/research/mercor', note: 'agent evaluation for frontier AI labs' },
  { label: 'PTL Lab, Rice', to: '/research/rice', note: 'Grover’s algorithm for k-SAT' },
  { label: 'Game2Learn Lab, NC State', to: '/research/nc-state', note: 'NSF-funded computing education' },
];
