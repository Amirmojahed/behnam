<script lang="ts" setup>
import ProgressBar from "primevue/progressbar";
</script>

<template>
  <ProgressBar
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    mode="indeterminate"
    style="height: 6px"
    v-bind="$attrs"
  />
</template>
<style lang="scss" scoped>
.p-progressbar {
  background: transparent;
}
</style>
<style lang="scss">
.p-progressbar-value {
  background: var(--color-primary) !important;
}
</style>
