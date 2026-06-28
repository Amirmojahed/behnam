import { onMounted, ref } from "vue";

export default function useCssResponsive() {
  const isMobile = ref(false);

  const checkCssVariable = () => {
    isMobile.value =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--is-mobile")
        .trim() === "sm";
  };

  onMounted(() => {
    window.addEventListener("resize", checkCssVariable);
    checkCssVariable();
  });
  return { isMobile };
}
