import { describe, expect, it } from 'vitest';
import { POSITIONS, PROJECTS, SCHOOLS } from './content';
import { match, PATHS, section, years } from './routes';

describe('match', () => {
  it('finds the top-level pages, with or without a trailing slash', () => {
    expect(match('/')).toEqual({ page: 'home' });
    expect(match('')).toEqual({ page: 'home' });
    expect(match('/research')).toEqual({ page: 'research' });
    expect(match('/projects/')).toEqual({ page: 'projects' });
    expect(match('/cv')).toEqual({ page: 'cv' });
  });

  it('puts every position under /research', () => {
    expect(match('/research/rice')).toEqual({ page: 'position', slug: 'rice' });
    expect(match('/research/mercor/')).toEqual({ page: 'position', slug: 'mercor' });
    expect(match('/cv/rice')).toEqual({ page: 'missing' });
  });

  it('finds projects and schools by slug', () => {
    expect(match('/projects/alsf')).toEqual({ page: 'project', slug: 'alsf' });
    expect(match('/cv/harvard')).toEqual({ page: 'school', slug: 'harvard' });
  });

  it('sends anything else to the missing page', () => {
    expect(match('/projects/nope')).toEqual({ page: 'missing' });
    expect(match('/writing')).toEqual({ page: 'missing' });
    expect(match('/experience/quera')).toEqual({ page: 'missing' });
    expect(match('/projects/alsf/extra')).toEqual({ page: 'missing' });
  });
});

describe('section', () => {
  it('lights up the nav item a page lives under', () => {
    expect(section(match('/research/quera'))).toBe('research');
    expect(section(match('/research/mercor'))).toBe('research');
    expect(section(match('/cv/harvard'))).toBe('cv');
    expect(section(match('/projects/alsf'))).toBe('projects');
    expect(section(match('/nope'))).toBeNull();
  });
});

describe('PATHS', () => {
  it('lists every page once, and every one of them matches', () => {
    expect(new Set(PATHS).size).toBe(PATHS.length);
    expect(PATHS).toHaveLength(4 + POSITIONS.length + SCHOOLS.length + PROJECTS.length);
    for (const p of PATHS) expect(match(p).page).not.toBe('missing');
  });
});

describe('years', () => {
  it('shows one year, or a range when the role spans several', () => {
    expect(years('Cambridge, MA · Jun 2026 – Aug 2026')).toBe('2026');
    expect(years('Houston, TX · Jan 2023 – Aug 2025')).toBe('2023–25');
    expect(years('Oct 2026 – Present')).toBe('2026–now');
    expect(years('Somewhere')).toBe('');
  });
});
