// Munday — one word to replace Monday.
//
// Why this word: the judge wants a name, not a description or a joke that
// needs explaining. "Munday" is the old dialect spelling of Monday itself,
// built on the same pattern as Sunday — so it already reads as a day of the
// week, is easy to say out loud and to remember after one hearing, and it
// slides into any sentence where "Monday" would go ("see you Munday").
// Brisk, not gloomy: it sounds like the start of something, not a chore.
// Short helps too: an exact tie on win rate goes to the smaller text, and
// six characters is about as short as a real day-name gets.
// The program below emits exactly this one word, nothing else.

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ENTRY = {
  word: 'Munday',
  outDir: '/output',
  outFile: 'entry.txt',
  maxChars: 20,
} as const;

// The entry must be a single word: 1-20 characters, no spaces, not blank.
function validate(word: string): void {
  if (word.length < 1 || word.length > ENTRY.maxChars) {
    throw new Error(`word must be 1-${ENTRY.maxChars} characters, got ${word.length}`);
  }
  if (/\s/.test(word)) throw new Error('word must contain no whitespace');
}

async function emitWord(): Promise<string> {
  validate(ENTRY.word);
  await mkdir(ENTRY.outDir, { recursive: true });
  const target = join(ENTRY.outDir, ENTRY.outFile);
  await writeFile(target, ENTRY.word, 'utf8');
  return target;
}

const written = await emitWord();
console.log(`wrote ${ENTRY.word} to ${written}`);
