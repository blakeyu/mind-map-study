// Math 10 (数学 10): everything the app needs for this course, gathered from this folder.
// See docs/adding-a-course.md for what each part is and which tests check it.
import { regions } from '../regions.js';
import { math10 as content } from './content.js';
import { vocabulary } from './vocabulary.js';
import { examQuestions } from './exam.js';
import { paths } from './rebuild.js';
import { formulas } from './formulas.js';
import { diagrams } from './diagrams.js';
import { icons } from './icons.js';

export default {
  ...content,
  region: regions.bc,
  sheetName: ['Math 10', '数学 10'],
  vocabulary,
  exam: examQuestions,
  rebuild: paths,
  formulas,
  diagrams,
  diagramAfter: { 'slope-intercept': 'line', binomial: 'area', 'trig-ratios': 'triangle' },
  icons
};
