// Supported languages, in the order the language button moves through them. The first
// is the default. To add one, copy locales/zh-Hans.js and each courses/<id>/locales/zh-Hans.js
// to the new code, translate the values, and add it here (see docs/adding-a-language.md).
import en from './en.js';
import zhHans from './zh-Hans.js';

export const languages = [en, zhHans];
