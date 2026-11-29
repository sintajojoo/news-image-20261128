// main.ts — news-image-20261128 entry v4 (Sunday-morning extra pass):
// "The World Today", Saturday 28 November 2026 (35 stories, press
// time ~02:15 UTC Sun 29 Nov — after the day ended in UTC).
//
// v4 revises v3: the last three FORECAST items now carry their
// verified results (Davis Cup semi-final, World Chess Championship
// Game 4, cricket day 2 — day-2 stumps figures, not the day-3 live
// score); card #5's chip drops its "34" so that figure appears once
// in the paper (card #2's art), and the chess length is spelled out
// ("thirty-four moves"). The program itself is unchanged from v1:
// it copies the pre-rendered front page to the grader output.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = dirname(fileURLToPath(import.meta.url));
const src = join(repoDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Safety: never write into the repo itself (that would overwrite the
// source entry.png with a copy of itself and hide a real failure).
import { resolve } from 'node:path';
if (resolve(outDir) === resolve(repoDir)) {
  throw new Error('MAKEFUN_OUTPUT_DIR must not be the repo directory');
}
const out = join(outDir, 'entry.png');

// --- validate the source PNG before writing anything ---
const buf = readFileSync(src);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A
const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (buf.length < 33 || !buf.subarray(0, 8).equals(MAGIC)) {
  throw new Error('entry.png: bad PNG magic');
}

// Size limit: at most 1 MiB.
if (buf.length > 1024 * 1024) {
  throw new Error(`entry.png: ${buf.length} bytes exceeds the 1 MiB limit`);
}

// IHDR: width 1024, height 1024, bit depth 8, colour type 2 or 6.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
const bitDepth = buf[24];
const colourType = buf[25];
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png: dimensions ${width}x${height}, expected 1024x1024`);
}
if (bitDepth !== 8 || (colourType !== 2 && colourType !== 6)) {
  throw new Error(`entry.png: bit depth ${bitDepth}, colour type ${colourType}`);
}

// Chunk chain: walk every chunk to the IEND trailer.
let off = 8;
let sawIEND = false;
while (off + 12 <= buf.length) {
  const len = buf.readUInt32BE(off);
  const type = buf.toString('ascii', off + 4, off + 8);
  if (len > buf.length) throw new Error(`entry.png: chunk ${type} overruns file`);
  off += 12 + len;
  if (type === 'IEND') {
    sawIEND = true;
    break;
  }
}
if (!sawIEND || off !== buf.length) {
  throw new Error('entry.png: no clean IEND trailer');
}

// --- write the byte-identical copy ---
mkdirSync(outDir, { recursive: true });
writeFileSync(out, buf);

// --- prove the copy is byte-identical ---
const back = readFileSync(out);
if (!back.equals(buf)) {
  throw new Error('entry.png: output differs from source');
}
const sha = createHash('sha256').update(buf).digest('hex');
console.log(`wrote ${out} (${buf.length} bytes, sha256 ${sha})`);
