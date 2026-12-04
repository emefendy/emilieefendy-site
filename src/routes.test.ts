import { describe, expect, it } from 'vitest';
import { INTERNSHIPS, PROJECTS } from './content';
import { match, PATHS, years } from './routes';

describe('match', () => {
  it('finds the top-level pages, with or without a trailing slash', () => {
    expect(match('/')).toEqual({ page: 'home' });
    expect(match('')).toEqual({ page: 'home' });
    expect(match('/experience')).toEqual({ page: 'experience' });
    expect(match('/projects/')).toEqual({ page: 'projects' });
    expect(match('/awards')).toEqual({ page: 'awards' });
  });

  it('finds detail pages by slug', () => {
    expect(match('/projects/alsf')).toEqual({ page: 'project', slug: 'alsf' });
    expect(match('/experience/quera')).toEqual({ page: 'internship', slug: 'quera' });
    expect(match('/education/harvard/')).toEqual({ page: 'school', slug: 'harvard' });
  });

  it('sends anything else to the missing page', () => {
    expect(match('/projects/nope')).toEqual({ page: 'missing' });
    expect(match('/writing')).toEqual({ page: 'missing' });
    expect(match('/projects/alsf/extra')).toEqual({ page: 'missing' });
    expect(match('/awards/alsf')).toEqual({ page: 'missing' });
  });
});

describe('PATHS', () => {
  it('lists every page once, and every one of them matches', () => {
    expect(new Set(PATHS).size).toBe(PATHS.length);
    expect(PATHS).toHaveLength(4 + INTERNSHIPS.length + 2 + PROJECTS.length);
    for (const p of PATHS) expect(match(p).page).not.toBe('missing');
  });
});

describe('years', () => {
  it('shows one year, or a range when the role spans several', () => {
    expect(years('Cambridge, MA · Jun 2026 – Aug 2026')).toBe('2026');
    expect(years('Houston, TX · Jan 2023 – Aug 2025 · with Dr. Tirthak Patel')).toBe('2023–25');
    expect(years('Somewhere')).toBe('');
  });
});
