import { useEffect } from 'react';
import {
  AREAS,
  HONORS,
  LEADERSHIP,
  NONPROFIT,
  POSITIONS,
  positionName,
  positionPath,
  PROGRAMS,
  PROJECT_GROUPS,
  PROJECTS,
  SCHOOLS,
  SKILLS,
  SOCIALS,
  TEACHING,
} from '../content';
import { Box, Entry, Row } from '../components/Box';
import { years } from '../routes';

/** The research page. Opened at /research/<slug>, it scrolls to that card. */
export function Research({ focus }: { focus?: string }) {
  useEffect(() => {
    if (focus) document.getElementById(focus)?.scrollIntoView({ block: 'start' });
  }, [focus]);
  return (
    <>
      <h1 className="sr-only">Research</h1>
      {AREAS.map((area, a) => (
        <section key={area.id} className="area">
          <h2 className="area-title enter">{area.title}</h2>
          {POSITIONS.filter((p) => p.area === area.id).map((p, i) => (
            <Entry
              key={p.slug}
              id={p.slug}
              title={positionName(p)}
              when={years(p.dates)}
              meta={[p.role, p.place]}
              focused={p.slug === focus}
              delay={(a * 3 + i) * 60}
            >
              <ul className="bullets">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </section>
      ))}
    </>
  );
}

export function Projects() {
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      {PROJECT_GROUPS.map((group, i) => (
        <Box
          key={group.id}
          title={group.title}
          more={i === 0 ? { label: 'github', href: SOCIALS.github } : undefined}
          delay={i * 60}
        >
          {PROJECTS.filter((p) => p.group === group.id).map((p) => (
            <Row
              key={p.slug}
              to={`/projects/${p.slug}`}
              title={p.title}
              tag={p.nonprofit ? NONPROFIT : undefined}
              note={p.tags.split(' · ')[0]}
            />
          ))}
        </Box>
      ))}
    </>
  );
}

export function Cv() {
  return (
    <>
      <h1 className="sr-only">CV</h1>
      <Box title="Education" more={{ label: 'linkedin', href: SOCIALS.linkedin }}>
        {SCHOOLS.map((s) => (
          <Row key={s.slug} to={`/cv/${s.slug}`} title={s.name} sub={s.degree} />
        ))}
      </Box>
      <Box title="Research & experience" delay={60}>
        {POSITIONS.map((p) => (
          <Row key={p.slug} to={positionPath(p)} lead={years(p.dates)} title={positionName(p)} sub={p.role} />
        ))}
      </Box>
      <Box title="Teaching" delay={120}>
        {TEACHING.map((t) => (
          <Row key={t.title} title={t.title} sub={t.sub} />
        ))}
      </Box>
      <Box title="Coursework" delay={180}>
        {SCHOOLS.flatMap((s) => [
          ...s.courses.map((c) => <Row key={c} title={c} />),
          ...(s.upcoming?.courses.map((c) => <Row key={c} title={c} note={s.upcoming?.term.toLowerCase()} />) ?? []),
        ])}
      </Box>
      <Box title="Leadership" delay={240}>
        {LEADERSHIP.map((l) => (
          <Row key={l.title} title={l.title} sub={l.sub} />
        ))}
      </Box>
      <Box title="Honors" delay={300}>
        {HONORS.map((h) => (
          <Row key={h.title} title={h.title} sub={h.sub} />
        ))}
      </Box>
      <Box title="Programs" delay={360}>
        {PROGRAMS.map((title) => (
          <Row key={title} title={title} />
        ))}
      </Box>
      <Box title="Skills" delay={420}>
        <Row title={SKILLS.join(', ')} />
      </Box>
    </>
  );
}
