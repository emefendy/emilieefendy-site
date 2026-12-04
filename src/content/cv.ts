export type Entry = { title: string; sub?: string };

/** The courses most relevant to my research, shown on the CV; the full list is on the Harvard page. */
export const SELECTED_COURSES: readonly string[] = [
  'AI Agents & Multi-Agent Systems',
  'Reinforcement Learning',
  'Machine Learning (MIT)',
  'Game Theory for Social Behavior',
  'Systems Programming & Machine Organization',
];

export const TEACHING: readonly Entry[] = [
  { title: 'Theoretical Physics, Harvard University', sub: 'Course assistant: office hours and grading' },
  {
    title: 'Harvard Tech for Social Good',
    sub: 'Leads two cohorts and teaches weekly lectures on topics such as Git and React',
  },
];

export const LEADERSHIP: readonly Entry[] = [
  { title: 'Harvard Tech for Social Good', sub: 'Executive Board · Senior Software Engineer' },
  { title: 'Harvard WECode', sub: 'Director of Programming' },
  { title: 'HackHarvard', sub: 'Finance & Corporate Relations' },
];

export const HONORS: readonly Entry[] = [
  { title: 'Global Physics Finalist, 1 of 5 worldwide', sub: 'Breakthrough Junior Challenge · $400K grand prize' },
  { title: 'Affiliate Winner', sub: 'NCWIT Aspirations in Computing' },
  { title: 'National Merit Scholar', sub: 'National Merit Scholarship Corporation' },
  {
    title: 'Science Olympiad: Regional, State and National Invitational Medalist',
    sub: 'Astronomy, Experimental Design, Optics, Wind Power, WIDI/WICI',
  },
  { title: '1st Place, Advanced Division', sub: 'Texas Digital Divas Programming Competition' },
  { title: '1st Chair Cellist', sub: '80th International Midwest Convention · Chicago' },
  { title: 'All-State Symphony Cellist', sub: 'Texas Music Educators Association' },
];

export const PROGRAMS: readonly string[] = [
  'MIT Quantum Winter School',
  'Point72 Spring Academy',
  'D.E. Shaw Connect',
  'Inside DRW',
  'Two Sigma New Seekers Summit',
];
