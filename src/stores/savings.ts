import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { SavingsGoal, CreateGoalPayload, TopUpGoalPayload } from '../types'
import { api } from '../lib/api'
import { formatPercent } from '../lib/utils'

export const useSavingsStore = defineStore('savings', () => {
  const goals = ref<SavingsGoal[]>([])
  const loading = ref(false)

  const activeGoals = computed(() => goals.value.filter(g => g.status === 'active'))
  const completedGoals = computed(() => goals.value.filter(g => g.status === 'completed'))

  const goalsWithProgress = computed(() =>
    goals.value.map(g => ({
      ...g,
      percent: formatPercent(g.currentAmount, g.targetAmount),
      remaining: g.targetAmount - g.currentAmount,
    }))
  )

  async function fetchGoals() {
    loading.value = true
    try {
      const { data } = await api.getGoals()
      goals.value = data
    } finally {
      loading.value = false
    }
  }

  async function createGoal(payload: CreateGoalPayload) {
    const goalData: Omit<SavingsGoal, 'id' | 'currentAmount' | 'status' | 'contributions' | 'createdAt'> = {
      ...payload,
      members: payload.isShared ? [{ userId: 'user-1', name: 'Andi Pratama' }] : undefined,
    }
    const { data } = await api.createGoal(goalData)
    goals.value.push(data)
    return data
  }

  async function topUp(payload: TopUpGoalPayload) {
    const { data } = await api.topUpGoal(payload.goalId, payload.amount, payload.note)
    if (data) {
      const idx = goals.value.findIndex(g => g.id === payload.goalId)
      if (idx !== -1) goals.value[idx] = data
    }
    return data
  }

  function getGoalById(id: string) {
    return goals.value.find(g => g.id === id)
  }

  return { goals, loading, activeGoals, completedGoals, goalsWithProgress, fetchGoals, createGoal, topUp, getGoalById }
})
