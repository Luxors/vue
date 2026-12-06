<script setup lang="ts">
import { computed, watch } from 'vue';
import { useRoute } from 'vue-router';

import type { Category } from '@/types';

import { useCategoryStore } from '@/stores/categories.store.ts';
import { useBookmarkStore } from '@/stores/bookmark.store.ts';

import CategoryHeader from '@/components/CategoryHeader.vue';
import BookmarkSort from '@/components/BookmarkSort.vue';
import BookmarkCard from '@/components/BookmarkCard.vue';
import BookmarkAdd from '@/components/BookmarkAdd.vue';

const route = useRoute();
const categoryStore = useCategoryStore();
const bookmarkStore = useBookmarkStore();

const category = computed<Category | undefined>(() => {
  const alias = route.params.alias;
  return typeof alias === 'string' ? categoryStore.getCategoryByAlias(alias) : undefined;
});

function sortBookmarks(sort: string) {
  bookmarkStore.activeSort = sort;

  if (category.value) {
    bookmarkStore.fetchBookmarks(category.value.id, bookmarkStore.activeSort);
  }
}

watch(
  category,
  (newCategory) => {
    if (newCategory?.id !== undefined) {
      bookmarkStore.fetchBookmarks(newCategory.id, bookmarkStore.activeSort);
    }
  },
  { immediate: true },
);
</script>

<template>
  <CategoryHeader v-if="category" :category="category" />
  <div class="category__bookmarks">
    <BookmarkSort :option="bookmarkStore.activeSort" @sort="sortBookmarks" />
    <div v-if="bookmarkStore.bookmarks.length" class="category__bookmarks__list">
      <BookmarkCard
        v-for="bookmark in bookmarkStore.bookmarks"
        :key="bookmark.id"
        :id="bookmark.id"
        :category_id="bookmark.category_id"
        :title="bookmark.title"
        :url="bookmark.url"
      />
      <BookmarkAdd v-if="category" :category_id="category.id" />
    </div>
  </div>
</template>

<style scoped>
.category-header {
  flex-shrink: 0;
}

.category__bookmarks {
  display: flex;
  flex-direction: column;
  overflow-y: hidden;
}

.category__bookmarks__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  overflow-y: auto;
}
</style>
