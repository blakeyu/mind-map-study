// Chemistry 11: everything the app needs for this course, gathered from this folder.
// See docs/adding-a-course.md for what each part is and which tests check it.
import { regions } from '../regions.js';
import { chemistry as content } from './content.js';
import { vocabulary } from './vocabulary.js';
import { examQuestions } from './exam.js';
import { paths } from './rebuild.js';
import { formulas } from './formulas.js';
import { diagrams } from './diagrams.js';
import { icons } from './icons.js';
import zhHans from './locales/zh-Hans.js';
import { concepts, links } from './links.js';

export default {
  ...content,
  region: regions.bc,
  sheetName: 'Chemistry 11',
  vocabulary,
  exam: examQuestions,
  rebuild: paths,
  formulas,
  diagrams,
  diagramTop: 'roadmap',
  diagramAfter: { enthalpy: 'energy', mixing: 'solutions' },
  links: { concepts, links },
  icons,
  // Translations by language code; English is in the files above.
  locales: { 'zh-Hans': zhHans }
};
