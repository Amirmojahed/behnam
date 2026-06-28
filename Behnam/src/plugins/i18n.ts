import { createI18n } from "vue-i18n";
import { languages } from "@/lang";

const i18n = createI18n({
  locale: import.meta.env.VITE_DEFAULT_LOCALE,
  fallbackLocale: import.meta.env.VITE_DEFAULT_LOCALE,
  legacy: false,
  globalInjection: true,
  runtimeOnly: false,
  messages: languages,
});

export default i18n;
