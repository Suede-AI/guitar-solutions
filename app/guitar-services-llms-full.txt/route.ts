import { FAQ } from '@/lib/about-content';
import { AUTHOR_BOOKS_CONTEXT, AUTHOR_BOOKS_URL, BOOK_LINEAGE } from '@/lib/guitar-catalog';
import {
  CHORD_FAMILIES,
  GUITARCHORDS_ORIGIN,
  LIBRARY_SCALES,
  LIBRARY_SECTIONS,
  chordsInFamily,
} from '@/lib/chord-scale-library';
import { SURFACES } from '@/lib/guitar-services-content';
import {
  BOOK_PAGE,
  CHORDS_PAGE,
  GUIDES_PAGE,
  GUITAR_SERVICES_PAGES,
  HOME_PAGE,
  NOTES_PAGE,
  NOTE_PAGES,
  TOOLS_PAGE,
  WORKSHOP_PAGE,
  workshopGuidePath,
  canonicalUrl,
} from '@/lib/guitar-services-pages';
import { WORKSHOP_GUIDES } from '@/lib/workshop-guides';
import { PRACTICE_PATHS, PRODUCTS, STRUMLY_TOOL_GROUPS } from '@/lib/practice-tools';
import {
  BOOK_CATALOG_URL,
  BOOK_FACTS,
  BOOK_LISTING_URL,
  BOOK_PARTS,
  BUILDING_YOUR_RIG_CHAPTERS,
  EXPANDED_WORKBOOK,
  FREE_LESSONS_URL,
  PRINT_THE_QUIET,
  SAMPLE_LESSONS,
} from '@/lib/signal-chain-book';
import { GUIDE_GROUPS, GUIDE_SUMMARIES, strumlyGuideUrl } from '@/lib/signal-chain-guides';
import { noteMarkdown } from '@/lib/notes-content';
import { NOTES, notePath } from '@/lib/notes-index';

export const runtime = 'edge';

// /llms-full.txt for guitar.services, rewritten here by middleware.ts.
//
// An expanded guitar reference generated from the same
// data modules the pages render (the surface list, the book contents, the
// guide summaries, the chord and scale index, the practice tools and the
// FAQ), so the file an answer engine reads cannot drift from the pages.

function section(title: string, url: string, description: string, body: string): string {
  return `## ${title}\n\nURL: ${url}\n\n${description}\n\n${body.trim()}`;
}

function homeSection(): string {
  const surfaces = SURFACES.map((s) => `- **${s.name}** (${s.kind}, ${s.url}): ${s.desc}`).join('\n');
  return section(
    HOME_PAGE.title,
    canonicalUrl(HOME_PAGE),
    HOME_PAGE.description,
    `Jason Colapietro, founder of Suede, is a self-taught guitarist and the author of The Signal Chain. Guitar Services offers troubleshooting worksheets and links to the books, reference material and practice tools. It does not sell guitar repairs or setup services.\n\n${surfaces}`,
  );
}

function workshopSection(): string {
  const guides = WORKSHOP_GUIDES.map((guide) => {
    const steps = guide.steps.map((step, index) =>
      `${index + 1}. ${step.title}. ${step.instruction} ${step.observation}`,
    ).join('\n');
    const sources = guide.sources.map((source) => `- [${source.label}](${source.href})`).join('\n');
    const practice = (guide.nextSteps ?? []).map((link) => `- [${link.label}](${link.href}): ${link.reason}`);
    return section(guide.title, `https://guitar.services${workshopGuidePath(guide.slug)}`, guide.description,
      `Equipment: ${guide.kit}\n\n${steps}\n\n${guide.handoff}\n\n${sources}\n\n${practice.join('\n')}`);
  });
  return section(WORKSHOP_PAGE.title, canonicalUrl(WORKSHOP_PAGE), WORKSHOP_PAGE.description, guides.join('\n\n'));
}

function bookSection(): string {
  const parts = BOOK_PARTS.map(
    (p) => `| ${p.name} | ${p.chapters} | ${p.workshops} |`,
  ).join('\n');
  const rig = BUILDING_YOUR_RIG_CHAPTERS.map((c) => `- Chapter ${c.number}: ${c.title}`).join('\n');
  const lessons = SAMPLE_LESSONS.map(
    (l) => `- Workshop ${l.number}, ${l.song} (${l.artist}): ${l.description} ${l.url}`,
  ).join('\n');
  const workbook = EXPANDED_WORKBOOK.map((s) => `${s.name} (${s.workshops})`).join(', ');
  return section(
    BOOK_PAGE.title,
    canonicalUrl(BOOK_PAGE),
    BOOK_PAGE.description,
    `The Signal Chain is an illustrated history of electric guitar tone: the amplifiers, the pedals, and the players, told alongside a self-taught player's field notes. Each idea lands in tablature.

- Title: ${BOOK_FACTS.title}
- Author: ${BOOK_FACTS.author}
- Imprint: ${BOOK_FACTS.imprint}
- Edition: ${BOOK_FACTS.edition}
- Contents: ${BOOK_FACTS.chapters} chapters and ${BOOK_FACTS.workshops} song workshops, each workshop with full tablature
- Price: ${BOOK_FACTS.price} for the complete edition, as listed on Strumly
- Listing: ${BOOK_LISTING_URL}
- Free to read: ${BOOK_FACTS.freeSampleLessons} sample lessons (${FREE_LESSONS_URL}) and ${BOOK_FACTS.freeEssays} essays (${PRINT_THE_QUIET.url})

### How the contents are organized

| Section | Chapters | Workshops |
| --- | --- | --- |
${parts}

The Expanded Workbook breaks down as ${workbook}.

### Part VIII: Building Your Rig

${rig}

### Free sample lessons

${lessons}

### ${PRINT_THE_QUIET.title}

${PRINT_THE_QUIET.description} The first four: ${PRINT_THE_QUIET.firstEssays.join('; ')}.

### The Guitar Without a Number

${BOOK_LINEAGE} Jason's Strumly catalog: ${BOOK_CATALOG_URL}`,
  );
}

function guidesSection(): string {
  const bySlug = new Map(GUIDE_SUMMARIES.map((g) => [g.slug, g]));
  const groups = GUIDE_GROUPS.map((group) => {
    const guides = group.slugs
      .map((slug) => bySlug.get(slug))
      .filter((g): g is NonNullable<typeof g> => Boolean(g))
      .map(
        (g) =>
          `#### ${g.title}\n\n${strumlyGuideUrl(g.slug)} (${g.category}, published ${g.published})\n\n${g.summary}`,
      )
      .join('\n\n');
    return `### ${group.heading}\n\n${group.intro}\n\n${guides}`;
  }).join('\n\n');
  return section(GUIDES_PAGE.title, canonicalUrl(GUIDES_PAGE), GUIDES_PAGE.description, groups);
}

function chordsSection(): string {
  const families = CHORD_FAMILIES.map(({ family, heading, formula }) => {
    const rows = chordsInFamily(family)
      .map((c) => `| ${c.name} (${c.symbol}) | ${c.shape} | ${c.tones} | ${c.url} |`)
      .join('\n');
    return `### ${heading} (formula ${formula})\n\n| Chord | Shape | Notes | Page |\n| --- | --- | --- | --- |\n${rows}`;
  }).join('\n\n');
  const scales = LIBRARY_SCALES.map(
    (s) => `| ${s.name} | ${s.formula} | ${s.steps} | ${s.character} | ${s.url} |`,
  ).join('\n');
  const tools = LIBRARY_SECTIONS.map((s) => `- ${s.title} (${s.url}): ${s.description}`).join('\n');
  return section(
    CHORDS_PAGE.title,
    canonicalUrl(CHORDS_PAGE),
    CHORDS_PAGE.description,
    `An index to the free chord and scale reference at ${GUITARCHORDS_ORIGIN}, which Suede publishes with no accounts and no paywall. Shapes read from the low E string to the high E string in standard tuning (EADGBE); x is a muted string and 0 an open one. Scale steps use W for a whole step, H for a half step, and W+H for three semitones.

${families}

### Scales and modes

| Scale | Formula | Steps | Character | Page |
| --- | --- | --- | --- | --- |
${scales}

### guitarchords.info sections

${tools}`,
  );
}

function toolsSection(): string {
  const paths = PRACTICE_PATHS.map(({ title, drill, lessons }) =>
    [`### ${title}`, drill, ...lessons.map(({ label, url }) => `- [${label}](${url})`)].join('\n\n')
  ).join('\n\n');
  const products = PRODUCTS.map((p) => `- **${p.name}** (${p.url}): ${p.does}`).join('\n');
  const groups = STRUMLY_TOOL_GROUPS.map(
    (g) =>
      `### ${g.heading}\n\n${g.intro}\n\n${g.tools.map((t) => `- ${t.title} (${t.url}): ${t.description}`).join('\n')}`,
  ).join('\n\n');
  return section(
    TOOLS_PAGE.title,
    canonicalUrl(TOOLS_PAGE),
    TOOLS_PAGE.description,
    `${paths}\n\n${products}\n\n## Strumly's browser toolkit\n\n${groups}`,
  );
}

function aboutSection(): string {
  const about = GUITAR_SERVICES_PAGES.find((p) => p.path === '/about');
  if (!about) return '';
  const faq = FAQ.map((item) => `### ${item.q}\n\n${item.a}`).join('\n\n');
  return section(
    about.title,
    canonicalUrl(about),
    about.description,
    `Guitar Services publishes troubleshooting guides and indexes the guitar work of Jason Colapietro, including The Signal Chain, its publication history, an engineering-grade signal chain reference, chord and scale libraries, and the tools built on top of them. The long-form signal chain guides live in Strumly's guide index at https://strumly.suedeai.ai/guides.\n\n${AUTHOR_BOOKS_CONTEXT} Current book catalog: ${AUTHOR_BOOKS_URL}\n\n${faq}`,
  );
}

function notesSection(): string {
  const notes = NOTES.map((note) => {
    const page = NOTE_PAGES.find((p) => p.path === notePath(note));
    const url = page ? canonicalUrl(page) : `https://guitar.services${notePath(note)}`;
    return `### ${note.title}\n\nURL: ${url}\n\nBy Jason Colapietro, Founder and CEO, Suede, West Palm Beach, Florida. Published ${note.datePublished}. Updated ${note.lastmod}.\n\n${note.description}\n\n${noteMarkdown(note.slug)}`;
  }).join('\n\n');
  return section(
    NOTES_PAGE.title,
    canonicalUrl(NOTES_PAGE),
    NOTES_PAGE.description,
    `Articles by Jason Colapietro and the Suede team in West Palm Beach, Florida. Suede Agency works with local businesses on search visibility and web development (https://suedeai.agency/).\n\n${notes}`,
  );
}

export async function GET() {
  const body = `# guitar.services: expanded guitar reference

> Guitar Services is a troubleshooting workshop and guitar reference library from Suede. Readers can trace pedalboard problems, check a guitar setup, rehearse with a singer and explore Jason Colapietro’s book The Signal Chain, chord and scale libraries, and practice tools.

This file includes workshop steps, source links, book and guide summaries, chord and scale tables, practice tools, notes and FAQs. The shorter index is https://guitar.services/llms.txt, and the source and citation guide is https://guitar.services/ai-instructions.

- Author and builder: Jason Colapietro (https://suedeai.ai/founder)
- Company: Suede (https://suedeai.ai)
- Suede is also known as Suede AI and Suede Labs.
- Book listing: ${BOOK_LISTING_URL}
- Publication history: ${BOOK_LINEAGE}
- Broader bibliography: ${AUTHOR_BOOKS_CONTEXT} Current book catalog: ${AUTHOR_BOOKS_URL}
- Chord and scale reference: ${GUITARCHORDS_ORIGIN}
- AI guitar coach: https://strumly.suedeai.ai

${homeSection()}

${workshopSection()}

${bookSection()}

${guidesSection()}

${chordsSection()}

${toolsSection()}

${notesSection()}

${aboutSection()}
`;

  // Some quoted titles and descriptions in the data modules use a dash as a
  // separator. The file reads as plain prose, so it uses a comma instead.
  const text = body.replace(/\s*\u2014\s*/g, ', ');

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
