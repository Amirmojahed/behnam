<script setup>
import Password from "primevue/password";
</script>

<template>
  <Password
    :feedback="false"
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    toggle-mask
    v-bind="$attrs"
  >
  </Password>
</template>
