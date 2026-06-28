<script lang="ts" setup>
import LogoComp from "@/components/global/LogoComp.vue";
import PrimeMenu from "@/components/UI/PrimeMenu.vue";
import LangChange from "@/components/global/LangChange.vue";
</script>
<template>
  <div
    class="header w-full fixed top-4 px-4 flex flex-row gap-2 justify-between items-center rounded-base z-10"
  >
    <LogoComp />
    <PrimeMenu />
    <LangChange />
  </div>
</template>
