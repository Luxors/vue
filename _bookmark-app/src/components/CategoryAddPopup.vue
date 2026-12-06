<script setup lang="ts">
import { ref } from 'vue';

import { useCategoryStore } from '@/stores/categories.store.ts';

import IconPlus from '@/components/IconPlus.vue';
import BasePopup from '@/components/BasePopup.vue';
import BaseInput from '@/components/BaseInput.vue';
import BaseButton from '@/components/BaseButton.vue';

const store = useCategoryStore();

const categoryName = ref<string>('');
const isCategoryAddPopupVisible = ref(false);
</script>

<template>
  <BaseButton @click="isCategoryAddPopupVisible = true" class="categories-add">
    <template #icon>
      <IconPlus />
    </template>
  </BaseButton>
  <BasePopup :is-popup-visible="isCategoryAddPopupVisible">
    <div class="category-add">
      <BaseInput v-model="categoryName" placeholder="Category name" />
      <div class="category-add__actions">
        <BaseButton
          label="Add"
          :disabled="!categoryName"
          @click="store.createCategory(categoryName)"
        />
        <BaseButton label="Cancel" @click="isCategoryAddPopupVisible = false" />
      </div>
    </div>
  </BasePopup>
</template>

<style scoped>
.category-add {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding-top: 1rem;
}

.category-add__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}
</style>
