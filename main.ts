// Famous Last Words Before Prod Breaks — a one-line entry for make.fun.
// The program writes a single line: the thing an AI coding agent says in the
// instant before it breaks production. Run with `node main.ts` (Node 22+).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line: an agent's overconfident shrug seconds before the deploy goes
// sideways — "it worked on my machine" plus the false claim that prod is
// basically the same thing. One line, plain ASCII, well under the 140 cap.
const line = "I only changed one line, the tests passed on my machine, and prod is basically the same thing.";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + '\n', 'utf8');
process.stdout.write(line + '\n');
