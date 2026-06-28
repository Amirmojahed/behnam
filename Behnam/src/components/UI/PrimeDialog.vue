<script lang="ts" setup>
import Dialog from "primevue/dialog";

defineProps({});
defineOptions({
  inheritAttrs: false,
});

const preset = {
  root: ({ state, props }: { state: any; props: any }) => ({
    class: ["!rounded-none min-h-full md:w-[34rem] w-full !m-0"],
  }),
};
</script>

<template>
  <Dialog
    :pt="preset"
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    v-bind="$attrs"
  >
    <slot />
  </Dialog>
</template>
<style lang="scss" scoped>
.p-dialog-top .p-dialog,
.p-dialog-bottom .p-dialog,
.p-dialog-left .p-dialog,
.p-dialog-right .p-dialog,
.p-dialog-topleft .p-dialog,
.p-dialog-topright .p-dialog,
.p-dialog-bottomleft .p-dialog,
.p-dialog-bottomright .p-dialog {
  margin: 0;
  border-radius: 0 !important;

  .p-dialog-header-icons {
    width: auto;
    display: flex;
    justify-content: space-between;
    flex-direction: row-reverse;
  }
}
</style>
