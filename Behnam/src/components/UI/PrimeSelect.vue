<script lang="ts" setup>
import Select from "primevue/select";
import { computed, reactive, ref, useAttrs } from "vue";
import FloatLabel from "primevue/floatlabel";

const attrs = reactive<any>(useAttrs());
const isFocused = ref(false);

const isInvalid = computed(() => {
  return !!attrs.required;
});
</script>

<template>
  <FloatLabel variant="on">
    <Select
      :id="attrs.label"
      :invalid="isInvalid"
      v-bind="$attrs"
      @blur="isFocused = false"
      @focus="isFocused = true"
    />
    <label :for="attrs.label as string" class="text-sm">
      {{ attrs.label }}
    </label>
    <span
      v-if="attrs.required"
      class="absolute bottom-[-12px] right-2 text-danger text-[10px] px-1"
    >
      {{ attrs.required }}
    </span>
  </FloatLabel>
</template>
