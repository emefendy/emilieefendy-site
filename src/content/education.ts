export type Org = { name: string; role?: string };

const HARVARD_COURSES = [
  'AI Agents & Multi-Agent Systems',
  'Reinforcement Learning',
  'Machine Learning (MIT)',
  'Game Theory for Social Behavior',
  'Systems Programming & Machine Organization',
  'Data Structures & Algorithms',
  'Algorithms & Limitations',
  'Probability',
  'Statistical Inference',
  'Proof-based Linear Algebra & Vector Calculus',
  'Quantum Mechanics',
  'Theoretical Physics (Course Assistant)',
  'Evolving Morality: From Primordial Soup to Superintelligent Machines',
];

const HARVARD_ORGS: readonly Org[] = [
  { name: 'Harvard Tech for Social Good', role: 'Executive Board & Senior Software Engineer' },
  { name: 'HackHarvard', role: 'Finance & Corporate Relations' },
  { name: 'Harvard Women in Computer Science' },
  { name: 'Society of Physics Students' },
  { name: 'Harvard Innovation Labs' },
  { name: 'Harvard Women in Entrepreneurship' },
];

export type School = {
  /** its page is /cv/<slug> */
  slug: string;
  name: string;
  degree: string;
  place: string;
  courses: readonly string[];
  orgs?: readonly Org[];
};

export const HARVARD: School = {
  slug: 'harvard',
  name: 'Harvard University',
  degree: 'A.B. in Computer Science & Physics, concurrent S.M. in Computer Science',
  place: 'Cambridge, MA',
  courses: HARVARD_COURSES,
  orgs: HARVARD_ORGS,
};

export const SCHOOLS: readonly School[] = [HARVARD];
