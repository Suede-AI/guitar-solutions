// Central meta keywords map. Every indexable page on this project reads its
// `keywords` from here. Next.js replaces (does not merge) a parent's keywords
// when a child page sets its own, so each list below is complete on its own.
//
// Terms come from the 2026-09-08 estate keyword research (guitar and
// musician_tools groups, plus brand) and from what each page actually lists.
// The four reference pages added 2026-10-11 take their terms from their own
// headings and tables.

export const BRAND_KEYWORDS = ['Suede', 'Jason Colapietro'] as const;

const PAGE_KEYWORDS = {
  // Root layout default. Only the guides fallback host inherits it, and that
  // host redirects every published URL to Strumly, so it rarely renders.
  default: [
    'guitar signal chain',
    'guitar signal chain guide',
    'guitar impedance',
    'gain staging',
    'pedalboard order',
    'true bypass vs buffered',
    'guitar effects loop',
    'guitar cable capacitance',
  ],
  // guitar.services home: the directory of books, references, and tools.
  'guitar-services': [
    'guitar services',
    'guitar books',
    'guitar signal chain',
    'guitar chords',
    'guitar chords for beginners',
    'learn guitar online',
    'guitar lessons',
    'ai guitar coach',
    'guitar tuner app',
    'guitar care app',
    'apps for musicians',
    'ai for musicians',
    'self-taught guitarist',
    'Strumly',
    'GuitarHub',
    'Suede Guitar Tuner & Studio',
  ],
  workshop: ['guitar troubleshooting', 'pedalboard troubleshooting', 'guitar setup checks', 'guitar pedalboard', 'band rehearsal'],
  'workshop-guide': ['guitar workshop'],
  // guitar.services/about: what the directory is and where the guides moved.
  about: [
    'about guitar services',
    'guitar services',
    'guitar signal chain guides',
    'guitar books',
    'guitar chords',
    'guitar lessons',
    'ai guitar coach',
    'Strumly guides',
  ],
  // guitar.services/the-signal-chain: a summary of the book's contents and free samples.
  'the-signal-chain': [
    'The Signal Chain',
    'The Signal Chain book',
    'guitar tone book',
    'history of guitar tone',
    'guitar amp history',
    'guitar effects history',
    'guitar song lessons',
    'guitar tablature',
    'Johnny Suede',
    'Johnny Suede Press',
    'The Guitar Without a Number',
    'Print the Quiet',
  ],
  // guitar.services/signal-chain-guides: the eight guides, summarized.
  'signal-chain-guides': [
    'guitar signal chain',
    'guitar effects',
    'guitar pedal order',
    'true bypass',
    'guitar signal chain guide',
    'pedalboard order',
    'gain staging',
    'guitar impedance',
    'guitar cable capacitance',
    'true bypass vs buffered',
    'guitar effects loop',
    'four-cable method',
    'pedalboard power supply',
    'ground loop hum',
  ],
  // guitar.services/chords-and-scales: the guitarchords.info library index.
  'chords-and-scales': [
    'guitar chords',
    'guitar chord chart',
    'guitar chord library',
    'guitar scales',
    'guitar scale chart',
    'guitar modes',
    'minor pentatonic scale',
    'blues scale',
    'seventh chords',
    'power chords',
    'guitarchords.info',
  ],
  // guitar.services/practice-tools: the coach, tuners, trainers, and lessons.
  'practice-tools': [
    'ai guitar coach',
    'guitar practice tools',
    'online guitar tuner',
    'online metronome',
    'guitar ear trainer',
    'strumming patterns',
    'guitar lessons',
    'singing practice',
    'Strumly',
    'GuitarHub',
    'Suede Guitar Tuner & Studio',
    'Suede Sing',
  ],
  // guitar.services/notes and each note: articles by Jason Colapietro and
  // Suede, with the West Palm Beach and Palm Beach County angle they carry.
  notes: [
    'guitar notes',
    'guitar humidity',
    'guitar signal chain',
    'South Florida guitar care',
    'answer engine optimization',
    'generative engine optimization',
    'structured data for local business',
    'AI SEO West Palm Beach',
    'web development West Palm Beach',
    'SEO Jupiter Florida',
    'Palm Beach County SEO',
    'Suede',
  ],
} as const satisfies Record<string, readonly string[]>;

export type KeywordPage = keyof typeof PAGE_KEYWORDS;

/** Page terms first, brand terms appended, case-insensitive dedupe. */
export function keywordsFor(page: KeywordPage, topics: readonly string[] = []): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const term of [...topics, ...PAGE_KEYWORDS[page], ...BRAND_KEYWORDS]) {
    const key = term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(term);
  }
  return out;
}

export const KEYWORD_PAGES = Object.keys(PAGE_KEYWORDS) as KeywordPage[];
