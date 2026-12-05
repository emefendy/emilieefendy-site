import { Fragment } from 'react';
import {
  NONPROFIT,
  PROJECTS_IN_ORDER,
  SCHOOLS,
  type Block,
  type Link as LinkT,
  type Media,
  type Slide,
} from '../content';
import { Article, Pager } from '../components/Article';
import { SlideStrip } from '../components/SlideStrip';
import { asset } from '../router';

type OpenSlides = (slides: Slide[], index: number) => void;

/** The item after `i`, wrapping round, unless the list has only one. */
function after<T>(list: readonly T[], i: number): T | undefined {
  return list.length > 1 ? list[(i + 1) % list.length] : undefined;
}

export function ProjectPage({ slug, onOpenSlides }: { slug: string; onOpenSlides: OpenSlides }) {
  const i = PROJECTS_IN_ORDER.findIndex((p) => p.slug === slug);
  const p = PROJECTS_IN_ORDER[i]!;
  const next = after(PROJECTS_IN_ORDER, i);
  return (
    <>
      <Article
        kicker={p.nonprofit ? `Nonprofit · ${p.tags}` : p.tags}
        title={p.title}
        href={p.website}
        tag={p.nonprofit ? NONPROFIT : undefined}
        subtitle={p.when}
        logo={p.logo}
      >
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

export function SchoolPage({ slug }: { slug: string }) {
  const school = SCHOOLS.find((s) => s.slug === slug)!;
  return (
    <>
      <Article kicker={school.place} title={school.name} subtitle={school.degree}>
        <p className="label">Coursework</p>
        <ul className="bullets">
          {school.courses.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        {school.upcoming && (
          <>
            <p className="label">{school.upcoming.term}</p>
            <ul className="bullets">
              {school.upcoming.courses.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </>
        )}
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
      <Pager back={{ label: 'cv', to: '/cv' }} />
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
