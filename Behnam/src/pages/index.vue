<script lang="ts" setup>
import ScrollSticky from "@/components/pages/Home/ScrollStiky.vue";
import { project } from "@/data/localData";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

<template>
  <div class="h-full grid grid-cols-6 gap-8">
    <div
      class="absolute top-[calc(50%)] right-0 left-0 h-[50vh] gradient-auto z-[-2] border-t-2 border-primary/50"
    />
    <div class="h-full col-span-2">
      <div class="h-screen sticky -top-100 content-center">
        <h2
          class="content-center relative pb-4 pt-32 z-[1] lg:-top-18 md:whitespace-pre-wrap"
        >
          {{ $t("home.project.title") }}
        </h2>
      </div>

      <section
        v-for="item in project"
        :key="item.nameKey"
        class="relative h-screen"
      >
        <span
          class="sticky top-1/2 z-[-1] -translate-y-1/2 transition-transform duration-150 ease-in whitespace-pre-line text-white-100 text-xl font-bold"
        >
          {{ t(item.nameKey) }}
        </span>
      </section>
    </div>
    <ScrollSticky :data="project" class="col-span-4" />
  </div>
</template>
