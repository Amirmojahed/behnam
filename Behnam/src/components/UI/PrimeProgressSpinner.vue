<script lang="ts" setup>
import ProgressSpinner from "primevue/progressspinner";
</script>

<template>
  <ProgressSpinner
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    v-bind="$attrs"
  />
</template>
