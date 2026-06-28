import { computed } from "vue";
import { useI18n } from "vue-i18n";

export const header_data = () => {
  const { t } = useI18n();

  const menuItems = computed(() => [
    { title: t("menu.portfolio"), link: "/" },
    { title: t("menu.expertise"), link: "/expertise" },
  ]);

  return { menuItems };
};
