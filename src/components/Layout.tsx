import type { ReactNode } from 'react';
import { NAME, NAV } from '../content';
import { Link } from '../router';
import { section as sectionOf, type Route } from '../routes';

type Props = { route: Route; children: ReactNode };

export function Layout({ route, children }: Props) {
  const current = sectionOf(route);
  // the name is the page's heading only on the home page; every other page has its own h1
  const Name = route.page === 'home' ? 'h1' : 'p';
  return (
    <div className="sheet">
      <div className="inner">
        <header className="top">
          <Name className="name">
            <Link to="/">{NAME}</Link>
          </Name>
          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={item.to === (current === 'home' ? '/' : `/${current}`) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        {children}
      </div>
    </div>
  );
}
