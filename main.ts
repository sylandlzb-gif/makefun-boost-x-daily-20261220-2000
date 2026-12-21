// Entry program for the make.fun bounty boost-x-daily-20261220-2000.
// Copies POSTS.json from the repository root into the output directory,
// byte for byte, creating the output directory when it is missing.
// Node 22.18 or later, standard library only, no network.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Repository root: MAKEFUN_BOT_DIR when set, otherwise the current directory.
const repoRoot = resolve(process.env.MAKEFUN_BOT_DIR ?? '.');
// Output directory: MAKEFUN_OUTPUT_DIR when set, otherwise "out".
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? 'out');
const sourcePath = join(repoRoot, 'POSTS.json');
const targetPath = join(outDir, 'POSTS.json');

try {
  const posts = readFileSync(sourcePath);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(targetPath, posts);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}
