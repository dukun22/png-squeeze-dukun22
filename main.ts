// PNG Squeeze entry: re-encode every screenshot of a set as the smallest
// lossless PNG the encoder can find, one run for the whole set.
//
// Input: /input/<id>/image.png for the set's 8 instances (i001..i008), each
// a stored RGBA PNG, 1280 x 720. Output: /output/<id>/image.png, created
// per instance, at most 4 MiB each. Outside a container MAKEFUN_INPUT_DIR
// and MAKEFUN_OUTPUT_DIR stand in for /input and /output.
//
// Deterministic by construction: no timestamps, no randomness, no clock
// reads — the same input always writes the same bytes, and the work (not
// the wall clock) bounds the search, so two executions agree.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodePng, encodeImage } from './encoder.js';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const id of readdirSync(I).sort()) {
  const { width, height, rgba } = decodePng(new Uint8Array(readFileSync(join(I, id, 'image.png'))));
  const png = encodeImage(rgba, width, height);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'image.png'), png);
}
