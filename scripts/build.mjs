// Copy only the files the app needs at runtime into dist/, the Netlify publish
// directory. tests/build.test.mjs checks this list against index.html imports.
// Every local stylesheet, script and import URL in dist/ gets ?v=<content hash>,
// so browsers that cached an older file (including the year-long immutable
// headers of the first deployment) fetch the new one after each release.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const runtimeFiles = [
  'index.html',
  'styles.css',
  'app.js',
  'map.js',
  'i18n.js',
  'course-format.js',
  'chemistry.js',
  'physics.js',
  'chemistry12.js',
  'math10.js',
  'review.js',
  'exam.js',
  'english.js',
  'rebuild.js',
  'force-check.js',
  'inline-links.js',
  'chemistry-links.js',
  'formulas.js',
  'diagrams.js',
  'progress-file.js'
];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const htmlRef = /((?:href|src)=")(?!https?:|#)([^"?]+)(")/g;
export const importRef = /(from\s+')(\.\/[^'?]+)(')/g;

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
  for (const file of runtimeFiles) writeFileSync(join(out, file), stamp(file, readFileSync(join(root, file), 'utf8'), v));
  return { out, v };
}

// Compare real paths so a symlinked checkout still runs the build.
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const { out, v } = build();
  console.log(`Copied ${runtimeFiles.length} files to ${out} (version ${v})`);
}
