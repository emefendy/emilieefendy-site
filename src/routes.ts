import { POSITIONS, positionPath, PROJECTS, SCHOOLS } from './content';

export type Section = 'home' | 'research' | 'projects' | 'cv';

export type Route =
  | { page: 'home' }
  | { page: 'research' }
  | { page: 'projects' }
  | { page: 'project'; slug: string }
  | { page: 'cv' }
  | { page: 'position'; slug: string }
  | { page: 'school'; slug: string }
  | { page: 'missing' };

/** "/research/rice/" → { page: 'position', slug: 'rice' } */
export function match(path: string): Route {
  const [a, b, ...rest] = path.split('/').filter(Boolean);
  if (rest.length) return { page: 'missing' };
  if (!a) return { page: 'home' };
  if (!b) {
    if (a === 'research') return { page: 'research' };
    if (a === 'projects') return { page: 'projects' };
    if (a === 'cv') return { page: 'cv' };
    return { page: 'missing' };
  }
  if (a === 'projects' && PROJECTS.some((p) => p.slug === b)) return { page: 'project', slug: b };
  if (a === 'cv' && SCHOOLS.some((s) => s.slug === b)) return { page: 'school', slug: b };
  if (POSITIONS.some((p) => positionPath(p) === `/${a}/${b}`)) return { page: 'position', slug: b };
  return { page: 'missing' };
}

/** Which nav item a page lives under. */
export function section(route: Route): Section | null {
  switch (route.page) {
    case 'home':
      return 'home';
    case 'research':
    case 'position':
      return 'research';
    case 'projects':
    case 'project':
      return 'projects';
    case 'cv':
    case 'school':
      return 'cv';
    case 'missing':
      return null;
  }
}

/** Every page on the site, so the build can write a real HTML file for each one. */
export const PATHS: readonly string[] = [
  '/',
  '/research',
  '/projects',
  '/cv',
  ...POSITIONS.map(positionPath),
  ...SCHOOLS.map((s) => `/cv/${s.slug}`),
  ...PROJECTS.map((p) => `/projects/${p.slug}`),
];

/** "Cambridge, MA · Jun 2026 – Aug 2026" → "2026"; "… Jan 2023 – Aug 2025 …" → "2023–25" */
export function years(meta: string): string {
  const found = meta.match(/\b(?:19|20)\d\d\b/g) ?? [];
  const first = found[0];
  const last = found[found.length - 1];
  if (!first || !last) return '';
  if (/present/i.test(meta)) return `${first}–now`;
  return first === last ? first : `${first}–${last.slice(2)}`;
}
