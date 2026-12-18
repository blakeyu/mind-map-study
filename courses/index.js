// Course registry: the one list the app, the course menu, backups and tests read.
// To add a course, create courses/<id>/ (see docs/adding-a-course.md) and add it here.
// Order is menu order; the first course is the default for a URL without ?course=.
import chemistry from './chemistry/index.js';
import chemistry12 from './chemistry12/index.js';
import physics from './physics/index.js';
import physics12 from './physics12/index.js';
import math10 from './math10/index.js';
import precalc11 from './precalc11/index.js';
import precalc12 from './precalc12/index.js';

export const courses = [chemistry, chemistry12, physics, physics12, math10, precalc11, precalc12];
export const defaultCourse = courses[0];
