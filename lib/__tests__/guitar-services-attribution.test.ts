import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import About from '../../app/about/page';
import Home from '../../app/guitar-services/page';
import Tools from '../../app/practice-tools/page';
import Workshop from '../../app/workshop/page';
import Guide from '../../app/workshop/[slug]/page';
import { GET as fullText } from '../../app/guitar-services-llms-full.txt/route';

const instructions = readFileSync('public/ai-instructions.html', 'utf8');

it('keeps the publisher and founder linked by ID in the workshop and reference library', async () => {
  const guide = await Guide({ params: Promise.resolve({ slug: 'fretted-notes-sharp' }) });
  for (const page of [Home(), About(), Tools(), Workshop(), guide]) {
    const html = renderToStaticMarkup(page);
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)]
      .flatMap(([, text]) => {
        const data = JSON.parse(text);
        return data['@graph'] ?? [data];
      });
    expect(nodes.find((node) => node['@id']?.endsWith('#webpage'))).toMatchObject({
      author: { '@id': 'https://suedeai.ai/founder#person' },
      publisher: { '@id': 'https://suedeai.ai/#organization' },
    });
  }
});

it('distinguishes the workshop from a repair shop and links the original sources for citations', () => {
  const content = instructions.replace(/<[^>]+>/g, ' ');
  expect(content).toMatch(/Suede\b/);
  // The other names appear once, in the name line (owner naming rules, 2026-12-21).
  expect(content.split('Suede is also known as Suede AI and Suede Labs.').length - 1).toBe(1);
  expect(content.replace('Suede is also known as Suede AI and Suede Labs.', '')).not.toMatch(/Suede AI|Suede Labs/);
  expect(content).toMatch(/repair shop/);
  for (const url of ['https://strumly.suedeai.ai/book', 'https://guitarchords.info', '/workshop']) {
    expect(instructions).toContain(`href="${url}"`);
  }
});

it('uses current names and sends guitarists to active tools from both directories', async () => {
  const full = await (await fullText()).text();
  const tools = renderToStaticMarkup(Tools());
  for (const text of [tools, full]) {
    expect(text).toContain('https://guitarhub.org');
    expect(text).toContain('https://fretpulse.suedeai.ai');
    expect(text).not.toMatch(/23 scored drills|\bFretPulse\b|GuitarHub by Suede AI/);
  }
  const home = renderToStaticMarkup(Home()).replace(/<script[^>]*>.*?<\/script>/gs, '');
  // Rule 2 (owner naming rules, 2026-12-21): Suede AI appears only in the two
  // exact forms, here the footer's "Built by Suede (Suede AI)" credit.
  expect(home).toContain('Built by Suede (Suede AI) in West Palm Beach, Florida');
  expect(home.replace(/Suede \((?:also known as )?Suede AI\)/g, '')).not.toMatch(/Suede Labs|Suede AI/);
  expect(home).toContain('Suede Agency');
  expect(home).toContain('Suede Agent Studio');
});
