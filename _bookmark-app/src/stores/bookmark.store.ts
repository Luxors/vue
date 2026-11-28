import { ref } from 'vue';
import { defineStore } from 'pinia';

import type { Bookmark } from '@/types';

import { API_ROUTES, client } from '@/api';

export const useBookmarkStore = defineStore('bookmarks', () => {
  const bookmarks = ref<Bookmark[]>([]);
  const bookmark = ref<Bookmark | null>(null);

  async function fetchBookmarks(categoryId: number) {
    const { data } = await client().get<Bookmark[]>(API_ROUTES.bookmarks.getAll(categoryId));
    bookmarks.value = data;
  }

  async function getBookmark(id: number): Promise<Bookmark> {
    const { data } = await client().get<Bookmark>(API_ROUTES.bookmarks.get(id));
    bookmark.value = data;
    return data;
  }

  async function deleteBookmark(id: number, categoryId: number) {
    await client().delete<Bookmark[]>(API_ROUTES.bookmarks.delete(id));
    fetchBookmarks(categoryId);
  }

  return {
    bookmarks,
    bookmark,
    fetchBookmarks,
    getBookmark,
    deleteBookmark,
  };
});
