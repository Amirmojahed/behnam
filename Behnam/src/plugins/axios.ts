import type { App, InjectionKey } from "vue";
import axios from "axios";
import { useAuthStore } from "@/stores/useAuthStore";
import type { Router } from "vue-router";
import { useToastification } from "@/composables/useToastification";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
const AXIOS_PLUGIN_KEY: InjectionKey<typeof axios> = Symbol("axios");

const setUpAxios = (app: App, router: Router) => {
  axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
  const authStore = useAuthStore();

  axios.interceptors.request.use(
    (config) => {
      if (localStorage.getItem("access_token")) {
        // config.headers.lang = i18n.global.locale.value
        config.headers.token = localStorage.getItem("access_token");
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );

  axios.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      /** handling access to vue-router because it is not available on non vue components without setup script */
      const route = router.currentRoute.value;
      const { path, params } = route;
      const locale: any = params.locale;
      const ignorePages: Array<string> = ["/auth"];
      const isIgnorePages = ignorePages.includes(path.replace(locale, "/auth"));
      const code = parseInt(error.response && error.response.status);
      /** 401 Error */
      if (code === 401 && !isIgnorePages) {
        if (error.config.url === "/auth/token/refresh") {
          authStore.logout();
          router.push("/auth/login");
        } else {
          await axios
            .post("/auth/token/refresh", {
              refresh_token: localStorage.getItem("refresh_token"),
            })
            .then(async ({ data }) => {
              const payload = {
                access_token: data.access_token,
                refresh_token: data.refresh_token,
              };
              /** set tokens to local storage */
              localStorage.setItem("access_token", payload.access_token);
              localStorage.setItem("refresh_token", payload.refresh_token);
              error.config.headers.token = data.access_token;
              await axios.request(error.config).then((value) => {
                error = value;
              });
            })
            .catch(() => {
              authStore.logout();
              router.push("/auth");
            });
          return error;
        }
      }
      /** 404 Error */
      if (code === 404) {
        useToastification.error(error.response.data.msg, {
          timeout: 5_000,
        });
      } else {
        try {
          if (code === 401) {
            authStore.logout();
            router.push("/auth");
          }
          if (error.response.data.issues === null) {
            useToastification(error.response.data.msg, {
              timeout: 5_000,
            });
          } else {
            let msg = "";
            try {
              msg += `${error.response.data.msg}\n`;
              for (let i = 0; i < error.response.data.issues.length; i++) {
                msg += `${error.response.data.issues[i].cause} => ${error.response.data.issues[i].msg}`;
                if (i < error.response.data.issues.length - 1) {
                  msg += "\n";
                }
              }
            } catch (e) {
              msg = `${error.response.data.title}: ${error.response.data.msg}`;
            }
            useToastification.error(msg, {
              timeout: 5_000,
            });
          }
        } catch (e) {
          console.log("catch", e);
        }
      }
      return Promise.reject(error);
    },
  );

  return app;
};

export default {
  /** provides the setUpAxios function to be used as an app instance in main.ts */
  install: (app: App, options: { router: Router }) => {
    setUpAxios(app, options.router);
    app.provide(AXIOS_PLUGIN_KEY, app.config.globalProperties.$axios);
  },
};
