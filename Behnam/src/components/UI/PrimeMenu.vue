<script lang="ts" setup>
import Menu from "primevue/menu";
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { header_data } from "@/data/header_data";
import useWindowResize from "@/composables/useResizeMethods.ts";

const { t } = useI18n();
const { menuItems } = header_data();
const { isMdDown } = useWindowResize();
const menu = ref();

const onToggle = (event: any) => {
  menu.value.toggle(event);
};
</script>

<template>
  <div
    aria-controls="overlay_menu"
    aria-haspopup="true"
    class="menu w-full h-15 min-w-15 md:w-72 flex gap-2 items-center backdrop-blur-lg justify-center bg-linear-to-r from-primary/40 to-secondary/40 rounded-2xl text-xl py-4 cursor-pointer"
    @click="onToggle"
  >
    <FaIcon :icon="['fas', menu?.overlayVisible ? 'xmark' : 'bars']" />

    <span v-if="!isMdDown">
      {{ menu?.overlayVisible ? t("close") : t("menu.title") }}
    </span>
  </div>
  <Menu
    id="overlay_menu"
    ref="menu"
    :model="menuItems"
    :popup="true"
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    class="p-2 gap-4"
    v-bind="$attrs"
  >
    <template #item="{ item, props }">
      <router-link
        v-if="item.link"
        v-slot="{ href, isExactActive }"
        :to="item.link"
        class="p-2 cursor-pointer block no-underline text-xl"
        custom
      >
        <a
          :class="{
            'text-primary font-bold': isExactActive,
            'text-secondary': !isExactActive,
          }"
          :href="href"
        >
          {{ item.title }}
        </a>
      </router-link>

      <div v-else class="px-2 cursor-pointer" v-bind="props.action">
        {{ item.title }}
      </div>
    </template>
  </Menu>
</template>
<style lang="scss">
.p-menu {
  border-color: var(--color-primary);
}

.p-menu-overlay {
  padding: 1rem;
  margin-top: 8px;
  border: none !important;
  background: transparent !important;
  backdrop-filter: blur(16px);
}

.p-menu-item.p-focus .p-menu-item-content {
  color: var(--color-secondary);
}

.p-menu-item:not(.p-disabled) .p-menu-item-content:hover {
  color: var(--color-primary);
}

.p-menu-item-content {
  background: transparent !important;
  color: var(--color-secondary);
  padding: 2px 0;
}
</style>
