import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Link } from '../router';

type BoxProps = {
  title: string;
  /** a link at the right of the title bar, like "github →" */
  more?: { label: string; href: string } | undefined;
  /** stagger for the entrance animation */
  delay?: number;
  children: ReactNode;
};

/** A titled, bordered list: a bar with the title, then the rows. */
export function Box({ title, more, delay = 0, children }: BoxProps) {
  return (
    <section className="box enter" style={{ '--d': `${delay}ms` } as CSSProperties}>
      <div className="box-head">
        <h2>{title}</h2>
        {more && (
          <a className="see" href={more.href} target="_blank" rel="noopener">
            {more.label} →
          </a>
        )}
      </div>
      <ul className="box-list">{children}</ul>
    </section>
  );
}

type RowProps = {
  title: string;
  /** a page of this site */
  to?: string;
  /** grey mono text before the title, like a year */
  lead?: string;
  /** grey mono text at the right */
  note?: string | undefined;
  /** a second, grey line under the title */
  sub?: string | undefined;
};

export function Row({ title, to, lead, note, sub }: RowProps) {
  const inside = (
    <>
      {lead !== undefined && <span className="row-lead">{lead}</span>}
      <span className="row-main">
        <span className="row-title">{title}</span>
        {sub && <span className="row-sub">{sub}</span>}
      </span>
      {note && <span className="row-note">{note}</span>}
    </>
  );
  return (
    <li className={cx('row', sub && 'has-sub')}>
      {to ? (
        <Link className="row-in" to={to}>
          {inside}
        </Link>
      ) : (
        <span className="row-in">{inside}</span>
      )}
    </li>
  );
}

type EntryProps = {
  title: string;
  /** grey mono text at the right of the title bar, like "2023–25" */
  when?: string;
  /** grey mono lines at the top of the body, like the role */
  meta?: readonly string[];
  /** the entry's own page */
  to?: string;
  delay?: number;
  children: ReactNode;
};

/** A titled, bordered card: a title bar, then a short write-up and a link to the full page. */
export function Entry({ title, when, meta, to, delay = 0, children }: EntryProps) {
  return (
    <article className="entry enter" style={{ '--d': `${delay}ms` } as CSSProperties}>
      <div className="box-head">
        <h3>{to ? <Link to={to}>{title}</Link> : title}</h3>
        {when && <span className="when">{when}</span>}
      </div>
      <div className="entry-body">
        {meta && (
          <p className="entry-meta">
            {meta.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        )}
        {children}
        {to && (
          <p className="entry-more">
            <Link className="see" to={to}>
              details →
            </Link>
          </p>
        )}
      </div>
    </article>
  );
}
