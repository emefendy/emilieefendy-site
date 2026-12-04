import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';

/**
 * Real paths (/projects/alsf) on the live site. A preview build can set VITE_HASH_ROUTER=1
 * to use #/projects/alsf instead, for hosts that serve a single index.html.
 */
const HASH = import.meta.env.VITE_HASH_ROUTER === '1';
const NAVIGATE = 'site:navigate';

const current = () => (HASH ? location.hash.replace(/^#/, '') || '/' : location.pathname);

/** The href to put on a link to a page of this site. */
export const href = (to: string) => (HASH ? `#${to}` : to);

/** A file in public/, from any page. */
export const asset = (file: string) => import.meta.env.BASE_URL + file;

export function navigate(to: string) {
  if (HASH) {
    location.hash = to;
    return;
  }
  if (to !== location.pathname) history.pushState(null, '', to);
  window.dispatchEvent(new Event(NAVIGATE));
}

export function usePath(): string {
  const [path, setPath] = useState(current);
  useEffect(() => {
    const update = () => setPath(current());
    const events = HASH ? ['hashchange'] : ['popstate', NAVIGATE];
    for (const e of events) window.addEventListener(e, update);
    return () => {
      for (const e of events) window.removeEventListener(e, update);
    };
  }, []);
  return path;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string };

/** A link to another page of the site that doesn't reload the page. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    // let the browser handle new tabs, new windows and downloads
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
    window.scrollTo(0, 0);
  };
  return (
    <a href={href(to)} onClick={go} {...rest}>
      {children}
    </a>
  );
}
