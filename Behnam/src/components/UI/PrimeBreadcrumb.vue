<script lang="ts" setup>
import Breadcrumb from "primevue/breadcrumb";

defineOptions({
  inheritAttrs: false,
});
</script>

<template>
  <breadcrumb
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    class="gap-1"
    v-bind="$attrs"
  >
    <template #separator><i class="pi pi-chevron-right" /></template>

    <template #item="{ item, props }">
      <router-link
        v-if="item.route"
        v-slot="{ href, navigate }"
        :to="item.route"
        custom
      >
        <a :href="href" v-bind="props.action" @click="navigate">
          <i
            v-if="item.icon"
            :class="[item.icon, 'text-color']"
            class="text-black-900"
          />
          <span class="text-black-700 whitespace-nowrap">{{ item.label }}</span>
        </a>
      </router-link>
      <a v-else :href="item.url" :target="item.target" v-bind="props.action">
        <span class="text-black-900 font-bold whitespace-nowrap">
          {{ item.label }}
        </span>
      </a>
    </template>
  </breadcrumb>
</template>
<style lang="scss" scoped>
:deep {
  .p-breadcrumb {
    &-list {
      flex-wrap: wrap;
    }
  }
}

.p-breadcrumb {
  padding: 8px;

  &-list {
    gap: 2px;
  }
}
</style>
