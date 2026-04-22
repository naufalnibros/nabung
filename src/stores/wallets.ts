import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Wallet } from '../types'
import { api } from '../lib/api'

export const useWalletStore = defineStore('wallets', () => {
  const wallets = ref<Wallet[]>([])
  const loading = ref(false)

  const totalBalance = computed(() => wallets.value.reduce((s, w) => s + w.balance, 0))
  const defaultWallet = computed(() => wallets.value.find(w => w.isDefault) ?? wallets.value[0])

  async function fetchWallets() {
    loading.value = true
    try {
      const { data } = await api.getWallets()
      wallets.value = data
    } finally {
      loading.value = false
    }
  }

  return { wallets, loading, totalBalance, defaultWallet, fetchWallets }
})
