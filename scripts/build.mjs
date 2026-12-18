// Copy only the files the app needs at runtime into dist/, the Netlify publish
// directory. The list is found by following index.html's stylesheet and script,
// then every relative ES import, so a new course folder is published as soon as
// courses/index.js imports it. tests/build.test.mjs checks the list and the stamps.
// Every local stylesheet, script and import URL in dist/ gets ?v=<content hash>,
// so browsers that cached an older file (including the year-long immutable
// headers of the first deployment) fetch the new one after each release.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const htmlRef = /((?:href|src)=")(?!https?:|#)([^"?]+)(")/g;
export const importRef = /(from\s+')(\.{1,2}\/[^'?]+)(')/g;

// Every file index.html loads, directly or through imports, as paths from the root.
export function findRuntimeFiles(entry = 'index.html') {
  const found = new Set();
  const queue = [entry];
  while (queue.length) {
    const file = queue.pop();
    if (found.has(file)) continue;
    found.add(file);
    const text = readFileSync(join(root, file), 'utf8');
    const pattern = file.endsWith('.html') ? htmlRef : file.endsWith('.js') ? importRef : null;
    if (!pattern) continue;
    for (const [, , ref] of text.matchAll(pattern)) queue.push(posix.normalize(posix.join(posix.dirname(file), ref)));
  }
  return [...found].sort();
}

export const runtimeFiles = findRuntimeFiles();

export function version(files = runtimeFiles) {
  const hash = createHash('sha256');
  for (const file of files) hash.update(file).update('\0').update(readFileSync(join(root, file))).update('\0');
  return hash.digest('hex').slice(0, 10);
}

export function stamp(file, text, v) {
  const add = (_, before, ref, after) => `${before}${ref}?v=${v}${after}`;
  if (file.endsWith('.html')) return text.replace(htmlRef, add);
  if (file.endsWith('.js')) return text.replace(importRef, add);
  return text;
}

export function build(out = join(root, 'dist')) {
  const v = version();
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out);
  for (const file of runtimeFiles) {
    mkdirSync(dirname(join(out, file)), { recursive: true });
    writeFileSync(join(out, file), stamp(file, readFileSync(join(root, file), 'utf8'), v));
  }
  return { out, v };
}

// Compare real paths so a symlinked checkout still runs the build.
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const { out, v } = build();
  console.log(`Copied ${runtimeFiles.length} files to ${out} (version ${v})`);
}
