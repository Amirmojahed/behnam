<script lang="ts" setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { localePath } from "@/composables/useTranslation";

const router = useRouter();
onMounted(() => {
  setTimeout(() => {
    router.push(localePath("/"));
  }, 1000);
});
</script>

<template>
  <h1>{{ $t("notFound") }}</h1>
</template>
