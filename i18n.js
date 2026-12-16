import { titles, explanations } from './course-zh.js';

const key = 'chem11-language';
let chinese = false;
try {
  chinese = typeof window !== 'undefined' && window.localStorage.getItem(key) === 'zh-Hans';
} catch { /* Use English when storage is unavailable. */ }

export const t = (en, zh) => chinese ? zh : en;
export const title = item => t(item.title, item.zh ?? titles[item.id] ?? explanations[item.id]?.[0] ?? item.title);
export const answer = point => t(point.answer, point.answerZh ?? explanations[point.id]?.[1] ?? point.answer);
export const score = (count, total) => t(`${count} / ${total} self-rated known`, `自评记得 ${count} / ${total}`);

export function setupLanguage(onChange) {
  const button = document.getElementById('language');
  // Capture the original English once, including accessible names and tooltips.
  const bindings = [];
  for (const [data, property] of [['zh', 'textContent'], ['zhLabel', 'ariaLabel'], ['zhTitle', 'title']]) {
    for (const element of document.querySelectorAll('[data-zh], [data-zh-label], [data-zh-title]')) {
      if (element.dataset[data]) bindings.push([element, property, element[property], element.dataset[data]]);
    }
  }
  function render() {
    document.documentElement.lang = t('en', 'zh-Hans');
    button.lang = t('zh-Hans', 'en');
    button.textContent = t('中文', 'English');
    for (const [element, property, en, zh] of bindings) element[property] = t(en, zh);
  }
  button.onclick = () => {
    chinese = !chinese;
    render();
    try {
      localStorage.setItem(key, document.documentElement.lang);
    } catch { /* The selection still applies for this session. */ }
    onChange();
  };
  render();
}
