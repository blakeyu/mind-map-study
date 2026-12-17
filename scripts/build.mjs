// Copy only the files the app needs at runtime into dist/, the Netlify publish
// directory. tests/build.test.mjs checks this list against index.html imports.
import { cpSync, mkdirSync, realpathSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const runtimeFiles = [
  'index.html',
  'styles.css',
  'app.js',
  'map.js',
  'i18n.js',
  'course-zh.js',
  'physics.js',
  'review.js',
  'exam.js',
  'english.js',
  'rebuild.js',
  'force-check.js',
  'inline-links.js',
  'chemistry-links.js',
  'formulas.js',
  'diagrams.js'
];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function build(out = join(root, 'dist')) {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out);
  for (const file of runtimeFiles) cpSync(join(root, file), join(out, file));
  return out;
}

// Compare real paths so a symlinked checkout still runs the build.
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  console.log(`Copied ${runtimeFiles.length} files to ${build()}`);
}
