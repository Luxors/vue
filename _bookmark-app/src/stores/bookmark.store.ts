import { ref } from 'vue';
import { defineStore } from 'pinia';

import type { Bookmark } from '@/types';

import { API_ROUTES, client } from '@/api';

export const useBookmarkStore = defineStore('bookmarks', () => {
  const bookmarks = ref<Bookmark[]>([]);
  const bookmark = ref<Bookmark | null>(null);
  const activeSort = ref<string>('date');

  async function fetchBookmarks(categoryId: number, sort: string) {
    const { data } = await client().get<Bookmark[]>(API_ROUTES.bookmarks.getAll(categoryId), {
      params: { sort },
    });
    bookmarks.value = data;
  }

  async function getBookmark(id: number): Promise<Bookmark> {
    const { data } = await client().get<Bookmark>(API_ROUTES.bookmarks.get(id));
    bookmark.value = data;
    return data;
  }

  async function addBookmark(title: string, category_id: number) {
    const { data } = await client().post<Bookmark>(API_ROUTES.bookmarks.create, {
      title,
      category_id,
    });
    bookmarks.value.push(data);
  }

  async function deleteBookmark(id: number, categoryId: number) {
    await client().delete<Bookmark[]>(API_ROUTES.bookmarks.delete(id));
    fetchBookmarks(categoryId, activeSort.value);
  }

  return {
    bookmarks,
    bookmark,
    activeSort,
    fetchBookmarks,
    getBookmark,
    addBookmark,
    deleteBookmark,
  };
});
