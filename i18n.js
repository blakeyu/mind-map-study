// Language support. English is the source text: code and course files hold English
// only. Every other language has catalogs keyed by that English text:
// locales/<code>.js for the interface and courses/<id>/locales/<code>.js for a course
// (plus its name, formula sheet name and vocabulary). Missing entries fall back to
// English. Text with values uses named placeholders: t('{count} cards', { count }).
// tests/i18n.test.mjs checks that every catalog is complete and has nothing left over.
import { languages } from './locales/index.js';

// Shared by every course. The key name predates other courses; keep it so saved choices survive.
const storageKey = 'chem11-language';
const byCode = new Map(languages.map(language => [language.code, language]));
let current = languages[0];
try {
  const saved = typeof window !== 'undefined' && window.localStorage.getItem(storageKey);
  if (byCode.has(saved)) current = byCode.get(saved);
} catch { /* Use English when storage is unavailable. */ }
let activeCourse = null;
// Tests pass a function here to record every text looked up (tests/i18n.test.mjs).
let recorder = null;
export function recordLookups(record) {
  recorder = record;
}

export const language = () => current.code;
// Locale for dates and numbers (Intl), such as en-CA.
export const locale = () => current.locale;
export function setLanguage(code) {
  current = byCode.get(code) ?? languages[0];
}
// Course catalogs take precedence over interface catalogs for the active course.
export function useCourse(course) {
  activeCourse = course;
}

export function t(text, params) {
  recorder?.(text);
  const message = activeCourse?.locales?.[current.code]?.messages[text] ?? current.messages[text] ?? text;
  return params ? message.replace(/\{(\w+)\}/g, (match, name) => name in params ? String(params[name]) : match) : message;
}
// English chooses between one and other; each form has its own catalog entry.
export const plural = (count, one, other) => t(count === 1 ? one : other, { count });
export const title = item => t(item.title);
export const answer = point => t(point.answer);
const courseText = (course, field) => course.locales?.[current.code]?.[field] ?? course[field];
export const courseName = course => courseText(course, 'course');
export const sheetName = course => courseText(course, 'sheetName');
// A card's vocabulary term in one language (English by default comes from the course).
export const term = (course, id, code) => code === 'en' ? course.vocabulary[id] : course.locales?.[code]?.vocabulary[id];
export const score = (count, total) => t('{count} / {total} self-rated known', { count, total });

// The language button moves to the next language and shows that language's own name.
// Static text in index.html is marked with data-i18n (text), data-i18n-label
// (aria-label) or data-i18n-title (title); its English is read once from the page.
export function setupLanguage(onChange) {
  const button = document.getElementById('language');
  const bindings = [];
  for (const [attribute, property] of [['data-i18n', 'textContent'], ['data-i18n-label', 'ariaLabel'], ['data-i18n-title', 'title']]) {
    for (const element of document.querySelectorAll(`[${attribute}]`)) bindings.push([element, property, element[property].trim()]);
  }
  const next = () => languages[(languages.indexOf(current) + 1) % languages.length];
  function render() {
    document.documentElement.lang = current.code;
    button.lang = next().code;
    button.textContent = next().name;
    for (const [element, property, english] of bindings) element[property] = t(english);
  }
  button.onclick = () => {
    current = next();
    render();
    try {
      localStorage.setItem(storageKey, current.code);
    } catch { /* The selection still applies for this session. */ }
    onChange();
  };
  render();
}
