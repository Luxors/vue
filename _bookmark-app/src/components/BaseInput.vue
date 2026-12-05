<script setup lang="ts">
import { useTemplateRef, onMounted } from 'vue';

const data = defineModel<string>();

const { isFocused = false } = defineProps<{ isFocused?: boolean }>();

const input = useTemplateRef<HTMLInputElement | null>('input');

onMounted(() => {
  if (isFocused && input.value) {
    input.value.focus();
  }
});
</script>

<template>
  <input ref="input" v-model="data" type="text" class="base-input" />
</template>

<style scoped>
.base-input {
  font-size: 1.5rem;
  color: var(--color-fg);
  border: none;
  border-bottom: 1px solid var(--color-fg);
  outline: none;
}

.base-input::placeholder {
  color: var(--color-disabled);
}

.base-input:focus {
  border-bottom: 1px solid blue;
}
</style>
