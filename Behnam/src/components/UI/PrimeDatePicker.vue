<script lang="ts" setup>
import { computed, ref, useAttrs } from "vue";
import FloatLabel from "primevue/floatlabel";
import DatePicker from "primevue/datepicker";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

const isFocused = ref(false);
const attrs = useAttrs();

const model = defineModel<string | null>();

const innerValue = computed<Date | null>({
  get() {
    if (!model.value) return null;
    if (attrs.timeOnly) {
      const [hour, minute] = (model.value as string).split(":");
      const d = new Date();
      d.setHours(Number(hour), Number(minute));
      return d;
    }

    return new Date(model.value as string);
  },
  set(val) {
    if (!val) {
      model.value = null;
      return;
    }

    if (attrs.timeOnly) {
      model.value = val.toLocaleTimeString("en-CA", {
        timeZone: "Asia/Tehran",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      });
    } else {
      const item = val.toLocaleDateString("en-CA", {
        timeZone: "Asia/Tehran",
      });
      const [yyyy, mm, dd] = item.split("-");
      model.value = `${yyyy}-${mm}-${dd}`;
    }
  },
});

const isInvalid = computed(() => !!attrs.required);
</script>

<template>
  <FloatLabel class="date-picker w-full flex flex-col gap-1" variant="on">
    <DatePicker
      :id="attrs.label"
      v-model="innerValue"
      :invalid="isInvalid"
      class="w-full"
      dateFormat="yy-mm-dd"
      iconDisplay="input"
      showIcon
      v-bind="$attrs"
      @blur="isFocused = false"
      @focus="isFocused = true"
    >
      <template #inputicon="slotProps">
        <FontAwesomeIcon
          :icon="['fas', attrs.timeOnly ? 'clock' : 'calendar']"
          @click="slotProps.clickCallback"
        />
      </template>
    </DatePicker>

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
