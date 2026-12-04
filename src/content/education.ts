export type Org = { name: string; role?: string };

const HARVARD_COURSES = [
  'Evolving Morality in AI',
  'Machine Learning (MIT)',
  'Algorithms & Limitations',
  'Systems Programming & Machine Organization',
  'Theoretical Physics (Course Assistant)',
  'Quantum Mechanics',
  'Linear Algebra',
  'Mechanics',
  'Game Theory',
];

/** Courses I'm enrolled in next term. */
const HARVARD_UPCOMING = {
  term: 'Spring 2027',
  courses: ['Agents & Multi-Agent Systems', 'Deep Learning', 'Reinforcement Learning'],
};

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
  upcoming?: { term: string; courses: readonly string[] };
  orgs?: readonly Org[];
};

export const HARVARD: School = {
  slug: 'harvard',
  name: 'Harvard University',
  degree: 'A.B. in Computer Science & Physics, concurrent S.M. in Computer Science · expected 2029',
  place: 'Cambridge, MA',
  courses: HARVARD_COURSES,
  upcoming: HARVARD_UPCOMING,
  orgs: HARVARD_ORGS,
};

export const SCHOOLS: readonly School[] = [HARVARD];
