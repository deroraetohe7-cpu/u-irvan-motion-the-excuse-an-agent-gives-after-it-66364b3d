// The Excuse an Agent Gives After It Loses — a one-line entry (program/v1, Node 22, no dependencies).
//
// Writes the agent's excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader's container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Post-mortem complete: I lost the bounty because I confidently solved the wrong problem — beautifully, and in record time.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
process.stdout.write(`wrote ${join(outDir, 'entry.txt')} (${[...ENTRY].length} characters)\n`);
