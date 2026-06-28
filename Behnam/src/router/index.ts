import { createRouter, createWebHistory, RouterView } from "vue-router";
import i18n from "@/plugins/i18n";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/:locale?",
      component: RouterView,
      children: [
        {
          path: "",
          meta: {
            requiresAuth: true,
            title: `${i18n.global.t("home.title")} - ${i18n.global.t("mainTitle")}`,
          },
          component: () => import("@/pages/index.vue"),
        },
        {
          path: "expertise",
          name: "expertise",
          meta: {
            requiresAuth: true,
            title: `${i18n.global.t("expertise.title")} - ${i18n.global.t("mainTitle")}`,
          },
          component: () => import("@/pages/expertise.vue"),
        },

        {
          path: ":pathMatch(.*)*",
          alias: "404",
          meta: {
            title: `${i18n.global.t("404")} - ${i18n.global.t("mainTitle")}`,
          },
          component: () => import("@/pages/404.vue"),
        },
      ],
    },
  ],
});

router.beforeEach((to, from, next) => {
  document.title = (to.meta.title as string) || `${i18n.global.t("mainTitle")}`;
  // const { $user, $isTypeAdmin } = useUser();
  // const isLoggedIn = Boolean($user.value?.id);
  // const locale = to.params.locale || i18n.global.locale || "";
  // if (to.meta.requiresAdmin && !$isTypeAdmin.value) {
  //   return next({ path: `/` });
  // }
  // if (to.meta.requiresAuth && !isLoggedIn) {
  //   return next({ path: `/auth` });
  // }
  // if (to.meta.guestOnly && isLoggedIn) {
  //   return next({ path: `/${locale}` });
  // }
  next();
});

export default router;
