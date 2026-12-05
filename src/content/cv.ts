export type Entry = { title: string; sub?: string };

export const TEACHING: readonly Entry[] = [
  { title: 'Theoretical Physics, Harvard University', sub: 'Course Assistant' },
  {
    title: 'Harvard Tech for Social Good',
    sub: 'Lead weekly 2-hour technical workshops for incoming undergraduates on software engineering, system architecture, and UX',
  },
];

export const LEADERSHIP: readonly Entry[] = [
  { title: 'Harvard Tech for Social Good', sub: 'Executive Board, Senior Software Engineer' },
  { title: 'Harvard WECode', sub: 'Director of Programming' },
  { title: 'HackHarvard', sub: 'Finance & Corporate Relations' },
];

export const HONORS: readonly Entry[] = [
  {
    title: 'International Breakthrough Junior Challenge',
    sub: '1 of 5 Global Physics Finalists · $400K prize',
  },
  { title: 'National Center for Women & IT', sub: 'Affiliate Winner' },
  { title: 'Science Olympiad', sub: 'National Medalist: 1st, 2nd, 3rd place' },
];

export const PROGRAMS: readonly string[] = [
  'MIT Quantum Winter School',
  'Point72 Spring Academy',
  'D.E. Shaw Connect Fellow',
  'Two Sigma New Seekers Summit',
];

export const SKILLS: readonly string[] = [
  'Python',
  'C++',
  'SQL',
  'NumPy',
  'Pandas',
  'TypeScript',
  'JavaScript',
  'Git',
  'Claude Code',
  'Java',
  'React',
  'Swift',
];
