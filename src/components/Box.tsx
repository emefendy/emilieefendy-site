import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Link } from '../router';

type BoxProps = {
  title: string;
  /** a link at the right of the title bar, like "github →" */
  more?: { label: string; href: string };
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
  note?: string;
  /** a second, grey line under the title */
  sub?: string;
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
