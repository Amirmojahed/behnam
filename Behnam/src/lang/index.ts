import en from "./en.json";
import fa from './fa.json'

export const languages = {
  en: en,
  fa: fa
};

export const locales = Object.keys(languages);
export const localesPlusEmpty = [...Object.keys(languages), ""];
