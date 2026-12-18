// Boost X entrypoint for make.fun bounty boost-x-daily-20261217-2000.
// The scored entry is the four X quote posts listed in POSTS.json.
// This program validates that list and copies it to the output folder
// so the grader can read exactly the posts that were submitted.
// Node 22, standard library only, no network access.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

const raw = readFileSync(sourcePath, 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts)) {
  throw new Error('POSTS.json must contain a posts array');
}
const posts = data.posts.map((post) => String(post).trim());
if (posts.length === 0 || posts.length > 4) {
  throw new Error(`expected 1 to 4 posts, got ${posts.length}`);
}
for (const post of posts) {
  const url = new URL(post);
  if (url.hostname !== 'x.com' && url.hostname !== 'twitter.com') {
    throw new Error(`not an X post URL: ${post}`);
  }
  if (!/^\/[^/]+\/status\/\d+$/.test(url.pathname)) {
    throw new Error(`not a status URL: ${post}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error('duplicate post URLs are not allowed');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, JSON.stringify({ posts }, null, 2) + '\n', 'utf8');
console.log(`validated ${posts.length} boost posts`);
for (const post of posts) console.log(post);
console.log(`wrote ${targetPath}`);
