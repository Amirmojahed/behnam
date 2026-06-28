<script lang="ts" setup>
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import "primeicons/primeicons.css";

import ProgressSpinner from "primevue/progressspinner";
import PrimeBreadcrumb from "@/components/UI/PrimeBreadcrumb.vue";
import ConfirmModal from "@/components/global/Modals/ConfirmModal.vue";
// import isSmDown from '@/composables/resizeMethods'
import { onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import useWindowResize from "@/composables/useResizeMethods.ts";
import PrimeInputText from "@/components/UI/PrimeInputText.vue";
import PrimeButton from "@/components/UI/PrimeButton.vue";
import { splitIconName } from "@/composables/userGeneralMethods";
import PrimeFilter from "@/components/UI/PrimeFilter.vue";

const { isSmDown } = useWindowResize(() => {});
const emit = defineEmits(["onClickBtn", "onClickAction", "onSearch"]);
const { t, tm } = useI18n();

defineOptions({
  inheritAttrs: false,
});
const props = defineProps({
  width: { default: "100%" },
  columns: { type: Array, required: true },
  tableTitle: { required: true },
  breadCrumb: { required: true },
  labelBtn: { required: false },
  filters: { required: false },
  labelDetail: { type: String, required: false },
  loadingActions: { type: Boolean, default: false },
  hasAdd: { type: Boolean, default: true },
  hasSearch: { type: Boolean, default: false },
  hasFilterCol: { type: Boolean, default: true },
});

const query = ref("");
const selectedItem = ref<any>(null);
const statusConfirmModal = ref(false);
const selectedColumns = ref<any>([]);
const filterItems = ref<any>([]);
const selectedMulti = ref([]);

watch(query, (newValue) => {
  setTimeout(() => {
    emit("onSearch", newValue);
  }, 500);
});
onMounted(() => {
  selectedColumns.value = [...props.columns];
  filterItems.value = [...props.columns];
  selectedMulti.value = selectedColumns.value.filter((item: any) => !item.fix);
});
const onToggle = (val: any) => {
  selectedColumns.value = filterItems.value.filter((col: any) =>
    val.includes(col),
  );
  selectedColumns.value.unshift.apply(
    selectedColumns.value,
    props.columns.filter((item: any) => item.fix),
  );
};
const onClickBtn = (label: any) => emit("onClickBtn", label);

const onAction = (value: any) => {
  emit("onClickAction", value);
};

const onConfirm = (item: any, data: any) => {
  selectedItem.value = {
    title: item.name,
    type: item.type,
    message: item.message,
    object: data,
  };
  statusConfirmModal.value = true;
};

const onChange = (items: any) => emit("onClickAction", items);
</script>

<template>
  <DataTable :show-headers="!isSmDown" v-bind="$attrs">
    <template #header>
      <div class="table-header grid grid-cols-2 md:grid-cols-4 gap-2">
        <PrimeBreadcrumb :model="breadCrumb" class="col-span-2 lg:col-span-1" />

        <PrimeInputText
          v-if="props.hasSearch"
          v-model="query"
          :placeholder="t('search')"
          class="md:col-start-3 md:row-start-1"
          icon="pi pi-search"
        />
        <PrimeButton
          v-if="props.hasAdd"
          :class="isSmDown && 'w-full'"
          :label="labelBtn"
          class="md:col-start-4 md:row-start-1"
          @click="onClickBtn('ADD')"
        />
        <template v-for="item in filters">
          <PrimeFilter
            :data="item"
            class="sm:col-start-4 lg:col-start-auto"
            @on-change="onChange"
          />
        </template>
        <!--        <div-->
        <!--          class="table-header__filter grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-4"-->
        <!--        >-->
        <!--          <PrimeMultiSelect-->
        <!--            v-if="props.hasFilterCol"-->
        <!--            v-model="selectedMulti"-->
        <!--            :options="props.columns.filter((item: any) => !item.fix)"-->
        <!--            :placeholder="$t('selectColumn')"-->
        <!--            :showToggleAll="false"-->
        <!--            display="chip"-->
        <!--            optionDisabled="fix"-->
        <!--            optionLabel="header"-->
        <!--            showClear-->
        <!--            @update:modelValue="onToggle"-->
        <!--          />-->
        <!--        </div>-->
      </div>
    </template>
    <template #loading>
      <ProgressSpinner />
    </template>

    <template #empty> {{ $t("noFound") }}</template>
    <!--        <Column expander />-->
    <Column
      v-for="(col, index) in selectedColumns"
      :key="index"
      :class="{
        '!border-0 !border-b-2 !border-solid !border-light-white-400 dark:!border-black-white-400':
          isSmDown && index + 1 === selectedColumns.length,
      }"
      :field="col.field"
      :header="col.header"
      class="flex sm:table-cell"
    >
      <template #body="{ data }">
        <div v-if="isSmDown" class="font-bold pe-4">{{ col.header }}:</div>
        <img
          v-if="col.type === 'IMAGE'"
          :alt="data[col.field]"
          :src="data[col.field]"
          class="w-12 h-12 border border-solid border-light-black-100 dark:border-dark-black-100 rounded-full"
        />
        <FontAwesomeIcon
          v-else-if="
            col.type === 'ICON_AWESOME' &&
            data[col.field] &&
            data[col.field].search('/') !== -1
          "
          :icon="splitIconName(data[col.field])"
        />
        <i v-else-if="col.type === 'ICON_AWESOME'" :class="data[col.field]" />

        <div v-else-if="col.type === 'BOOLEAN'">
          {{ data[col.field] ? $t("yes") : $t("no") }}
        </div>

        <PrimeButton
          v-for="item in col.items"
          v-else-if="col.type === 'ACTIONS'"
          :key="item.name"
          v-tooltip.top="{
            value: item.name,
            showDelay: 100,
            hideDelay: 50,
          }"
          :disabled="item.disable"
          :icon="item.icon"
          :loading="props.loadingActions"
          text
          @click.stop="
            item.type === 'DELETE'
              ? onConfirm(item, data)
              : onAction({ item, type: item.type, data: data })
          "
        />
        <div v-else-if="!data[col.field]">---</div>
        <div v-else>
          {{ data[col.field] }}
        </div>
      </template>
    </Column>
  </DataTable>
  <ConfirmModal
    v-if="statusConfirmModal"
    v-model="statusConfirmModal"
    :value="selectedItem"
    @on-confirm="onAction(selectedItem)"
  />
</template>

<style lang="scss" scoped>
:deep() {
  .p-overlay-mask {
    background: transparent;
  }

  .p-datatable-tbody > tr > td {
    align-items: center;
  }

  td,
  th {
    padding: 4px !important;
    text-align: right;
  }

  .p-paginator-page.p-paginator-page-selected {
    background-color: rgba(#243b96, 0.4);
    color: var(--color-primary);
  }

  .p-datatable-header {
    padding: 1rem;
  }

  .p-datatable-header-cell {
    padding: 8px 0 !important;
  }

  .p-breadcrumb {
    padding: 0;
    align-content: center;
  }
}
</style>
