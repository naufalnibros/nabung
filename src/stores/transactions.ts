import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Transaction, CreateTransactionPayload } from '../types'
import { api } from '../lib/api'

export const useTransactionStore = defineStore('transactions', () => {
  const transactions = ref<Transaction[]>([])
  const loading = ref(false)

  const sortedTransactions = computed(() =>
    [...transactions.value].sort((a, b) => b.date.localeCompare(a.date))
  )

  const groupedByDate = computed(() => {
    const groups = new Map<string, Transaction[]>()
    for (const tx of sortedTransactions.value) {
      const group = groups.get(tx.date) ?? []
      group.push(tx)
      groups.set(tx.date, group)
    }
    return groups
  })

  async function fetchTransactions() {
    loading.value = true
    try {
      const { data } = await api.getTransactions()
      transactions.value = data
    } finally {
      loading.value = false
    }
  }

  async function addTransaction(payload: CreateTransactionPayload) {
    const { data } = await api.createTransaction(payload)
    transactions.value.unshift(data)
    return data
  }

  return { transactions, loading, sortedTransactions, groupedByDate, fetchTransactions, addTransaction }
})
