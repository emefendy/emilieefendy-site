export type Link = { label: string; href: string };

export type Slide = { full: string; thumb: string; caption: string; label: string };

export type Deck = { label: string; slides: Slide[] };

/** Text with links in it: plain strings, internal links (`to`) and external links (`href`). */
export type Rich = readonly (string | { text: string; to: string } | { text: string; href: string })[];

export type Internship = {
  /** its page is /experience/<slug> */
  slug: string;
  org: string;
  role: string;
  /** "City, ST · Mon YYYY – Mon YYYY", optionally followed by more " · " parts */
  meta: string;
  desc: string[];
  stack: string[];
  show?: { note: string; peek?: Slide; decks?: Deck[] };
};

export type Media =
  | ({ kind: 'deck'; layout: 'wide' | 'portrait' } & Deck)
  | { kind: 'preview'; href: string; host: string; src: string; alt: string; width: number; height: number };

export type Block = { kind: 'p'; text: string } | { kind: 'list'; items: string[] };

export type Project = {
  /** its page is /projects/<slug> */
  slug: string;
  title: string;
  /** role first, then a few keywords */
  tags: string;
  nonprofit?: boolean;
  logo?: { src: string; alt: string };
  when?: string;
  body: Block[];
  media?: Media;
  links: Link[];
};
