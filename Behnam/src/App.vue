<script lang="ts" setup>
import { RouterView } from "vue-router";
import type { Component } from "vue";
import { provide, shallowRef } from "vue";
import router from "@/router";
import DefaultLayout from "@/layouts/DefaultLayout.vue";

const layouts: Record<string, Component> = {
  DefaultLayout,
};

const layout = shallowRef<Component | string>("div");
const current = router.currentRoute.value;
layout.value =
  layouts[(current.meta.layout as string) ?? "DefaultLayout"] || "div";

router.afterEach((to) => {
  const layoutKey = (to.meta.layout as string) ?? "DefaultLayout";
  layout.value = layouts[layoutKey] || "div";
  document.title = (to.meta.title as string) || "My App";
});

provide("app:layout", layout);
</script>

<template>
  <component :is="layout || 'div'">
    <RouterView />
  </component>
</template>
