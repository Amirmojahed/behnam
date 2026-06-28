<template>
  <div
    class="lang-change hover:bg-primary/40 cursor-pointer w-fit px-4 h-15 flex justify-between gap-4 items-center text-xl font-bold backdrop-blur-lg bg-linear-to-r from-primary/40 to-secondary/40 rounded-2xl"
    @click="toggleLang"
  >
    {{ currentLang === "fa" ? "En" : "Fa" }}
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from "vue-i18n";
import { computed } from "vue";

const { locale } = useI18n();

const currentLang = computed(() => locale.value);

function toggleLang() {
  locale.value = locale.value === "fa" ? "en" : "fa";
  localStorage.setItem("lang", locale.value);
  localStorage.setItem("locale", locale.value);
  document.documentElement.dir = locale.value === "fa" ? "rtl" : "ltr";
  document.documentElement.lang = locale.value;
}
</script>
