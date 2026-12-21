// make.fun bounty entry: boost-x-daily-20261220-2000
// Copies the repository's POSTS.json into the output directory byte for byte,
// prints nothing on success and exits 0. Runs on Node 22.18+ with stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? '.');
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? 'out');
const sourceFile = join(botDir, 'POSTS.json');
const targetFile = join(outDir, 'POSTS.json');

function fail(step: string, error: unknown): never {
  const reason = error instanceof Error ? error.message : String(error);
  process.stderr.write(`main.ts: ${step}: ${reason}\n`);
  process.exit(1);
}

let postsBytes: Buffer;
try {
  postsBytes = readFileSync(sourceFile);
} catch (error) {
  fail(`cannot read ${sourceFile}`, error);
}

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(targetFile, postsBytes);
} catch (error) {
  fail(`cannot write ${targetFile}`, error);
}
