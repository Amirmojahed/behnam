<script lang="ts" setup>
import { sidebarMenu } from "@/data/sidebarItems";
import PanelMenu from "primevue/panelmenu";
import { inject, ref } from "vue";
import { useRouter } from "vue-router";
import useWindowResize from "@/composables/useResizeMethods.ts";
import { splitIconName } from "@/composables/userGeneralMethods.ts";

const { isMdDown } = useWindowResize(() => {});

defineOptions({
  inheritAttrs: false,
});
const router = useRouter();
const drawer = ref<any>(inject("drawer"));
const expand = ref<any>(inject("expand"));

const onClickMenu = () => {
  drawer.value = false;
};
</script>

<template>
  <PanelMenu
    :model="sidebarMenu.filter((item) => item.enable)"
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    v-bind="$attrs"
    @click="onClickMenu"
  >
    <template #item="{ item }">
      <router-link
        v-if="item.link"
        :class="{
          'bg-primary/70':
            router.currentRoute.value.fullPath.split('/')[1] ===
            item.link.split('/')[1],
        }"
        :to="item.link"
        class="flex gap-2 items-center no-underline !font-bold p-3 rounded-xl !text-white"
        @click="drawer = false"
      >
        <font-awesome-icon :icon="splitIconName(item.icon)" />
        <span v-if="isMdDown" class="text-animation text-xl">
          {{ item.label }}
        </span>
        <span v-else-if="expand" class="text-animation">
          {{ item.label }}
        </span>
      </router-link>
      <router-link
        v-else
        :class="{
          '!bg-white-100 rounded':
            router.currentRoute.value.fullPath.startsWith('/' + `${item.id}`),
        }"
        class="flex items-center text-color justify-between no-underline p-1"
        to="#"
      >
        <div class="flex items-center gap-2">
          <font-awesome-icon :icon="splitIconName(item.icon)" />
          <p class="text-animation">{{ item.label }}</p>
        </div>
        <i v-if="item.items" class="pi pi-angle-down text-animation" />
        <i v-if="item.items" class="pi pi-angle-down" />
      </router-link>
    </template>
  </PanelMenu>
</template>

<style lang="scss" scoped>
:deep() {
  .p-panelmenu-panel {
    //background: transparent;
    color: var(--color-white-100) !important;
    border-style: none;
    padding: 0;

    &:hover {
      border: 1px solid var(--color-primary) !important;
      border-radius: 14px;
      background: transparent;
    }
  }

  .p-panelmenu-header:not(.p-disabled) .p-panelmenu-header-content:hover {
    background: transparent;
    color: var(--color-black-900) !important;
  }
}

.text-animation {
  animation: showText 0.7s linear;
}

@keyframes showText {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
<style lang="scss">
.p-panelmenu-panel {
  margin: 4px 0;
  background: transparent !important;
}

.p-panelmenu {
  display: flex;
  flex-direction: column !important;
  gap: 4px;
}
</style>
