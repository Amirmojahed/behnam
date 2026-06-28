<script lang="ts" setup>
import RadioButton from "primevue/radiobutton";

const props = defineProps(["label"]);
defineOptions({
  inheritAttrs: false,
});
</script>

<template>
  <div :class="{ 'flex items-center gap-2': props.label }">
    <RadioButton
      :ptOptions="{ mergeSections: true, mergeProps: true }"
      binary
      v-bind="$attrs"
    />
    <label v-if="props.label">{{ props.label }}</label>
  </div>
</template>
<style lang="scss" scoped>
:deep() {
  .p-radiobutton-checked .p-radiobutton-box {
    border-color: var(--color-primary) !important;
    background-color: var(--color-primary) !important;
  }
}
</style>
