import { onMounted, onUnmounted, ref, watch } from "vue";

export default function useWindowResize(callback?: (newState: any) => void) {
  const breakPoints = {
    sm: { min: "600px" },
    md: { min: "800px" },
    lg: { min: "1024px" },
    xl: { min: "1280px" },
    xxl: { min: "1920px" },
  };

  const width = ref(
    Math.max(document.documentElement.clientWidth, window.innerWidth || 0),
  );

  const sm = ref(+breakPoints.sm.min.replace("px", ""));
  const md = ref(+breakPoints.md.min.replace("px", ""));
  const lg = ref(+breakPoints.lg.min.replace("px", ""));
  const xl = ref(+breakPoints.xl.min.replace("px", ""));
  const xxl = ref(+breakPoints.xxl.min.replace("px", ""));

  const isSmDown = ref(width.value < sm.value);
  const isMdDown = ref(width.value < md.value);
  const isLgDown = ref(width.value < lg.value);
  const isXlDown = ref(width.value < xl.value);
  const isXxlDown = ref(width.value <= xxl.value);

  function handler() {
    width.value = Math.max(
      document.documentElement.clientWidth,
      window.innerWidth || 0,
    );

    isSmDown.value = width.value < sm.value;
    isMdDown.value = width.value < md.value;
    isLgDown.value = width.value < lg.value;
    isXlDown.value = width.value < xl.value;
    isXxlDown.value = width.value <= xxl.value;
  }

  watch(
    [isSmDown, isMdDown, isLgDown, isXlDown, isXxlDown],
    (newStates, oldStates) => {
      newStates.forEach((newState, index) => {
        if (newState !== oldStates[index]) {
          const stateName = [
            "isSmDown",
            "isMdDown",
            "isLgDown",
            "isXlDown",
            "isXxlDown",
          ][index];
          callback(stateName);
        }
      });
    },
  );

  onMounted(() => window.addEventListener("resize", handler));

  onUnmounted(() => window.removeEventListener("resize", handler));

  return {
    width,
    isSmDown,
    isMdDown,
    isLgDown,
    isXlDown,
    isXxlDown,
  };
}
