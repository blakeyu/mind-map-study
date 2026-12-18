// Physics 11: everything the app needs for this course, gathered from this folder.
// See docs/adding-a-course.md for what each part is and which tests check it.
import { regions } from '../regions.js';
import { physics as content } from './content.js';
import { vocabulary } from './vocabulary.js';
import { examQuestions } from './exam.js';
import { paths } from './rebuild.js';
import { formulas } from './formulas.js';
import { diagrams } from './diagrams.js';
import { icons } from './icons.js';
import zhHans from './locales/zh-Hans.js';
import { checked } from './checked.js';

export default {
  ...content,
  region: regions.bc,
  sheetName: 'Physics 11',
  vocabulary,
  exam: examQuestions,
  rebuild: paths,
  formulas,
  diagrams,
  diagramAfter: { 'graph-area': 'motion', incline: 'incline', parallel: 'circuits' },
  checked,
  icons,
  // Translations by language code; English is in the files above.
  locales: { 'zh-Hans': zhHans }
};
