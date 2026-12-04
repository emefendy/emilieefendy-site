import {
  AREAS,
  HONORS,
  LEADERSHIP,
  POSITIONS,
  positionPath,
  PROGRAMS,
  PROJECT_GROUPS,
  PROJECTS,
  SCHOOLS,
  SOCIALS,
  TEACHING,
  type Position,
} from '../content';
import { Box, Entry, Row } from '../components/Box';
import { years } from '../routes';

/** The grey lines under a research card's title: the role, then the institution and PI for lab work or the city. */
const metaLines = (p: Position) =>
  p.lab ? [p.role, p.pi ? `${p.org} · with ${p.pi}` : p.org] : [`${p.role} · ${p.meta.split(' · ')[0] ?? ''}`];

export function Research() {
  return (
    <>
      <h1 className="sr-only">Research</h1>
      {AREAS.map((area, a) => (
        <section key={area.id} className="area">
          <h2 className="area-title enter">{area.title}</h2>
          {POSITIONS.filter((p) => p.area === area.id).map((p, i) => (
            <Entry
              key={p.slug}
              title={p.lab ?? p.org}
              when={years(p.meta)}
              meta={metaLines(p)}
              to={positionPath(p)}
              delay={(a * 2 + i) * 60}
            >
              <p>{p.summary}</p>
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
            <Row key={p.slug} to={`/projects/${p.slug}`} title={p.title} note={p.tags.split(' · ')[0]} />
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
          <Row
            key={p.slug}
            to={positionPath(p)}
            lead={years(p.meta)}
            title={p.lab ? `${p.lab}, ${p.org}` : p.org}
            sub={p.role}
          />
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
    </>
  );
}
