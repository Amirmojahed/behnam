<script lang="ts" setup>
import { ref } from "vue";
import SpeedDial from "primevue/speeddial";
import PrimeButton from "@/components/UI/PrimeButton.vue";

const items = ref([
  {
    label: "Project",
    icon: "/src/assets/home/project.webp",
  },
  {
    label: "Contact",
    icon: "/src/assets/home/contact.webp",
  },
  {
    label: "Project",
    icon: "/src/assets/home/project.webp",
  },
  {
    label: "Contact",
    icon: "/src/assets/home/contact.webp",
  },
  {
    label: "Project",
    icon: "/src/assets/home/project.webp",
  },
  {
    label: "Contact",
    icon: "/src/assets/home/contact.webp",
  },
  {
    label: "Project",
    icon: "/src/assets/home/project.webp",
  },
]);
</script>
<template>
  <div class="col-span-12 row-span-12">
    <SpeedDial
      :model="items"
      :style="{
        position: 'absolute',
        right: '1rem',
        bottom: '1rem',
      }"
      direction="down"
      mask
    >
      <template #button="{ toggleCallback }">
        <PrimeButton label="Project" outlined @click="toggleCallback">
        </PrimeButton>
      </template>
      <template #item="{ item, toggleCallback }">
        <div
          class="w-20 h-20 flex flex-col items-center justify-between border border-primary gap-1 rounded-xl cursor-pointer overflow-hidden"
          @click="toggleCallback"
        >
          <img
            :alt="String(item.label)"
            :src="item.icon"
            class="w-full h-full"
          />
          <span class="text-sm">
            {{ item.label }}
          </span>
        </div>
      </template>
    </SpeedDial>
  </div>
</template>
