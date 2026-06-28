<script lang="ts" setup>
import Toolbar from "primevue/toolbar";
import Logo from "@/components/global/LogoComp.vue";
import { useUser } from "@/composables/useUser";
import UserProfile from "@/components/layouts/Header/Navbar/UserProfile.vue";
import SidebarMobile from "@/components/layouts/Header/SidebarMobile.vue";
import useWindowResize from "@/composables/useResizeMethods.ts";

const { $user } = useUser();
const { isMdDown } = useWindowResize(() => {});

defineOptions({
  inheritAttrs: false,
});
</script>

<template>
  <Toolbar
    :ptOptions="{ mergeSections: true, mergeProps: true }"
    class="!pb-4 bg-info/20"
    v-bind="$attrs"
  >
    <template #start>
      <Logo :hasTxt="false" :size="40" />
    </template>

    <template #center>
      <UserProfile v-if="isMdDown" :user="$user" />
    </template>

    <template #end>
      <UserProfile v-if="!isMdDown" :user="$user" />
      <SidebarMobile v-else />
    </template>
  </Toolbar>
</template>

<style lang="scss" scoped>
.p-toolbar {
  border-radius: 0;
  border: none;
  margin: 0;
  background: linear-gradient(
    136deg,
    var(--token-f5e1724a-4e18-4310-816e-0216036df72d, #b8e6fe) 30%,
    var(--color-info, rgb(0, 188, 255)) 50%
  );
  //mask-image: linear-gradient(
  //  0deg,
  //  rgba(0, 0, 0, 0) 0%,
  //  rgba(0, 0, 0, 0.45) 1%,
  //  rgba(0, 0, 0, 0.7) 2.45%,
  //  rgba(0, 0, 0, 1) 8%
  //);
}
</style>
