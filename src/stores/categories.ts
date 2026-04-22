import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Category } from '../types'
import { api } from '../lib/api'

export const useCategoryStore = defineStore('categories', () => {
  const categories = ref<Category[]>([])

  async function fetchCategories() {
    const { data } = await api.getCategories()
    categories.value = data
  }

  function getCategoryById(id: string) {
    return categories.value.find(c => c.id === id)
  }

  return { categories, fetchCategories, getCategoryById }
})
