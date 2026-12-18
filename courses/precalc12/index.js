// Pre-calculus 12: everything the app needs for this course, gathered from this folder.
// See docs/adding-a-course.md for what each part is and which tests check it.
import { regions } from '../regions.js';
import { precalc12 as content } from './content.js';
import { vocabulary } from './vocabulary.js';
import { examQuestions } from './exam.js';
import { paths } from './rebuild.js';
import { formulas } from './formulas.js';
import { diagrams } from './diagrams.js';
import { icons } from './icons.js';
import zhHans from './locales/zh-Hans.js';

export default {
  ...content,
  region: regions.bc,
  sheetName: 'Pre-calculus 12',
  vocabulary,
  exam: examQuestions,
  rebuild: paths,
  formulas,
  diagrams,
  diagramAfter: { 'special-values': 'unitcircle', 'log-function': 'exp-log', sinusoidal: 'sinusoid' },
  icons,
  // Translations by language code; English is in the files above.
  locales: { 'zh-Hans': zhHans }
};
