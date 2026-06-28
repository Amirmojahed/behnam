<script lang="ts" setup>
import InputText from "primevue/inputtext";
import FloatLabel from "primevue/floatlabel";
import { computed, reactive, ref, useAttrs } from "vue";

const attrs = reactive(useAttrs());
const isFocused = ref(false);

const isInvalid = computed(() => {
  return !!attrs.required;
});
const inputId = computed(() => {
  return (attrs.label as string)?.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
});
</script>

<template>
  <FloatLabel variant="on">
    <label
      v-if="attrs.label"
      :class="{
        'required-input-color':
          (attrs.label as string).split('')[0] === '*' &&
          !isFocused &&
          !attrs.modelValue,
      }"
      :for="inputId"
      class="text-sm"
    >
      {{ attrs.label }}
    </label>
    <InputText
      :id="inputId"
      :invalid="isInvalid"
      :ptOptions="{ mergeSections: true, mergeProps: true }"
      v-bind="$attrs"
      @blur="isFocused = false"
      @focus="isFocused = true"
    />

    <span
      v-if="attrs.required"
      class="absolute bottom-[-12px] right-2 text-danger text-[10px] px-1"
    >
      {{ attrs.required }}
    </span>
  </FloatLabel>
</template>
