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
    { text: 'Harvard', href: 'https://www.harvard.edu/' },
    ', with a concurrent S.M. in computer science. My focus is ',
    { text: 'multi-agent systems', to: '/research' },
    '.',
  ],
  [
    'I’m currently a researcher in the ',
    { text: 'Du Lab', href: 'https://embodied-minds-lab.github.io/' },
    ' at the Harvard Kempner AI Institute, studying how multi-agent debate and prompting strategies can improve agent few-shot learning. Previously, at ',
    { text: 'QuEra', href: 'https://www.quera.com/' },
    ', I developed a harness around three specialized, self-improving agents for photonics research, and at ',
    { text: 'Mercor', href: 'https://www.mercor.com/' },
    ', I built Python testing infrastructure to validate benchmarks and track regressions across agent versions. Before that, I did research in the ',
    { text: 'PTL Lab', href: 'https://www.positivetechnologylab.com/' },
    ' at the Rice University Quantum Computing Initiative, with Dr. Tirthak Patel, and in the ',
    { text: 'Game2Learn Lab', href: 'https://eliza.csc.ncsu.edu/' },
    ' at NC State, with Dr. Veronica Catete.',
  ],
  [
    'I also lead weekly technical workshops for Harvard Tech for Social Good and am a course assistant for Theoretical Physics.',
  ],
];
