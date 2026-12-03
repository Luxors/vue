<script setup lang="ts">
const { option } = defineProps<{ option: string }>();

const emit = defineEmits<{
  (e: 'sort', option: string): void;
}>();

const SORT_OPTIONS = [
  { option: 'date', name: 'By date' },
  { option: 'title', name: 'By title' },
];
</script>

<template>
  <div class="bookmark-sort">
    <button
      v-for="item in SORT_OPTIONS"
      :key="item.option"
      type="button"
      class="bookmark-sort__item"
      :class="option === item.option ? 'bookmark-sort__item--active' : ''"
      @click="emit('sort', item.option)"
    >
      {{ item.name }}
    </button>
  </div>
</template>

<style scoped>
.bookmark-sort {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  margin-bottom: 2rem;
}

.bookmark-sort__item {
  padding-inline: 0;
  font-size: 1rem;
  color: var(--color-disabled);
  background-color: transparent;
  border: none;
  cursor: pointer;
}

.bookmark-sort__item--active {
  color: var(--color-fg);
  font-weight: 700;
  border-bottom: 2px solid var(--color-fg);
}
</style>
