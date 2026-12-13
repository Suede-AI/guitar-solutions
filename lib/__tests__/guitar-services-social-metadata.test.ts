import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { generateMetadata as workshopMetadata } from '../../app/workshop/[slug]/page';
import { generateMetadata as noteMetadata } from '../../app/notes/[slug]/page';
import { describe, expect, it } from 'vitest';
import nextConfig from '../../next.config.mjs';
import {
  GUITAR_SERVICES_OG_IMAGE,
  GUITAR_SERVICES_TWITTER_IMAGES,
} from '../seo';

const METADATA_PAGES = [
  'app/guitar-services/page.tsx',
  'app/about/page.tsx',
  'app/the-signal-chain/page.tsx',
  'app/signal-chain-guides/page.tsx',
  'app/chords-and-scales/page.tsx',
  'app/practice-tools/page.tsx',
  'app/notes/page.tsx',
  'app/notes/[slug]/page.tsx',
] as const;

describe('guitar.services social metadata', () => {
  it.each([
    'Mozilla/5.0', 'Googlebot', 'Bingbot', 'Twitterbot', 'LinkedInBot',
    'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot',
    'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'CCBot',
  ])('keeps metadata in the initial head for %s', (reader) => {
    expect(nextConfig.htmlLimitedBots?.test(reader)).toBe(true);
  });

  it('defines one absolute 1200 by 630 card', () => {
    expect(GUITAR_SERVICES_OG_IMAGE).toMatchObject({
      url: 'https://guitar.services/guitar-services-social-card.webp',
      width: 1200,
      height: 630,
    });
    expect(GUITAR_SERVICES_TWITTER_IMAGES).toEqual([
      GUITAR_SERVICES_OG_IMAGE.url,
    ]);
  });

  it.each(METADATA_PAGES)('%s keeps the local card in both metadata objects', (path) => {
    const source = readFileSync(resolve(process.cwd(), path), 'utf8');

    expect(source).toContain('images: [GUITAR_SERVICES_OG_IMAGE]');
    expect(source).toContain("card: 'summary_large_image'");
    expect(source).toContain('images: GUITAR_SERVICES_TWITTER_IMAGES');
  });

  it('links individual notes and workshop cards to the publisher and author', async () => {
    const note = await noteMetadata({ params: Promise.resolve({ slug: 'reading-a-signal-chain-diagram' }) });
    const guide = await workshopMetadata({ params: Promise.resolve({ slug: 'silent-pedalboard' }) });
    for (const metadata of [note, guide]) {
      expect(metadata.twitter).toMatchObject({ site: '@AISUEDE', creator: '@johnnysuede' });
    }
  });

  it('lets the public card bypass the guitar.services 404 rewrite', () => {
    const middleware = readFileSync(resolve(process.cwd(), 'middleware.ts'), 'utf8');

    expect(middleware).toContain(
      "request.nextUrl.pathname === '/guitar-services-social-card.webp'",
    );
  });
});
