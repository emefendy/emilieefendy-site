export type Link = { label: string; href: string };

export type Slide = { full: string; thumb: string; caption: string; label: string };

export type Deck = { label: string; slides: Slide[] };

/** Text with links in it: plain strings, internal links (`to`) and external links (`href`). */
export type Rich = readonly (string | { text: string; to: string } | { text: string; href: string })[];

/** Which box a position sits in on the research page. */
export type Area = 'agents' | 'earlier';

export type Position = {
  /** its card is at /research/<slug> */
  slug: string;
  area: Area;
  /** the lab or company, the card's title */
  title: string;
  /** the institution a lab belongs to */
  org?: string;
  role: string;
  place: string;
  /** "Mon YYYY – Mon YYYY" or "Mon YYYY – Present" */
  dates: string;
  /** as on the resume */
  bullets: string[];
};

export type Media =
  | ({ kind: 'deck'; layout: 'wide' | 'portrait' } & Deck)
  | { kind: 'preview'; href: string; host: string; src: string; alt: string; width: number; height: number };

export type Block = { kind: 'p'; text: string } | { kind: 'list'; items: string[] };

export type ProjectGroup = 'software' | 'design' | 'outreach';

export type Project = {
  /** its page is /projects/<slug> */
  slug: string;
  group: ProjectGroup;
  title: string;
  /** role first, then a few keywords */
  tags: string;
  /** a registered 501(c)(3): its title gets that label */
  nonprofit?: boolean;
  /** the organization's site: the project page's title links to it */
  website?: string;
  logo?: { src: string; alt: string };
  when?: string;
  body: Block[];
  media?: Media;
  links: Link[];
};
