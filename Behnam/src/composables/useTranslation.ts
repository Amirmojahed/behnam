import i18n from "@/plugins/i18n";
import { locales } from "@/lang";

export const localePath = (to: string) => {
  if (!to) {
    to = "/";
  }

  let path = "";
  if (i18n.global.locale.value !== i18n.global.fallbackLocale.value) {
    path += "/" + i18n.global.locale.value;

    if (to !== "/") {
      path += (to.startsWith("/") ? "" : "/") + to;
    }
  } else {
    path += (to.startsWith("/") ? "" : "/") + to;
  }

  return path;
};

export const getLocale = () => {
  return i18n.global.locale.value;
};
export const setLocale = (locale: string, disableStore?: boolean) => {
  const beforeState = localStorage.getItem("locale");
  if (locale && locales.includes(locale)) {
    i18n.global.locale.value = locale;
  } else {
    if (localStorage.getItem("locale") && !disableStore) {
      setLocale(<string>localStorage.getItem("locale"), true);
    } else {
      i18n.global.locale.value = import.meta.env.VITE_DEFAULT_LOCALE;
    }
  }

  if (beforeState !== locale) {
    localStorage.setItem("locale", i18n.global.locale.value);
  }
  document.documentElement.setAttribute("lang", i18n.global.locale.value);

  if (getLocale() === "fa") {
    document.documentElement.setAttribute("dir", "rtl");
  } else {
    document.documentElement.setAttribute("dir", "ltr");
  }
};
