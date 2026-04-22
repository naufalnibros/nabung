<template>
  <div class="min-h-full bg-transparent">
    <!-- Header -->
    <div class="glass-header px-5 pt-12 pb-4">
      <h1 class="text-xl font-bold text-white mb-3">Transaksi</h1>

      <!-- Filter tabs -->
      <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          v-for="f in filters"
          :key="f.value"
          @click="activeFilter = f.value"
          class="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all"
          :class="activeFilter === f.value ? 'bg-primary-600 text-white' : 'bg-white/10 text-white/65'"
        >
          {{ f.label }}
        </button>
      </div>
    </div>

    <!-- Search -->
    <div class="px-5 py-3">
      <div class="flex items-center gap-3 glass-card rounded-ios px-4 py-2.5">
        <SearchIcon class="w-4 h-4 text-white/45 flex-shrink-0" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari transaksi..."
          class="flex-1 text-sm text-white outline-none placeholder:text-white/45 bg-transparent"
        />
        <button v-if="searchQuery" @click="searchQuery = ''" class="text-white/45">
          <XIcon class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Grouped transactions -->
    <div class="px-5 pb-6 space-y-4">
      <div v-if="!filteredGroups.length" class="text-center py-16 text-white/45">
        <p class="text-4xl mb-3">🔍</p>
        <p class="font-medium">Tidak ada transaksi</p>
        <p class="text-sm mt-1">Coba ubah filter atau kata kunci pencarian</p>
      </div>

      <div v-for="[date, txs] in filteredGroups" :key="date">
        <!-- Date header -->
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold text-white/55 uppercase tracking-wide">
            {{ formatDate(date, 'long') }}
          </span>
          <span class="text-xs text-white/45">
            {{ getDailyBalance(txs) }}
          </span>
        </div>

        <!-- Transactions -->
        <div class="glass-card rounded-ios-xl overflow-hidden">
          <TransactionItem v-for="tx in txs" :key="tx.id" :transaction="tx" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { SearchIcon, XIcon } from 'lucide-vue-next'
import { useTransactionStore } from '../../stores/transactions'
import { useCategoryStore } from '../../stores/categories'
import { useWalletStore } from '../../stores/wallets'
import type { Transaction } from '../../types'
import { formatCurrency, formatDate } from '../../lib/utils'
import TransactionItem from '../../components/transactions/TransactionItem.vue'

const transactionStore = useTransactionStore()
const categoryStore = useCategoryStore()
const walletStore = useWalletStore()

const searchQuery = ref('')
const activeFilter = ref('all')

const filters = [
  { value: 'all', label: 'Semua' },
  { value: 'expense', label: '💸 Pengeluaran' },
  { value: 'income', label: '💰 Pemasukan' },
  { value: 'transfer', label: '🔄 Transfer' },
]

const filteredGroups = computed((): [string, Transaction[]][] => {
  let txs = transactionStore.sortedTransactions

  if (activeFilter.value !== 'all') {
    txs = txs.filter(t => t.type === activeFilter.value)
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    txs = txs.filter(t =>
      t.description.toLowerCase().includes(q) ||
      categoryStore.getCategoryById(t.categoryId)?.name.toLowerCase().includes(q)
    )
  }

  const groups = new Map<string, Transaction[]>()
  for (const tx of txs) {
    const group = groups.get(tx.date) ?? []
    group.push(tx)
    groups.set(tx.date, group)
  }
  return [...groups.entries()]
})

function getDailyBalance(txs: Transaction[]): string {
  const net = txs.reduce((sum, tx) => {
    if (tx.type === 'income') return sum + tx.amount
    if (tx.type === 'expense') return sum - tx.amount
    return sum
  }, 0)
  const prefix = net >= 0 ? '+' : ''
  return `${prefix}${formatCurrency(net, true)}`
}

onMounted(async () => {
  await Promise.all([
    transactionStore.fetchTransactions(),
    categoryStore.fetchCategories(),
    walletStore.fetchWallets(),
  ])
})
</script>
