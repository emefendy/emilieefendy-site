import type { Area, Position } from './types';

/** Most recent first, as on the resume. */
export const POSITIONS: readonly Position[] = [
  {
    slug: 'du-lab',
    area: 'agents',
    title: 'Du Lab',
    org: 'Harvard Kempner AI Institute',
    role: 'Multi-Agent Intelligence Researcher',
    place: 'Cambridge, MA',
    dates: 'Oct 2026 – Present',
    bullets: [
      'Researching how multi-agent debate and prompting strategies such as verification, self-consistency, and scratchpads can improve agent few-shot learning; “Economy of Minds” Multi-Agent Intelligence',
    ],
  },
  {
    slug: 'quera',
    area: 'agents',
    title: 'QuEra Computing',
    role: 'Photonics Research Intern',
    place: 'Cambridge, MA',
    dates: 'Jun 2026 – Aug 2026',
    bullets: [
      'Worked with Anthropic to beta test new Model Hardware Standard (unreleased to public) in our lab, for autonomous agentic research; built multiphysics data pipeline for agents to auto-ingest and clean data',
      'Developed harness around 3 specialized, self-improving agents (data, analysis, simulation) through skills logging, validation benchmarks, and knowledge graphs, with held-out evals to prevent regression',
    ],
  },
  {
    slug: 'mercor',
    area: 'agents',
    title: 'Mercor',
    role: 'Project Management & Data Intern',
    place: 'San Francisco, CA',
    dates: 'Apr 2026 – Jun 2026',
    bullets: [
      'Engineered Python testing infrastructure to automate benchmark validation, track regressions across agent versions, and generate reproducible failure reports to improve debugging and test reliability',
      'Coordinated 100+ domain experts worldwide to analyze execution traces and refine evaluation criteria',
      'Helped build and debug a simulated enterprise environment, a full company’s workflow recreated as a world for AI agents to operate in',
    ],
  },
  {
    slug: 'rice',
    area: 'earlier',
    title: 'PTL Lab',
    org: 'Rice University Quantum Computing Initiative',
    role: 'Student Researcher under Dr. Tirthak Patel',
    place: 'Houston, TX',
    dates: 'Jan 2023 – Aug 2025',
    bullets: [
      'Proposed & led lab team on applications of Grover’s algorithm research solving k-SAT problems',
      'Developed lab’s grant-funded “QCAiEd” quantum education platform to help democratize learning',
    ],
  },
  {
    slug: 'nc-state',
    area: 'earlier',
    title: 'Game2Learn Lab',
    org: 'NC State Department of Computer Science',
    role: 'Software Engineering Intern',
    place: 'Raleigh, NC',
    dates: 'Jun 2023 – Aug 2023',
    bullets: [
      'Under Dr. Veronica Catete, developed and tested Python applications under an NSF-funded grant, implementing modular algorithms and interactive computational models for underserved K–12 classrooms',
    ],
  },
];

/** The sections of the research page, in order. */
export const AREAS: readonly { id: Area; title: string }[] = [
  { id: 'agents', title: 'Multi-agent systems' },
  { id: 'earlier', title: 'Quantum computing & CS education' },
];

/** Where a position's card is: the research page, scrolled to it. */
export const positionPath = (p: Position) => `/research/${p.slug}`;

/** "PTL Lab, Rice University Quantum Computing Initiative" */
export const positionName = (p: Position) => (p.org ? `${p.title}, ${p.org}` : p.title);
