<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue';
import { useRoute } from 'vue-router';

import defaultBookmarkImage from '@/assets/images/bookmark.jpg';
import { useBookmarkStore } from '@/stores/bookmark.store';

const route = useRoute();
const bookmarkStore = useBookmarkStore();

const isLoading = shallowRef(false);
const error = shallowRef<string | null>(null);

const categoryAlias = computed(() =>
  typeof route.params.category === 'string' ? route.params.category : '',
);

async function loadBookmark(rawId: unknown) {
  const bookmarkId = Number(rawId);
  if (!Number.isInteger(bookmarkId) || bookmarkId <= 0) {
    error.value = 'Invalid bookmark ID';
    bookmarkStore.bookmark = null;
    return;
  }

  isLoading.value = true;
  error.value = null;

  try {
    await bookmarkStore.getBookmark(bookmarkId);
  } catch {
    error.value = 'Failed to load bookmark';
    bookmarkStore.bookmark = null;
  } finally {
    isLoading.value = false;
  }
}

watch(
  () => route.params.bookmark,
  (newId) => {
    loadBookmark(newId);
  },
  { immediate: true },
);
</script>

<template>
  <section class="bookmark-view">
    <RouterLink v-if="categoryAlias" :to="`/main/${categoryAlias}`" class="bookmark-view__back">
      ← Back to category
    </RouterLink>

    <p v-if="isLoading" class="bookmark-view__status">Loading...</p>
    <p v-else-if="error" class="bookmark-view__status">{{ error }}</p>

    <article v-else-if="bookmarkStore.bookmark">
      <img
        :src="bookmarkStore.bookmark.image || defaultBookmarkImage"
        :alt="bookmarkStore.bookmark.title"
        class="bookmark-view__image"
      />
      <h1 class="bookmark-view__title">{{ bookmarkStore.bookmark.title }}</h1>
    </article>
  </section>
</template>

<style scoped>
.bookmark-view {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.bookmark-view__back {
  align-self: flex-start;
  font-size: 0.875rem;
}

.bookmark-view__status {
  font-size: 1rem;
}

.bookmark-view__card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 42rem;
  padding: 1.5rem;
  background-color: var(--color-fg);
  border-radius: 1.875rem;
}

.bookmark-view__image {
  max-height: 20rem;
  object-fit: cover;
  border-radius: 1.25rem;
}

.bookmark-view__title {
  color: var(--color-bg);
  font-size: 1.5rem;
  font-weight: 600;
}

.bookmark-view__link {
  color: var(--color-bg);
  word-break: break-all;
}
</style>
