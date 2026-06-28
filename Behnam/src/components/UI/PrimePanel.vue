<script lang="ts" setup>
import PrimePanelMenu from "@/components/UI/PrimePanelMenu.vue";
import useWindowResize from "@/composables/useResizeMethods";
import { provide, ref } from "vue";

defineOptions({
  inheritAttrs: false,
});

const handleResizeChange = (state: any) => {
  expand.value = !(
    state === "isLgDown" ||
    state === "isMdDown" ||
    state === "isSmDown"
  );
};
useWindowResize(handleResizeChange);

const { isLgDown, isMdDown } = useWindowResize(() => {});

const expand = ref<boolean>(isMdDown.value || !isLgDown.value);
provide("expand", expand);
</script>

<template>
  <div
    :class="[expand ? 'expand-open w-[260px]' : 'w-[80px]']"
    class="prime-panel flex flex-col relative"
  >
    <header
      :class="expand ? 'flex-row' : 'flex-col text-center'"
      class="w-full items-center flex justify-between rounded-t-xl align-items-center gap-2 p-4 font-bold"
    >
      <FontAwesomeIcon
        v-if="!isMdDown"
        :icon="['fas', 'bars']"
        class="cursor-pointer"
        @click="expand = !expand"
      />
      <p v-if="expand" class="text__sidebar--title">{{ $t("panelName") }}</p>
    </header>

    <PrimePanelMenu :class="expand ? 'p-4' : 'p-4'" />
  </div>
</template>

<style lang="scss" scoped>
.prime-panel {
  overflow: hidden;
  background: linear-gradient(
    136deg,
    var(--token-f5e1724a-4e18-4310-816e-0216036df72d, #b8e6fe) 30%,
    var(--color-info, rgb(0, 188, 255)) 50%
  );
  //backdrop-filter: blur(4px);
  //border: 1px solid var(--color-primary);

  //mask-image: linear-gradient(
  //  to left,
  //  rgba(0, 0, 0, 0) 0%,
  //  rgba(0, 0, 0, 0.45) 1%,
  //  rgba(0, 0, 0, 0.7) 2%,
  //  rgba(0, 0, 0, 1) 4%
  //);
}

.expand-open {
  animation: open 100ms ease;
}

@keyframes open {
  from {
    width: 5rem;
  }
  to {
    width: 16rem;
  }
}
</style>
