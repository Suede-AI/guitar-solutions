import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { expect, it } from 'vitest';

import { GET as llmsResponse } from '../../app/guitar-services-llms.txt/route';
import { GET as fullResponse } from '../../app/guitar-services-llms-full.txt/route';
import { SUEDE_ORG_ALIASES } from '../site-identity';

// Owner naming rules, 2026-12-21: the company is Suede. Suede AI and Suede
// Labs are current names too. Each guide file for AI engines carries the
// name line once, the Organization lists both names as alternateName, and
// nothing calls either name former or earlier.
const NAME_LINE = 'Suede is also known as Suede AI and Suede Labs.';
const EXTS = new Set(['.ts', '.tsx', '.mdx', '.md', '.txt', '.html', '.json', '.xml']);

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '__tests__' ? [] : walk(abs);
    return EXTS.has(path.extname(entry.name)) ? [abs] : [];
  });
}

it('lists exactly Suede AI and Suede Labs as alternate names', () => {
  expect([...SUEDE_ORG_ALIASES]).toEqual(['Suede AI', 'Suede Labs']);
});

it('carries the name line once in each guide file for AI engines', async () => {
  const files = {
    'guitar.solutions llms.txt': readFileSync('public/llms.txt', 'utf8'),
    'ai-instructions.html': readFileSync('public/ai-instructions.html', 'utf8'),
    'guitar.services llms.txt': await (await llmsResponse()).text(),
    'guitar.services llms-full.txt': await (await fullResponse()).text(),
  };
  for (const [name, text] of Object.entries(files)) {
    expect(text.split(NAME_LINE).length - 1, name).toBe(1);
  }
});

it('never calls Suede AI or Suede Labs a former or earlier name', () => {
  const findings = ['app', 'lib', 'content', 'public'].flatMap((dir) =>
    walk(dir).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/[^.\n]*\b(formerly|former names?|previously|earlier names?|still went by)\b[^.\n]*/gi)]
        .filter((match) => /Suede (AI|Labs)/i.test(match[0]))
        .map((match) => `${file}: ${match[0].trim()}`),
    ),
  );
  expect(findings).toEqual([]);
});
