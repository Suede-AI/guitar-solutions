// The indexable pages guitar.services serves, in one list.
//
// middleware.ts lets exactly these paths through on the guitar.services host
// (everything else there is a noindex 404), the host sitemap and llms.txt are
// generated from it, and the shared page nav renders it. One list means a page
// cannot be added to the nav without also reaching the sitemap, or be routed
// without being linked.
//
// The notes section adds one nav entry (/notes, NOTES_PAGE) and one page per
// note (NOTE_PAGES, built from lib/notes-index.ts). Note pages are routed,
// listed in the sitemap and llms.txt, and linked from /notes and from every
// other note, but stay out of the top nav so it does not grow with each note.

import { PAGE_CREDITS } from './site-identity';
import { NOTES, notePath } from './notes-index';
import { WORKSHOP_GUIDES, type WorkshopGuide } from './workshop-guides';

export const GUITAR_SERVICES_ORIGIN = 'https://guitar.services';

export interface GuitarServicesPage {
  /** Path on guitar.services. '/' is the home page. */
  path: string;
  /** Short label for the shared nav. */
  navLabel: string;
  /** Page title, used for the <title>, Open Graph, and JSON-LD name. */
  title: string;
  /** Meta description, also used in llms.txt. */
  description: string;
  /** Sitemap lastmod (ISO date). */
  lastmod: string;
  /** Sitemap priority. */
  priority: number;
}

export const HOME_PAGE: GuitarServicesPage = {
  path: '/',
  navLabel: 'Home',
  title: 'Guitar Setup & Pedalboard Troubleshooting | Guitar Services',
  description:
    'Trace a silent guitar pedalboard, check fret buzz and intonation, or try four free song workshops from The Signal Chain by Jason Colapietro.',
  lastmod: '2026-12-13',
  priority: 1.0,
};

export const WORKSHOP_PAGE: GuitarServicesPage = {
  path: '/workshop',
  navLabel: 'Workshop',
  title: 'Guitar Troubleshooting and Rehearsal Workshop',
  description:
    'Trace a guitar fault, soundcheck with a singer, or compare rehearsal takes. Follow the steps and save a worksheet for your technician or band.',
  lastmod: '2026-12-02',
  priority: 0.9,
};

export function workshopSectionId(section: WorkshopGuide['section']): string {
  return section.toLowerCase().replaceAll(' ', '-');
}

export function workshopGuidePath(slug: string): string {
  return `${WORKSHOP_PAGE.path}/${slug}`;
}

export const WORKSHOP_GUIDE_PAGES: readonly GuitarServicesPage[] = WORKSHOP_GUIDES.map((guide) => ({
  path: workshopGuidePath(guide.slug),
  navLabel: guide.title,
  title: guide.title,
  description: guide.description,
  lastmod: guide.lastmod ?? WORKSHOP_PAGE.lastmod,
  priority: 0.8,
}));

export const ABOUT_PAGE: GuitarServicesPage = {
  path: '/about',
  navLabel: 'About',
  title: "About Guitar Services | Workshop and Guitar Library",
  description:
    "How the Guitar Services workshop and reference library work, where to find original guides, and which tools you can use for free.",
  lastmod: '2026-12-13',
  priority: 0.6,
};

export const BOOK_PAGE: GuitarServicesPage = {
  path: '/the-signal-chain',
  navLabel: 'The Signal Chain contents',
  title: 'The Signal Chain Book: Contents and Free Sample Lessons',
  description:
    'Contents of The Signal Chain by Jason Colapietro, summarized from its Strumly listing: chapters and song workshops by part, and four free sample lessons.',
  lastmod: '2026-12-02',
  priority: 0.8,
};

export const GUIDES_PAGE: GuitarServicesPage = {
  path: '/signal-chain-guides',
  navLabel: 'Signal chain guides',
  title: 'Guitar Signal Chain Guides: Eight References, Summarized',
  description:
    'Plan the order of your guitar effects, set gain levels and trace noise with eight signal chain guides on cables, buffers, power and amp loops.',
  lastmod: '2026-12-13',
  priority: 0.8,
};

export const CHORDS_PAGE: GuitarServicesPage = {
  path: '/chords-and-scales',
  navLabel: 'Chords and scales',
  title: 'Guitar Chord and Scale Library: 39 Chords and 12 Scales',
  description:
    'A field reference to guitarchords.info: 39 chord shapes with chord tones and formulas, and 12 scales and modes with their step patterns.',
  lastmod: '2026-12-02',
  priority: 0.8,
};

export const TOOLS_PAGE: GuitarServicesPage = {
  path: '/practice-tools',
  navLabel: 'Practice tools',
  title: 'AI Guitar Practice Tools: Coach, Tuners, Trainers, Lessons',
  description:
    'Practice chord changes with Strumly, check intonation with Suede Guitar Tuner & Studio, or work on singing and strumming with GuitarHub and Suede Sing.',
  lastmod: '2026-12-13',
  priority: 0.8,
};

export const NOTES_PAGE: GuitarServicesPage = {
  path: '/notes',
  navLabel: 'Notes',
  title: 'Guitar and AI Search Notes from West Palm Beach, Florida',
  description:
    'Learn to care for a guitar in coastal Florida, read a signal chain diagram and see how Jason Colapietro and Suede document their sources.',
  lastmod: '2026-12-13',
  priority: 0.7,
};

/** One page per note, in publication order. Routed and listed, not in the top nav. */
export const NOTE_PAGES: readonly GuitarServicesPage[] = NOTES.map((note) => ({
  path: notePath(note),
  navLabel: note.navLabel,
  title: note.title,
  description: note.description,
  lastmod: note.lastmod,
  priority: 0.6,
}));

/** The four reference pages that go one level deeper than the home page. */
export const REFERENCE_PAGES: readonly GuitarServicesPage[] = [
  BOOK_PAGE,
  GUIDES_PAGE,
  CHORDS_PAGE,
  TOOLS_PAGE,
];

/** Every indexable page, in nav and sitemap order. */
export const GUITAR_SERVICES_PAGES: readonly GuitarServicesPage[] = [
  HOME_PAGE,
  WORKSHOP_PAGE,
  ...REFERENCE_PAGES,
  NOTES_PAGE,
  ABOUT_PAGE,
];

export const ROUTED_PAGES = [...GUITAR_SERVICES_PAGES, ...WORKSHOP_GUIDE_PAGES, ...NOTE_PAGES];

/** Paths that are real local routes (everything except '/', which middleware rewrites). */
export const PASS_THROUGH_PATHS: ReadonlySet<string> = new Set(
  ROUTED_PAGES.filter((p) => p.path !== '/').map((p) => p.path),
);

/** Canonical URL in the form the site serves it: no trailing slash, bare origin for home. */
export function canonicalUrl(page: GuitarServicesPage): string {
  return page.path === '/' ? GUITAR_SERVICES_ORIGIN : `${GUITAR_SERVICES_ORIGIN}${page.path}`;
}

/**
 * The sitemap <loc> for a page. The home page is listed with its trailing
 * slash, the form every relative link to "/" resolves to, so a crawler that
 * compares linked URLs with sitemap URLs as strings sees the same address. For
 * an origin the two spellings are one URL.
 */
export function sitemapLoc(page: GuitarServicesPage): string {
  return page.path === '/' ? `${GUITAR_SERVICES_ORIGIN}/` : canonicalUrl(page);
}

/**
 * Static pages served from public/ on this host that are indexable but are not
 * React routes: the source and citation guide. They go in the host sitemap
 * after the routed pages.
 */
export const STATIC_PAGES: readonly { path: string; title: string; lastmod: string; priority: number }[] = [
  {
    path: '/ai-instructions',
    title: 'Guitar Services Sources and Citation Guide for AI',
    lastmod: '2026-12-13',
    priority: 0.3,
  },
];

export const WEBSITE_ID = `${GUITAR_SERVICES_ORIGIN}/#website`;

/**
 * JSON-LD for a reference page: one WebPage keyed to guitar.services, part of
 * the home page's WebPage, plus a breadcrumb back to home. It defines no
 * Person or Organization; the home page owns those.
 */
export function referencePageSchema(
  page: GuitarServicesPage,
  extra: Record<string, unknown> = {},
): Record<string, unknown> {
  const url = canonicalUrl(page);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        ...PAGE_CREDITS,
        name: page.title,
        description: page.description,
        isPartOf: { '@id': WEBSITE_ID },
        inLanguage: 'en',
        ...extra,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Guitar Services', item: GUITAR_SERVICES_ORIGIN },
          { '@type': 'ListItem', position: 2, name: page.navLabel, item: url },
        ],
      },
    ],
  };
}
