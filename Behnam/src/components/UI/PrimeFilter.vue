<script lang="ts" setup>
import PrimeSelect from "@/components/UI/PrimeSelect.vue";
import { onMounted, ref } from "vue";
import { useUser } from "@/composables/useUser";

const { $isTypeAdmin } = useUser();
const props = defineProps({
  data: { type: Object, required: true },
});
const filterItem = ref<any>({
  item: null,
  items: null,
  loading: false,
});

onMounted(() => {
  if (props.data.type === "AGENCY") {
    // getAgencyItems();
  }
});
// const getAgencyItems = async () => {
//   filterItem.value.loading = true;
//   await getAgency({}).then((response: any) => {
//     if (response && response.status === 200)
//       filterItem.value.items = response.data;
//     filterItem.value.items.unshift({ id: "-", name: "All" });
//   });
//   filterItem.value.loading = false;
// };
</script>
<template>
  <PrimeSelect
    v-if="props.data.type === 'AGENCY'"
    v-model="filterItem.item"
    :loading="filterItem.loading"
    :options="filterItem.items"
    :placeholder="props.data.placeholder"
    optionLabel="name"
    optionValue="id"
    showClear
    @update:modelValue="
      $emit('on-change', {
        type: props.data.type,
        item: filterItem.item ? filterItem.item : '-',
      })
    "
  >
  </PrimeSelect>
</template>
