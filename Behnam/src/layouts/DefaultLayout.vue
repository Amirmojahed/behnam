<script lang="ts" setup>
import Navbar from "@/components/layouts/Navbar.vue";
import { provide, ref } from "vue";

const contentLayout = ref(null);

provide("scrollLayout", contentLayout);
</script>

<template>
  <div class="default-layout w-full h-screen">
    <Navbar />
    <div
      ref="contentLayout"
      class="default-layout--content w-full h-full p-4 pt-22 overflow-auto"
    >
      <slot />
    </div>
  </div>
</template>
