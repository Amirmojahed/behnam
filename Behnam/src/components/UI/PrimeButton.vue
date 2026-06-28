<script lang="ts" setup>
import Button from "primevue/button";

defineOptions({
  inheritAttrs: false,
});
</script>

<template>
  <Button
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    v-bind="$attrs"
  />
</template>
