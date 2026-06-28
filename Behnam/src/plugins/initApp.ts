import type { App, InjectionKey } from "vue";
import type { Router } from "vue-router";
// import {useAuthStore} from "@/stores/useAuthStore";
import { getLocale, localePath, setLocale } from "@/composables/useTranslation";
import { locales, localesPlusEmpty } from "@/lang";

/** symbol needed for having global access to initApp instance */
const INIT_APP_PLUGIN_KEY: InjectionKey<string> = Symbol("initApp");
/** handles logic needed to be processed before rest the app renders */
const initApp = async (app: App, router: Router) => {
  // const authStore = useAuthStore();

  /** gets locale value in local storage and passes it */
  const item = <string>localStorage.getItem("locale");
  setLocale(item);

  /** sets theme when app is rendered */
  const theme = getComputedStyle(document.documentElement)
    .getPropertyValue("color-scheme")
    .trim();

  if (localStorage.theme === "dark" || theme === "dark") {
    document.documentElement.style.setProperty("color-scheme", "light");
  } else {
    document.documentElement.style.setProperty("color-scheme", "light");
  }
  // const userId = localStorage.getItem("userId");
  /** gets called when (staff in store is empty) and (staff is not inside an ignored route) */
  // if (!userId) {
  //   router?.push("/auth");
  // }
  // else {
  //   getUserId({ id: localStorage.getItem("userId") }).then((res: any) => {
  //     if (res.status === 200) {
  //       authStore.setUser(res.data);
  //       localStorage.setItem("user", JSON.stringify(res.data));
  //
  //       router?.push("/");
  //     }
  //   });
  // }

  /** runs before each route change and before router is ready */
  router.beforeEach((to, from, next) => {
    /** use the language from the routing param or default language */
    setLocale(<string>to.params.locale);

    /** redirects to 404 if locale is not matched */
    if (!localesPlusEmpty.includes(<string>to.params.locale)) {
      next(localePath("/404"));
    } else if (to.params.locale === locales[0]) {
      /** resets default locale to an empty string */
      const path = to.fullPath.replace(`/${locales[0]}`, "");
      next(path);
    } else {
      next();
    }
  });

  /** runs after each route change but before router is ready */
  router.afterEach(async (route) => {
    const { path, params } = route;
    const locale = params.locale;
    const ignorePages: Array<string> = ["/auth", "/404"];
    // todo requires QA review
    /** two variables for checking if staff is inside home route for conditionally handling the first slash in url */
    const setHomePath = path.replace(`${locale}`, "");
    const setPath = locale !== "" ? path.replace(`/${locale}`, "") : path;
    /** checks if current route must be ignored */
    const isIgnorePages = ignorePages.includes(
      setHomePath === "/" ? setHomePath : setPath,
    );

    // const userId = localStorage.getItem('userId')
    // /** gets called when (staff in store is empty) and (staff is not inside an ignored route) */
    // if (!isIgnorePages) {
    //     try {
    //         const {data} = await axios.get(`/account/client/${userId}`);
    //         authStore.setUser(data);
    //     } catch (error) {
    //         console.error("Error fetching staff data:", error);
    //     }
    // }
  });

  /** runs when router is ready and fully loaded */
  router.isReady().then(() => {
    /** retrieves locale from route params */
    const currentLocale = <string>router.currentRoute.value.params.locale;
    if (currentLocale) {
      /** passes it to setLocale if it exists */
      setLocale(currentLocale);
    } else {
      /** if not retrieves it from local storage then passes it to setLocale  */
      const item = <string>localStorage.getItem("locale");
      setLocale(item);
      /** finally if route's full path is not started with a slash and a locale string, staff is pushed to current path but with a set locale at the start */
      if (!router.currentRoute.value.fullPath.startsWith("/" + getLocale())) {
        router.push(localePath(router.currentRoute.value.fullPath));
      }
    }
  });

  return app;
};

export default {
  /** provides the initApp function to be used as an app instance in main.ts */
  install: (app: App, options: { router: Router }) => {
    initApp(app, options.router);
    app.provide(INIT_APP_PLUGIN_KEY, app.config.globalProperties.$initApp);
  },
};
