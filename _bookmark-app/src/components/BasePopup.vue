<script setup lang="ts">
const { isPopupVisible, text } = defineProps<{
  isPopupVisible: boolean;
  text?: string;
}>();
</script>

<template>
  <Transition name="fade">
    <Teleport to="body">
      <div v-if="isPopupVisible" class="backdroop">
        <div class="popup">
          <p v-if="text" class="popup__text">{{ text }}</p>
          <slot />
        </div>
      </div>
    </Teleport>
  </Transition>
</template>

<style scoped>
.backdroop {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: var(--color-disabled);
}

.popup {
  padding: 1.25rem;
  min-width: 21.875rem;
  background-color: var(--color-bg);
  border-radius: 1.25rem;
}

.popup__text {
  margin-bottom: 1.25rem;
  font-size: 1.5rem;
  text-align: center;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
</style>
