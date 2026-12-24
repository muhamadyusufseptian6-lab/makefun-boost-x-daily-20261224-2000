// Boost-X Daily 24 Dec entry program (Node 22, standard library only).
// The posts on X are the entry; this program only validates POSTS.json
// and copies it, byte for byte, into the output directory.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`boost-x-20261224: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, 'POSTS.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch {
  fail('POSTS.json is not valid JSON');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('POSTS.json must list between 1 and 4 post addresses');
}

const seenIds = new Set<string>();
let account: string | null = null;
for (const item of posts) {
  if (typeof item !== 'string') fail('every post address must be a string');
  const match = item.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?(?:[?#].*)?$/,
  );
  if (!match) fail(`not an X post address: ${item}`);
  const handle = match[1].toLowerCase();
  const id = match[2];
  if (handle === 'makefunai') fail('a post by @makefunai cannot be entered');
  if (id.length < 10 || /^0+$/.test(id)) fail(`placeholder post id: ${item}`);
  if (seenIds.has(id)) fail(`duplicate post id: ${id}`);
  seenIds.add(id);
  if (account === null) account = handle;
  else if (account !== handle) fail('all posts must come from one X account');
}

mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, 'POSTS.json');
writeFileSync(targetPath, raw);
if (!readFileSync(targetPath).equals(raw)) {
  fail('the copied POSTS.json does not match the repository copy');
}
console.log(`boost-x-20261224: ${posts.length} post(s) from @${account} copied`);
