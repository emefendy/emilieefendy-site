import type { ReactNode } from 'react';
import { asset, Link } from '../router';

type Props = {
  /** small grey line above the title */
  kicker?: string;
  title: string;
  /** an outside site the title links to */
  href?: string | undefined;
  /** a small ruled label after the title, like "501(c)(3)" */
  tag?: string | undefined;
  /** italic line under the title */
  subtitle?: string | undefined;
  logo?: { src: string; alt: string } | undefined;
  children: ReactNode;
};

/** A detail page: one bordered box with the title at the top. */
export function Article({ kicker, title, href, tag, subtitle, logo, children }: Props) {
  return (
    <article className="article enter">
      <header className="article-head">
        <div>
          {kicker && <p className="kicker">{kicker}</p>}
          <h1>
            {href ? (
              <a href={href} target="_blank" rel="noopener">
                {title}
              </a>
            ) : (
              title
            )}
            {tag && (
              <>
                {' '}
                <span className="tag">{tag}</span>
              </>
            )}
          </h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        {logo && <img className="logo" src={asset(logo.src)} alt={logo.alt} />}
      </header>
      {children}
    </article>
  );
}

type PagerProps = { back: { label: string; to: string }; next?: { label: string; to: string } | undefined };

/** Under a detail page: back to the list, and on to the next one. */
export function Pager({ back, next }: PagerProps) {
  return (
    <nav className="pager enter" aria-label="More pages">
      <Link to={back.to}>← {back.label}</Link>
      {next && <Link to={next.to}>next: {next.label} →</Link>}
    </nav>
  );
}
