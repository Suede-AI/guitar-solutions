import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { generateMetadata } from '../../app/workshop/[slug]/page';
import { WORKSHOP_GUIDES } from '../workshop-guides';
import { BRAND_KEYWORDS, KEYWORD_PAGES, keywordsFor } from '../keywords';

// The indexable pages guitar.services serves (middleware.ts lets only these
// through; everything else on that host is a noindex 404, and every other host
// redirects to Strumly). Each must emit <meta name="keywords">. The root layout
// carries the default so nothing that renders ships without one.
const INDEXABLE = [
  ['app/guitar-services/page.tsx', 'guitar-services'],
  ['app/about/page.tsx', 'about'],
  ['app/the-signal-chain/page.tsx', 'the-signal-chain'],
  ['app/signal-chain-guides/page.tsx', 'signal-chain-guides'],
  ['app/chords-and-scales/page.tsx', 'chords-and-scales'],
  ['app/practice-tools/page.tsx', 'practice-tools'],
  ['app/notes/page.tsx', 'notes'],
  ['app/notes/[slug]/page.tsx', 'notes'],
  ['app/workshop/page.tsx', 'workshop'],
  ['app/layout.tsx', 'default'],
] as const;

describe('meta keywords', () => {
  it('identifies the publisher without advertising a repair business', () => {
    for (const page of KEYWORD_PAGES) {
      const terms = keywordsFor(page);
      expect(terms).toContain('Suede');
      expect(terms.join(',')).not.toMatch(/Suede AI|Suede Labs|FretPulse|guitar (?:repair|setup) service/i);
    }
  });

  it.each(INDEXABLE)('%s sets keywords from the central map', (path, page) => {
    const source = readFileSync(resolve(process.cwd(), path), 'utf8');
    expect(source).toContain(`keywords: keywordsFor('${page}')`);
  });

  it.each(WORKSHOP_GUIDES)('$slug emits its own topics alongside the workshop and brand terms', async (guide) => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: guide.slug }) });
    expect(guide.keywords.length).toBeGreaterThan(0);
    expect(metadata.keywords).toEqual(keywordsFor('workshop-guide', guide.keywords));
    expect(metadata.keywords).toEqual(expect.arrayContaining([...guide.keywords, ...BRAND_KEYWORDS]));
  });

  it.each(KEYWORD_PAGES)('%s list is non-empty, brand-tagged, and deduped', (page) => {
    const list = keywordsFor(page);
    expect(list.length).toBeGreaterThan(BRAND_KEYWORDS.length);
    for (const brand of BRAND_KEYWORDS) expect(list).toContain(brand);
    const lower = list.map((k) => k.toLowerCase());
    expect(new Set(lower).size).toBe(lower.length);
    for (const k of list) expect(k.trim()).toBe(k);
  });
});
