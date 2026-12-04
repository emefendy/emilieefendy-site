import { INTERNSHIPS, PROGRAMS, PROJECTS, RECOGNITION, SCHOOLS, SOCIALS, type Project } from '../content';
import { Box, Row } from '../components/Box';
import { years } from '../routes';

/** "Senior SWE · RAG · WordPress" → "senior swe" */
const role = (p: Project) => (p.tags.split(' · ')[0] ?? '').toLowerCase();

export function Experience() {
  return (
    <>
      <h1 className="sr-only">Experience</h1>
      <Box title="Internships" more={{ label: 'linkedin', href: SOCIALS.linkedin }}>
        {INTERNSHIPS.map((job) => (
          <Row key={job.slug} to={`/experience/${job.slug}`} lead={years(job.meta)} title={job.org} sub={job.role} />
        ))}
      </Box>
      <Box title="Education" delay={80}>
        {SCHOOLS.map((school) => (
          <Row key={school.slug} to={`/education/${school.slug}`} title={school.name} sub={school.degree} />
        ))}
      </Box>
    </>
  );
}

export function Projects() {
  const nonprofits = PROJECTS.filter((p) => p.nonprofit);
  const others = PROJECTS.filter((p) => !p.nonprofit);
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      <Box title="Nonprofit work" more={{ label: 'github', href: SOCIALS.github }}>
        {nonprofits.map((p) => (
          <Row key={p.slug} to={`/projects/${p.slug}`} title={p.title} note={role(p)} />
        ))}
      </Box>
      <Box title="Other projects" delay={80}>
        {others.map((p) => (
          <Row key={p.slug} to={`/projects/${p.slug}`} title={p.title} note={role(p)} />
        ))}
      </Box>
    </>
  );
}

export function Awards() {
  return (
    <>
      <h1 className="sr-only">Awards</h1>
      <Box title="Recognition">
        {RECOGNITION.map((r) => (
          <Row key={r.title} title={r.title} sub={r.sub} />
        ))}
      </Box>
      <Box title="Programs" delay={80}>
        {PROGRAMS.map((title) => (
          <Row key={title} title={title} />
        ))}
      </Box>
    </>
  );
}
