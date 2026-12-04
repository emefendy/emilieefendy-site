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
    'I’m currently a researcher in the ',
    { text: 'Du Lab', to: '/research/du-lab' },
    ' at the Harvard Kempner AI Institute, studying how multi-agent debate and prompting strategies can improve agent few-shot learning. Previously, at ',
    { text: 'QuEra', to: '/research/quera' },
    ', I developed a harness around three specialized, self-improving agents for photonics research. At ',
    { text: 'Mercor', to: '/research/mercor' },
    ', I worked on RLHF for frontier AI lab clients, built Python testing infrastructure to track regressions across agent versions, and helped build a simulated enterprise environment: a full company’s workflow, recreated as a world for AI agents to operate in. Before that, I did research in the ',
    { text: 'PTL Lab', to: '/research/rice' },
    ' at the Rice University Quantum Computing Initiative, with Dr. Tirthak Patel, and in the ',
    { text: 'Game2Learn Lab', to: '/research/nc-state' },
    ' at NC State, with Dr. Veronica Catete.',
  ],
  [
    'I also lead weekly technical workshops for Harvard Tech for Social Good and am a course assistant for Theoretical Physics.',
  ],
];
