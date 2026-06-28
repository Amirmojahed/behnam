<script lang="ts" setup>
import InputMask from "primevue/inputmask";
import { reactive, useAttrs } from "vue";

const attrs = reactive(useAttrs());

defineProps({
  width: { type: String, default: "100%" },
  height: { type: String, default: "48px" },
  right: { type: Boolean, default: false },
  icon: { type: String, default: "" },
});

const preset = {
  root: ({ attrs }: { attrs: any }) => ({
    class: [
      "w-full  ",
      { "text-base": attrs.small },
      { "text-xl": !attrs.small },
    ],
  }),
};
</script>

<template>
  <div class="input-phone flex flex-col gap-1">
    <label
      v-if="attrs.label"
      :class="{
        'required-input-color': (attrs.label as string).split('')[0] === '*',
      }"
      class="required"
      >{{ attrs.label }}</label
    >
    <InputMask
      :pt="preset"
      :ptOptions="{ mergeSections: true, mergeProps: true }"
      v-bind="$attrs"
    />
  </div>
</template>
