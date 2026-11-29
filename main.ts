// news-image-20261129 entry (Node 22, standard library only).
// The image is entry.png beside this file; the program copies it to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
// Deterministic: a plain byte copy, so two runs are byte-identical.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

// Confirm the copy landed whole: same byte count as the source.
if (statSync(dest).size !== bytesOf(src)) {
  throw new Error("entry.png copy is incomplete");
}
console.log(`entry.png (${statSync(dest).size} bytes, ${pngSize(src)}) -> ${dest}`);

function bytesOf(file: URL): number {
  return statSync(file).size;
}

function pngSize(file: URL): string {
  const head = readFileSync(file).subarray(0, 33);
  return `${head.readUInt32BE(16)}x${head.readUInt32BE(20)}`;
}

// Gate limits, checked locally and reported on stderr (the gate itself
// decides; this only surfaces a problem before submission).
const bytes = statSync(src).size;
const head = readFileSync(src).subarray(0, 33);
const isPng = head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
if (!isPng) console.error("picture: entry.png is not a PNG");
if (bytes > 1048576) console.error(`picture cap: ${bytes} bytes is over 1048576`);
if (width > 1024 || height > 1024) console.error(`picture cap: ${width}x${height} is over 1024x1024`);
