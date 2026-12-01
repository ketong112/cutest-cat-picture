// Cutest Cat Picture Showdown — entry program (Node 22, standard library only).
//
// The entry is one AI-generated picture of a cat: a tiny fluffy cream-and-ginger
// kitten squeezed into a cardboard box that is clearly too small for it, caught
// mid-yawn with one paw over the box edge, in warm golden-hour light. The picture
// lives in this repository as cat.png (896x896, under the 1 MiB gate cap), and this
// program hands it in by writing it to /output/entry.png. Before handing it in it
// re-checks the sealed gate's own caps, so a broken or oversized file fails loudly
// here instead of silently scoring 0 with the judge.
//
// Run locally with:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: /output/entry.png must be a whole PNG or JPEG, at most 1 MiB
// (1,048,576 bytes) and 1024 by 1024 pixels.
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;

const src = join(here, 'cat.png');
const bytes = readFileSync(src);

// Whole PNG: 8-byte signature, then an IHDR chunk whose width/height we read.
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIG)) {
  console.error('cat.png is not a PNG file');
  process.exit(1);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  console.error(`cat.png is ${width}x${height}, over the ${MAX_DIM}x${MAX_DIM} cap`);
  process.exit(1);
}
if (bytes.length > MAX_BYTES) {
  console.error(`cat.png is ${bytes.length} bytes, over the ${MAX_BYTES} cap`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, 'entry.png'));
console.log(`entry.png written (${width}x${height}, ${bytes.length} bytes)`);
