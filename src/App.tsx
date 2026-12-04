import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Lightbox, type LightboxState } from './components/Lightbox';
import { POSITIONS, PROJECTS, SCHOOLS, type Slide } from './content';
import { Cv, Projects, Research } from './pages/Lists';
import { Home } from './pages/Home';
import { Missing, PositionPage, ProjectPage, SchoolPage } from './pages/Details';
import { usePath } from './router';
import { match, type Route } from './routes';

const SITE = 'Emilie Efendy';

function title(route: Route): string {
  switch (route.page) {
    case 'home':
      return SITE;
    case 'research':
      return `Research · ${SITE}`;
    case 'projects':
      return `Projects · ${SITE}`;
    case 'cv':
      return `CV · ${SITE}`;
    case 'position': {
      const p = POSITIONS.find((x) => x.slug === route.slug);
      return `${p?.lab ?? p?.org ?? 'Research'} · ${SITE}`;
    }
    case 'school':
      return `${SCHOOLS.find((s) => s.slug === route.slug)?.name ?? 'Education'} · ${SITE}`;
    case 'project':
      return `${PROJECTS.find((p) => p.slug === route.slug)?.title ?? 'Projects'} · ${SITE}`;
    case 'missing':
      return `Not found · ${SITE}`;
  }
}

export function App() {
  const path = usePath();
  const route = match(path);
  const [slides, setSlides] = useState<LightboxState>(null);
  const openSlides = useCallback((list: Slide[], index: number) => setSlides({ slides: list, index }), []);

  useEffect(() => {
    document.title = title(route);
  });

  return (
    <Layout route={route}>
      {/* keyed by path so the entrance animation plays again on every page */}
      <main key={path} className="content">
        {route.page === 'home' && <Home />}
        {route.page === 'research' && <Research />}
        {route.page === 'projects' && <Projects />}
        {route.page === 'cv' && <Cv />}
        {route.page === 'position' && <PositionPage slug={route.slug} onOpenSlides={openSlides} />}
        {route.page === 'school' && <SchoolPage slug={route.slug} />}
        {route.page === 'project' && <ProjectPage slug={route.slug} onOpenSlides={openSlides} />}
        {route.page === 'missing' && <Missing />}
      </main>
      <Lightbox state={slides} onChange={setSlides} />
    </Layout>
  );
}
