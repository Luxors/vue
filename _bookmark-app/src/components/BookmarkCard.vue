<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import type { Bookmark } from '@/types';

import { useBookmarkStore } from '@/stores/bookmark.store';

import defaultBookmarkImage from '@/assets/images/bookmark.jpg';

import IconTrash from '@/components/IconTrash.vue';
import IconLink from '@/components/IconLink.vue';
import BaseButton from '@/components/BaseButton.vue';
import BookmarkDeleteConfirmPopup from '@/components/BookmarkDeleteConfirmPopup.vue';

const { id, category_id, title, image } = defineProps<Bookmark>();

const route = useRoute();
const router = useRouter();
const bookmarkStore = useBookmarkStore();

const isConfirmVisible = ref(false);

const bookmarkRoute = computed(() => {
  const category = typeof route.params.alias === 'string' ? route.params.alias : '';
  return category ? { name: 'bookmark', params: { category, bookmark: id } } : null;
});

function toggleConfirmVisible() {
  isConfirmVisible.value = !isConfirmVisible.value;
}

function openBookmark() {
  if (!bookmarkRoute.value) return;
  router.push(bookmarkRoute.value);
}

function deleteBookmark() {
  bookmarkStore.deleteBookmark(id, category_id);
  isConfirmVisible.value = false;
}
</script>

<template>
  <article class="bookmark-card">
    <img :src="image || defaultBookmarkImage" :alt="title" class="bookmark-card__image" />
    <h4 class="bookmark-card__title">{{ title }}</h4>
    <footer class="bookmark-card__footer">
      <BaseButton bordered @click="toggleConfirmVisible">
        <template #icon>
          <IconTrash />
        </template>
      </BaseButton>
      <BaseButton bordered @click="openBookmark">
        <template #icon>
          <IconLink />
        </template>
      </BaseButton>
    </footer>
  </article>
  <BookmarkDeleteConfirmPopup
    :is-popup-confirm-visible="isConfirmVisible"
    text="Delete bookmark?"
    @confirm="deleteBookmark"
    @cancel="toggleConfirmVisible"
  />
</template>

<style scoped>
.bookmark-card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.25rem;
  background-color: var(--color-fg);
  border-radius: 1.875rem;
}

.bookmark-card__image {
  min-height: 10rem;
  object-fit: cover;
  border-radius: 1.25rem;
}

.bookmark-card__title {
  color: var(--color-bg);
  font-weight: 500;
}

.bookmark-card__footer {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
}
</style>
