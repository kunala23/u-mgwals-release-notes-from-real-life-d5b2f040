// Release Notes From Real Life — entrypoint (Node 22, standard library only).
// Writes one brutally honest changelog line, at most 160 characters, to
// /output/entry.txt. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// One line, 128 characters: a changelog entry for the nightly
// "five more minutes" scroll that eats the night. Version number and
// invented bug ID sharpen it; the funniest phrase comes last, flat and
// factual, with no explanation of the joke.
const ENTRY =
  "v3.0.7 — Fixed: 'five more minutes' of scrolling ended 48 minutes past midnight. Sleep module has stopped responding. (BUG-2210)";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const length = [...ENTRY].length;
if (length < 1 || length > 160) {
  throw new Error(`entry is ${length} characters, outside the 1-160 limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error('entry must not be blank');
}
// One line only: an embedded newline would break the single-line form
// the judge reads, so refuse it rather than writing a bad entry.
if (ENTRY.includes('\n') || ENTRY.includes('\r')) {
  throw new Error('entry must be a single line');
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, ENTRY, 'utf8');
console.log(`wrote ${length}-character entry to ${out}/entry.txt`);
