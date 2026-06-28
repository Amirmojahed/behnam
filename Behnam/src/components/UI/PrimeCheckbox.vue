<script lang="ts" setup>
import Checkbox from "primevue/checkbox";
import "primeicons/primeicons.css";
import { reactive, useAttrs } from "vue";

const attrs = reactive(useAttrs());
</script>

<template>
  <div class="flex items-center gap-2">
    <Checkbox
      :ptOptions="{ mergeSections: true, mergeProps: true }"
      binary
      v-bind="$attrs"
    />
    <!--      <label v-if="attrs.value">{{ attrs.value }}</label>-->
    <label
      v-if="attrs.label"
      :class="{
        'required-input-color': (attrs.label as string).split('')[0] === '*',
      }"
    >
      {{ attrs.label }}</label
    >
  </div>
</template>
<style lang="scss" scoped>
:deep() {
  .p-checkbox-checked .p-checkbox-box {
    border-color: var(--color-primary) !important;
    background: var(--color-primary) !important;
  }
}
</style>
