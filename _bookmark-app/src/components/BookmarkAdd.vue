<script setup lang="ts">
import { ref } from 'vue';

import { useBookmarkStore } from '@/stores/bookmark.store';

import IconCheck from '@/components/IconCheck.vue';
import IconPlus from '@/components/IconPlus.vue';
import BaseInput from '@/components/BaseInput.vue';
import BaseButton from '@/components/BaseButton.vue';

const { category_id } = defineProps<{ category_id: number }>();

const bookmarkStore = useBookmarkStore();

const isAddingVisible = ref(false);
const newBookmarkTitle = ref('');

function toggleAddingVisible() {
  isAddingVisible.value = !isAddingVisible.value;
}

function addBookmark() {
  if (!newBookmarkTitle.value) return;
  bookmarkStore.addBookmark(newBookmarkTitle.value, category_id);
  newBookmarkTitle.value = '';
  toggleAddingVisible();
}
</script>

<template>
  <article class="bookmark-add">
    <div class="bookmark-add__inner">
      <div v-show="isAddingVisible" class="bookmark-add__form">
        <BaseInput v-model="newBookmarkTitle" placeholder="Bookmark title" is-focused />
        <BaseButton @click="addBookmark()">
          <template #icon>
            <IconCheck />
          </template>
        </BaseButton>
      </div>
      <BaseButton @click="toggleAddingVisible">
        <template #icon>
          <IconPlus />
        </template>
      </BaseButton>
    </div>
  </article>
</template>

<style scoped>
.bookmark-add {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background-color: var(--color-bg);
  border: 1px dashed var(--color-disabled);
  border-radius: 1.875rem;
}

.bookmark-add__inner {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
}

.bookmark-add__form {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  gap: 0.5rem;
}

.bookmark-add__form .base-input {
  flex: 1;
  width: 1px;
}
</style>
