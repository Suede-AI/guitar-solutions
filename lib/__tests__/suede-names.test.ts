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

// Rule 2 (owner naming rules, 2026-12-21): Suede AI goes in titles, the first
// company FAQ and repeated lines such as footers, in exactly two forms, Suede
// first: "Suede (Suede AI)" and "Suede (also known as Suede AI)".
const RULE_2_FORMS = /Suede \((?:also known as )?Suede AI\)/g;

it('credits Suede (Suede AI) once in the shared footer, with no other Suede AI spelling', () => {
  const footer = readFileSync('components/SuedeNetworkFooter.tsx', 'utf8');
  expect(footer).toContain('Built by Suede (Suede AI) in West Palm Beach, Florida');
  expect(footer.match(RULE_2_FORMS)?.length).toBe(1);
  expect(footer.replace(RULE_2_FORMS, '')).not.toMatch(/Suede (?:AI|Labs)\b/);
});

// Everywhere else in copy, guides included, Suede AI appears only in those two
// forms. Exempt: the name line, alternateName data, the SUEDE_ORG_ALIASES
// constant and code comments.
it('uses no other Suede AI spelling in app, lib, components, content or public', () => {
  const findings = ['app', 'lib', 'components', 'content', 'public'].flatMap((dir) =>
    walk(dir).flatMap((file) =>
      readFileSync(file, 'utf8').split('\n').flatMap((raw, index) => {
        if (/^\s*(?:\/\/|\*|\/\*)/.test(raw) || raw.includes('SUEDE_ORG_ALIASES')) return [];
        const line = raw
          .split(NAME_LINE).join('')
          .replace(RULE_2_FORMS, '')
          .replace(/"?alternateName"?:\s*\[[^\]]*\]/g, '');
        return /\bSuede AI\b/.test(line) ? [`${file}:${index + 1}`] : [];
      }),
    ),
  );
  expect(findings).toEqual([]);
});

it('the rule 2 forms do not count as the name line', () => {
  expect('Built by Suede (Suede AI) in West Palm Beach'.split(NAME_LINE).length - 1).toBe(0);
  expect('Suede (also known as Suede AI) builds tools.'.split(NAME_LINE).length - 1).toBe(0);
  for (const other of ['Suede AI (Suede)', 'Suede / Suede AI', 'Suede (Suede AI SEO)', 'Suede (Suede Labs)']) {
    expect(other.replace(RULE_2_FORMS, ''), other).toMatch(/Suede (?:AI|Labs)\b/);
  }
});
