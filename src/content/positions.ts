import { deck } from './deck';
import type { Area, Position } from './types';

/** Most recent first within each area. */
export const POSITIONS: readonly Position[] = [
  {
    slug: 'quera',
    area: 'agents',
    org: 'QuEra Quantum Computing',
    role: 'Data Engineering Intern',
    meta: 'Cambridge, MA · Jun 2026 – Aug 2026',
    summary:
      'Designed and built a three-agent system for an integrated photonics R&D platform. Each agent works within its own tool allowlist over a shared data catalog and knowledge graph; agents read broadly but can only propose changes, which a person applies or declines. Skills are versioned in git, synced to the deployed agents, and linked to the evals that test them.',
    desc: [
      'Designed and built a three-agent system on QuEra’s photonics data platform. Alice handles data quality and proposes database fixes, Rob handles analysis and plotting, and Raphael proposes FDTD simulation runs. Each agent has its own tool allowlist; all three share read-only SQL access to the catalog and traversal of a knowledge graph.',
      'Agents read the catalog, data blobs, history and knowledge graph freely, but every mutation (a SQL fix, a simulation run, a code change, a blob write) is staged as a proposal. The interface shows its scope (row counts, IDs or cost estimate) before a person applies or declines it, and both outcomes are written to history.',
      'Skills live in git as SKILL.md files. A hash diff re-uploads any skill that changes, so a merged pull request updates production agent behavior within about 60 seconds. Each skill is linked to its eval cases and verifiers, and every agent trajectory is recorded. Proposed next steps: a deterministic verifier layer and held-in / held-out eval splits with baseline scores.',
      'Built the platform underneath: an end-to-end Python pipeline that ingests heterogeneous testbed data into a Postgres catalog queryable with SQL, with a dashboard and GDS viewer deployed on a Linux VM. Presented the work to company leadership.',
      'Contributed to the Anthropic × QuEra pilot of a then-unreleased package for research agents.',
    ],
    stack: ['Multi-agent systems', 'Evals', 'Knowledge graphs', 'Python', 'Postgres'],
    show: {
      note: 'The code is proprietary. Below are my final presentation, a view of the platform’s data tab, and the slides from an internal workshop I gave for QuEra researchers on agents, harnesses and multi-agent architectures.',
      peek: {
        full: 'previews/quera-platform.jpg',
        thumb: 'previews/quera-platform-t.jpg',
        caption: 'Photonics Data Manager · data tab',
        label: 'The Photonics Data Manager, showing its data tab',
      },
      decks: [
        {
          label: 'Final presentation · 35 slides',
          slides: deck(
            'quera',
            35,
            (i) => `QuEra Integrated Photonics Platform · ${i} of 35`,
            (i) => `QuEra final presentation slide ${i} of 35`,
          ),
        },
        {
          label: 'Workshop: agents, harnesses and multi-agent architectures · 25 slides',
          slides: deck(
            'ai-workshop',
            25,
            (i) => `The Big Things in AI Right Now · ${i} of 25`,
            (i) => `AI workshop slide ${i} of 25`,
          ),
        },
      ],
    },
  },
  {
    slug: 'mercor',
    area: 'agents',
    org: 'Mercor',
    role: 'Project Manager',
    meta: 'San Francisco, CA · May 2026 – Jun 2026',
    summary:
      'Worked on agent evaluation for frontier AI lab clients: coordinated 100+ domain experts, trained them in eval design and trajectory analysis, and helped build a simulated enterprise environment in which AI agents operate.',
    desc: [
      'Coordinated 100+ domain experts and ran internal trainings on eval design and trajectory analysis, raising the share of submissions that met frontier AI lab clients’ benchmarks from 41% to 85%.',
      'Worked with the data team to build and debug a simulated enterprise environment: a full company’s workflow, recreated as a realistic setting for AI agents.',
    ],
    stack: ['Agent evaluation', 'Trajectory analysis', 'JavaScript', 'Supabase', 'Cloudflare Pages'],
  },
  {
    slug: 'rice',
    area: 'lab',
    org: 'Rice University Quantum Computing Initiative',
    lab: 'PTL Lab',
    pi: 'Dr. Tirthak Patel',
    role: 'Quantum Applications Student Researcher',
    meta: 'Houston, TX · Jan 2023 – Aug 2025',
    summary:
      'Proposed and led a lab team studying applications of Grover’s algorithm to k-SAT problems. Also contributed to QCAiEd, a multidisciplinary project with Rice’s Education Department funded by a Rice Undergraduate Scholars Program grant.',
    desc: [
      'Researched quantum applications in the PTL Lab with Dr. Tirthak Patel from 2023 to 2025.',
      'Proposed and led a lab team studying applications of Grover’s algorithm to k-SAT problems.',
      'Contributed to QCAiEd, a multidisciplinary project with Rice’s Education Department funded by a Rice Undergraduate Scholars Program grant.',
    ],
    stack: ['Quantum algorithms', 'Qiskit', 'Grover’s algorithm', 'k-SAT'],
  },
  {
    slug: 'nc-state',
    area: 'lab',
    org: 'NC State Department of Computer Science',
    lab: 'Game2Learn Lab',
    pi: 'Dr. Veronica Catete',
    role: 'Software Engineering Intern',
    meta: 'Raleigh, NC · Jun 2023 – Aug 2023',
    summary:
      'On an NSF-funded project, developed Python applications that bring computational thinking into non-STEM K-12 courses in under-resourced schools, and led user testing with teachers and students.',
    desc: [
      'Worked in the Game2Learn Lab with Dr. Veronica Catete on an NSF-funded computing education project.',
      'Developed Python applications used in under-resourced K-12 classrooms to integrate computational thinking into non-STEM courses.',
      'Led user testing with teachers and students and revised each application based on their feedback.',
    ],
    stack: ['Computing education', 'Python', 'User studies', 'NSF'],
  },
];

/** The boxes on the research page, in order. */
export const AREAS: readonly { id: Area; title: string }[] = [
  { id: 'agents', title: 'Multi-agent systems' },
  { id: 'lab', title: 'Lab research' },
];

/** Positions in the order the research page shows them. */
export const POSITIONS_IN_ORDER: readonly Position[] = AREAS.flatMap((a) => POSITIONS.filter((p) => p.area === a.id));

export const positionPath = (p: Position) => `/research/${p.slug}`;
