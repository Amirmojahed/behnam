<script lang="ts" setup>
import { career, social } from "@/data/localData.js";
import SpeedDial from "primevue/speeddial";
import PrimeButton from "@/components/UI/PrimeButton.vue";
import { splitIconName } from "@/composables/userGeneralMethods.ts";
import useWindowResize from "@/composables/useResizeMethods.ts";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

const { isMdDown } = useWindowResize(() => {});
</script>
<template>
  <div
    class="profile col-span-full row-span-full md:col-span-6 md:row-span-4 group flex flex-col md:flex-row gap-4 rounded-base bg-gradient-animated border-animation overflow-hidden"
    dir="ltr"
  >
    <img
      alt="profile"
      class="md:max-w-70 md:h-auto! h-full absolute top-0 bottom-0 -left-60 md:relative md:left-auto md:top-auto rounded-base opacity-15 object-cover mask-base group-hover:opacity-90 duration-1000"
      src="~@/assets/profile.jpg"
    />
    <section class="w-full flex flex-col gap-4 z-9 p-4">
      <span class="multi-color text-3xl font-bold border-b-gradient">
        Behnam Amirmojahed
      </span>
      <template class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="item in career"
          :key="item.title"
          class="flex flex-col gap-1"
        >
          <h3>{{ item.title }}</h3>
          <p v-for="desc in item.items" :key="desc" class="text-xs">
            {{ desc }}
          </p>
        </div>
      </template>
      <SpeedDial
        :model="social"
        :transitionDelay="80"
        class="w-40"
        direction="down"
        pt:menuitem="m-2"
      >
        <template #button="{ toggleCallback }">
          <PrimeButton
            class="w-full"
            color="primary"
            label="Contact"
            variant="outlined"
            @click="toggleCallback"
          />
        </template>
        <template #item="{ item }">
          <a
            :href="item.link"
            class="w-full flex gap-4 md:gap-1 items-center text-black-600 hover:text-primary font-bold"
            target="_blank"
          >
            <font-awesome-icon
              :icon="splitIconName(item.icon)"
              class="text-2xl"
            />
            <span v-if="isMdDown">{{ item.value }}</span>
          </a>
        </template>
      </SpeedDial>
    </section>
  </div>
</template>
<style lang="scss" scoped>
.profile {
  font-family: "Inter", sans-serif;
}
.p-speeddial-item,
.p-speeddial-list {
  width: 100%;
}

:deep(.p-speeddial-list) {
  padding-top: 1rem;
  gap: 1rem !important;

  @media (min-width: 800px) {
    flex-direction: row !important;
  }
}
</style>
