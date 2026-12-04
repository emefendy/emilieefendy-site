import { INTERNSHIPS, PROJECTS, SCHOOLS } from './content';

export type Route =
  | { page: 'home' }
  | { page: 'experience' }
  | { page: 'internship'; slug: string }
  | { page: 'school'; slug: string }
  | { page: 'projects' }
  | { page: 'project'; slug: string }
  | { page: 'awards' }
  | { page: 'missing' };

const has = (list: readonly { slug: string }[], slug: string | undefined) =>
  slug !== undefined && list.some((x) => x.slug === slug);

/** "/projects/alsf/" → { page: 'project', slug: 'alsf' } */
export function match(path: string): Route {
  const [a, b, ...rest] = path.split('/').filter(Boolean);
  if (rest.length) return { page: 'missing' };
  if (!a) return { page: 'home' };
  if (a === 'experience' && !b) return { page: 'experience' };
  if (a === 'experience' && has(INTERNSHIPS, b)) return { page: 'internship', slug: b! };
  if (a === 'education' && has(SCHOOLS, b)) return { page: 'school', slug: b! };
  if (a === 'projects' && !b) return { page: 'projects' };
  if (a === 'projects' && has(PROJECTS, b)) return { page: 'project', slug: b! };
  if (a === 'awards' && !b) return { page: 'awards' };
  return { page: 'missing' };
}

/** Every page on the site, so the build can write a real HTML file for each one. */
export const PATHS: readonly string[] = [
  '/',
  '/experience',
  ...INTERNSHIPS.map((j) => `/experience/${j.slug}`),
  ...SCHOOLS.map((s) => `/education/${s.slug}`),
  '/projects',
  ...PROJECTS.map((p) => `/projects/${p.slug}`),
  '/awards',
];

/** "Cambridge, MA · Jun 2026 – Aug 2026" → "2026"; "… Jan 2023 – Aug 2025 …" → "2023–25" */
export function years(meta: string): string {
  const found = meta.match(/\b(?:19|20)\d\d\b/g) ?? [];
  const first = found[0];
  const last = found[found.length - 1];
  if (!first || !last) return '';
  return first === last ? first : `${first}–${last.slice(2)}`;
}
