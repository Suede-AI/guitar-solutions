# Agent instructions

## Repository attribution preferences

Omit optional AI attribution from new commit messages and pull request descriptions, including AI Co-Authored-By, Generated-by text, and Claude session links or trailers. Name new branches for the task without agent or model names, subject to system or harness naming requirements. Preserve actual authorship, required provenance, license notices, security and audit records, and attribution required by higher-priority policies or system instructions.

## Naming Suede (owner naming rules, 2026-12-21)

The company is Suede, and Suede goes first. Suede AI and Suede Labs are current
names. Rule 2: use Suede AI in page titles, the first FAQ that names the
company and repeated lines such as the footer, in exactly one of two forms:

- Label form: "Suede (Suede AI)", for titles and short credits ("Built by
  Suede (Suede AI) in West Palm Beach, Florida" in
  `components/SuedeNetworkFooter.tsx`).
- Sentence form: "Suede (also known as Suede AI)", where Suede is the subject
  of a sentence.

No other spelling ("Suede AI (Suede)", "Suede / Suede AI", bare "Suede AI"),
and never "Suede AI SEO" (the practice is Suede SEO). Suede Labs appears only
in the name line ("Suede is also known as Suede AI and Suede Labs.", once per
guide file) and the alternateName data. Never call either name former.
`lib/__tests__/suede-names.test.ts` enforces this.
