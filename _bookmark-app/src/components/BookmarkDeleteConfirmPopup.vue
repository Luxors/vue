<script setup lang="ts">
import BaseButton from '@/components/BaseButton.vue';
import BasePopup from './BasePopup.vue';

const { isPopupConfirmVisible } = defineProps<{
  isPopupConfirmVisible: boolean;
}>();

const emit = defineEmits<{
  (e: 'confirm'): void;
  (e: 'cancel'): void;
}>();
</script>

<template>
  <BasePopup :is-popup-visible="isPopupConfirmVisible" text="Delete bookmark?">
    <div class="popup-confirm__actions">
      <BaseButton label="Confirm" @click="emit('confirm')" />
      <BaseButton label="Cancel" @click="emit('cancel')" />
    </div>
  </BasePopup>
</template>

<style scoped>
.popup {
  padding: 1.25rem;
  min-width: 21.875rem;
  background-color: var(--color-bg);
  border-radius: 1.25rem;
}

.popup-confirm__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}
</style>
