<script lang="ts" setup>
import { useI18n } from "vue-i18n";
import PrimeDialog from "@/components/UI/PrimeDialog.vue";
import PrimeButton from "@/components/UI/PrimeButton.vue";

const props = defineProps({
  value: { type: Object, required: true },
});

const emit = defineEmits(["onClickBtn", "onClickAction", "on-confirm"]);
const { t } = useI18n();
const showModal = defineModel();

const onCancel = () => (showModal.value = false);
const onConfirm = () => {
  emit("on-confirm");
  showModal.value = false;
};
</script>

<template>
  <PrimeDialog
    v-model:visible="showModal"
    :header="props.value.title"
    block-scroll
    class="!min-h-10"
    closable
    dismissableMask
    modal
    position="center"
  >
    <p>
      {{ props.value.message }}
    </p>
    <section class="category-modify flex gap-4 justify-end mt-4">
      <PrimeButton :label="t('cancel')" outlined @click="onCancel" />
      <PrimeButton :label="t('ok')" @click="onConfirm" />
    </section>
  </PrimeDialog>
</template>
