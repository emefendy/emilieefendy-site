import { Fragment } from 'react';
import { INTERNSHIPS, PROJECTS, SCHOOLS, type Block, type Link as LinkT, type Media, type Slide } from '../content';
import { Article, Pager } from '../components/Article';
import { SlideStrip } from '../components/SlideStrip';
import { asset } from '../router';

type OpenSlides = (slides: Slide[], index: number) => void;

/** The item after `i`, wrapping round, unless the list has only one. */
function after<T>(list: readonly T[], i: number): T | undefined {
  return list.length > 1 ? list[(i + 1) % list.length] : undefined;
}

export function ProjectPage({ slug, onOpenSlides }: { slug: string; onOpenSlides: OpenSlides }) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[i]!;
  const next = after(PROJECTS, i);
  return (
    <>
      <Article kicker={p.nonprofit ? `Nonprofit · ${p.tags}` : p.tags} title={p.title} subtitle={p.when} logo={p.logo}>
        <Blocks blocks={p.body} />
        {p.media && <MediaBlock media={p.media} onOpenSlides={onOpenSlides} />}
        <Links links={p.links} />
      </Article>
      <Pager
        back={{ label: 'projects', to: '/projects' }}
        next={next && { label: next.title, to: `/projects/${next.slug}` }}
      />
    </>
  );
}

export function InternshipPage({ slug, onOpenSlides }: { slug: string; onOpenSlides: OpenSlides }) {
  const i = INTERNSHIPS.findIndex((j) => j.slug === slug);
  const job = INTERNSHIPS[i]!;
  const next = after(INTERNSHIPS, i);
  const { show } = job;
  return (
    <>
      <Article kicker={job.meta} title={job.org} subtitle={job.role}>
        {job.desc.map((d) => (
          <p key={d}>{d}</p>
        ))}
        <p className="stack">{job.stack.join(' · ')}</p>
        {show && (
          <>
            <p className="label">What I can share</p>
            <p>{show.note}</p>
            {show.peek && <Peek slide={show.peek} onOpen={onOpenSlides} />}
            {show.decks?.map((deck) => (
              <SlideStrip key={deck.label} deck={deck} layout="wide" onOpen={onOpenSlides} />
            ))}
          </>
        )}
      </Article>
      <Pager
        back={{ label: 'experience', to: '/experience' }}
        next={next && { label: next.org, to: `/experience/${next.slug}` }}
      />
    </>
  );
}

export function SchoolPage({ slug }: { slug: string }) {
  const i = SCHOOLS.findIndex((s) => s.slug === slug);
  const school = SCHOOLS[i]!;
  const next = after(SCHOOLS, i);
  return (
    <>
      <Article kicker={school.place} title={school.name} subtitle={school.degree}>
        {school.press && (
          <p>
            <a className="u" href={school.press.href} target="_blank" rel="noopener">
              {school.press.label}
            </a>
            . {school.press.note}
          </p>
        )}
        <p className="label">Coursework</p>
        <ul className="bullets">
          {school.courses.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        {school.orgs && (
          <>
            <p className="label">Organizations</p>
            <ul className="bullets">
              {school.orgs.map((o) => (
                <li key={o.name}>
                  {o.name}
                  {o.role && <span className="muted">, {o.role}</span>}
                </li>
              ))}
            </ul>
          </>
        )}
      </Article>
      <Pager
        back={{ label: 'experience', to: '/experience' }}
        next={next && { label: next.name, to: `/education/${next.slug}` }}
      />
    </>
  );
}

export function Missing() {
  return (
    <Article kicker="404" title="Nothing here">
      <p>That page doesn’t exist, or it moved. Everything is under the links at the top.</p>
    </Article>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, k) =>
    b.kind === 'p' ? (
      <p key={k}>{b.text}</p>
    ) : (
      <ul className="bullets" key={k}>
        {b.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    ),
  );
}

function MediaBlock({ media, onOpenSlides }: { media: Media; onOpenSlides: OpenSlides }) {
  if (media.kind === 'deck') return <SlideStrip deck={media} layout={media.layout} onOpen={onOpenSlides} />;
  return (
    <a className="shot" href={media.href} target="_blank" rel="noopener">
      <img src={asset(media.src)} alt={media.alt} width={media.width} height={media.height} loading="lazy" />
      <span className="shot-cap">
        <span>{media.host}</span>
        <span aria-hidden="true">↗</span>
      </span>
    </a>
  );
}

function Peek({ slide, onOpen }: { slide: Slide; onOpen: OpenSlides }) {
  return (
    <button type="button" className="shot" onClick={() => onOpen([slide], 0)}>
      <img src={asset(slide.full)} alt={slide.label} loading="lazy" />
      <span className="shot-cap">
        <span>{slide.caption}</span>
        <span aria-hidden="true">↗</span>
      </span>
    </button>
  );
}

function Links({ links }: { links: LinkT[] }) {
  if (!links.length) return null;
  return (
    <p className="links">
      {links.map((l, k) => (
        <Fragment key={l.href}>
          {k > 0 && <span aria-hidden="true">/</span>}
          <a className="u" href={l.href} target="_blank" rel="noopener">
            {l.label}
          </a>
        </Fragment>
      ))}
    </p>
  );
}
