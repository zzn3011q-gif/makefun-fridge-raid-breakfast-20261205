// Fridge Raid Breakfast: The $5 Student Recipe Contest — entry for make.fun.
//
// The entry is the recipe text in entry.txt: a 10-minute, high-protein
// breakfast a student can make from a basic fridge — crispy golden bread
// fried first, soft buttery eggs, frozen veg, and a cool yogurt dollop,
// one pan, eaten straight from the pan.
//
// The program writes that text byte-for-byte to /output/entry.txt. It runs
// with Node 22+, standard library only, no network, and writes the same
// bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified 2026-12-05: two local runs write byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), readFileSync(join(here, 'entry.txt')));
