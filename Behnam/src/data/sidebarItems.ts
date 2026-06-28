import { computed } from "vue";
import i18n from "@/plugins/i18n";
import { useUser } from "@/composables/useUser.ts";

const { $isTypeAdmin } = useUser();

export const sidebarMenu = computed(() => [
  {
    label: i18n.global.t("dashboard.title"),
    icon: "fas/table-columns",
    link: "/",
    enable: true,
  },
  {
    label: i18n.global.t("yacht.title"),
    icon: "fas/user",
    link: "/yacht",
    enable: true,
  },
  {
    label: i18n.global.t("addon.title"),
    icon: "fas/list-check",
    link: "/addon",
    enable: $isTypeAdmin.value,
  },
  {
    label: i18n.global.t("property.title"),
    icon: "fas/bars-progress",
    link: "/property",
    enable: $isTypeAdmin.value,
  },
]);
