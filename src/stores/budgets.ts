import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Budget, CreateBudgetPayload } from '../types'
import { api } from '../lib/api'
import { formatPercent } from '../lib/utils'

export const useBudgetStore = defineStore('budgets', () => {
  const budgets = ref<Budget[]>([])
  const loading = ref(false)

  const personalBudgets = computed(() => budgets.value.filter(b => !b.isShared))
  const sharedBudgets = computed(() => budgets.value.filter(b => b.isShared))

  const budgetsWithProgress = computed(() =>
    budgets.value.map(b => ({
      ...b,
      percent: formatPercent(b.spent, b.limit),
      remaining: b.limit - b.spent,
    }))
  )

  async function fetchBudgets() {
    loading.value = true
    try {
      const { data } = await api.getBudgets()
      budgets.value = data
    } finally {
      loading.value = false
    }
  }

  async function createBudget(payload: CreateBudgetPayload) {
    const budget: Omit<Budget, 'id' | 'spent' | 'createdAt'> = {
      ...payload,
      ownerId: 'user-1',
      color: '#0ea5e9',
    }
    const { data } = await api.createBudget(budget)
    budgets.value.push(data)
    return data
  }

  function getBudgetById(id: string) {
    return budgets.value.find(b => b.id === id)
  }

  return { budgets, loading, personalBudgets, sharedBudgets, budgetsWithProgress, fetchBudgets, createBudget, getBudgetById }
})
