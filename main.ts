// Funniest Error Message for Real Life Wins
// make.fun bounty entry: a single-sentence error message (17 words,
// within the 25-word brief) whose realistic HTTP 304 code is the joke —
// the fridge, like a cached page, has not been modified since the last
// check, however often you reopen it hoping for new snacks.
// Prints the message to stdout and writes it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), the judged artifact
// for this program/v1 contest (gate: 1-180 characters).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'ERROR 304 NOT_MODIFIED: The fridge has not spawned any new snacks since you checked 40 seconds ago.';

console.log(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
