<template>
  <div class="min-h-full bg-transparent">
    <!-- Header -->
    <div class="glass-header px-5 pt-12 pb-5">
      <h1 class="text-xl font-bold text-white mb-1">Laporan</h1>
      <p class="text-sm text-white/55">Ringkasan keuangan Anda</p>
    </div>

    <!-- Period selector -->
    <div class="px-5 py-4">
      <div class="flex gap-2 glass-pill rounded-lg p-1">
        <button
          v-for="p in periods"
          :key="p.value"
          @click="activePeriod = p.value"
          class="flex-1 py-2 text-sm font-medium rounded-lg transition-all"
          :class="activePeriod === p.value ? 'bg-white/20 text-white shadow-sm' : 'text-white/55'"
        >
          {{ p.label }}
        </button>
      </div>
    </div>

    <!-- Summary cards -->
    <div class="px-5 grid grid-cols-2 gap-3 mb-4">
      <div class="glass-card rounded-ios-xl p-4">
        <p class="text-xs text-white/55 mb-1">Pemasukan</p>
        <p class="text-lg font-bold text-emerald-400">{{ formatCurrency(dashboard?.monthlyIncome ?? 0, true) }}</p>
        <div class="flex items-center gap-1 mt-1">
          <TrendingUpIcon class="w-3 h-3 text-emerald-400" />
          <span class="text-[10px] text-emerald-400">+8% vs bulan lalu</span>
        </div>
      </div>
      <div class="glass-card rounded-ios-xl p-4">
        <p class="text-xs text-white/55 mb-1">Pengeluaran</p>
        <p class="text-lg font-bold text-red-400">{{ formatCurrency(dashboard?.monthlyExpense ?? 0, true) }}</p>
        <div class="flex items-center gap-1 mt-1">
          <TrendingDownIcon class="w-3 h-3 text-emerald-400" />
          <span class="text-[10px] text-emerald-400">-12% vs bulan lalu</span>
        </div>
      </div>
      <div class="glass-card rounded-ios-xl p-4">
        <p class="text-xs text-white/55 mb-1">Tabungan Bersih</p>
        <p class="text-lg font-bold text-primary-300">{{ formatCurrency(dashboard?.monthlySavings ?? 0, true) }}</p>
      </div>
      <div class="glass-card rounded-ios-xl p-4">
        <p class="text-xs text-white/55 mb-1">Tingkat Tabungan</p>
        <p class="text-lg font-bold text-white/90">{{ savingsRate }}%</p>
        <div class="h-1.5 bg-white/10 rounded-full mt-2">
          <div class="h-full bg-blue-500/200 rounded-full" :style="{ width: `${savingsRate}%` }" />
        </div>
      </div>
    </div>

    <!-- Cash Flow Chart -->
    <div class="px-5 mb-4">
      <div class="glass-card rounded-ios-xl p-4">
        <h2 class="font-semibold text-white/90 mb-4">Arus Kas 6 Bulan</h2>
        <CashFlowChart :data="dashboard?.cashFlow ?? []" />
      </div>
    </div>

    <!-- Category breakdown -->
    <div class="px-5 mb-4">
      <div class="glass-card rounded-ios-xl p-4">
        <h2 class="font-semibold text-white/90 mb-4">Pengeluaran per Kategori</h2>
        <div class="space-y-3">
          <div v-for="item in categoryBreakdown" :key="item.categoryId" class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0" :style="{ backgroundColor: item.color + '20' }">
              {{ item.icon }}
            </div>
            <div class="flex-1">
              <div class="flex justify-between items-center mb-1">
                <span class="text-sm text-white/80">{{ item.name }}</span>
                <span class="text-xs font-semibold text-white/90">{{ formatCurrency(item.amount, true) }}</span>
              </div>
              <div class="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500" :style="{ width: `${item.percentage}%`, backgroundColor: item.color }" />
              </div>
            </div>
            <span class="text-xs text-white/55 w-8 text-right">{{ item.percentage }}%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Transactions preview -->
    <div class="px-5 mb-4">
      <div class="glass-card rounded-ios-xl overflow-hidden">
        <div class="flex items-center justify-between px-4 pt-4 pb-3 border-b border-white/10">
          <h2 class="font-semibold text-white/90">Transaksi Terbaru</h2>
          <RouterLink to="/transactions" class="text-xs text-primary-300 font-medium flex items-center gap-1">
            Lihat selengkapnya
            <ChevronRightIcon class="w-3.5 h-3.5" />
          </RouterLink>
        </div>
        <TransactionItem
          v-for="tx in recentTransactions"
          :key="tx.id"
          :transaction="tx"
        />
        <div v-if="!recentTransactions.length" class="py-8 text-center text-white/45 text-sm">
          Belum ada transaksi
        </div>
      </div>
    </div>

    <!-- Export buttons -->
    <div class="px-5 mb-6 space-y-2">
      <button class="w-full flex items-center justify-center gap-2 bg-white/10 text-white/80 border border-white/20 py-3.5 rounded-ios-lg text-sm font-semibold active:scale-[0.98] transition-all">
        <FileTextIcon class="w-4 h-4" />
        Ekspor Laporan PDF
      </button>
      <button class="w-full flex items-center justify-center gap-2 bg-white/10 text-white/80 border border-white/20 py-3.5 rounded-ios-lg text-sm font-semibold active:scale-[0.98] transition-all">
        <TableIcon class="w-4 h-4" />
        Ekspor Data CSV / Excel
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { TrendingUpIcon, TrendingDownIcon, FileTextIcon, TableIcon, ChevronRightIcon } from 'lucide-vue-next'
import { api } from '../../lib/api'
import { useCategoryStore } from '../../stores/categories'
import { useTransactionStore } from '../../stores/transactions'
import { useWalletStore } from '../../stores/wallets'
import type { DashboardSummary } from '../../types'
import { formatCurrency } from '../../lib/utils'
import CashFlowChart from '../../components/charts/CashFlowChart.vue'
import TransactionItem from '../../components/transactions/TransactionItem.vue'

const categoryStore = useCategoryStore()
const transactionStore = useTransactionStore()
const walletStore = useWalletStore()
const dashboard = ref<DashboardSummary | null>(null)
const activePeriod = ref('monthly')

const recentTransactions = computed(() => transactionStore.sortedTransactions.slice(0, 5))

const periods = [
  { value: 'weekly', label: 'Minggu Ini' },
  { value: 'monthly', label: 'Bulan Ini' },
  { value: 'yearly', label: 'Tahun Ini' },
]

const savingsRate = computed(() => {
  if (!dashboard.value || !dashboard.value.monthlyIncome) return 0
  return Math.round((dashboard.value.monthlySavings / dashboard.value.monthlyIncome) * 100)
})

const categoryBreakdown = computed(() =>
  (dashboard.value?.categoryBreakdown ?? []).map(item => {
    const cat = categoryStore.getCategoryById(item.categoryId)
    return { ...item, name: cat?.name ?? 'Lainnya', icon: cat?.icon ?? '💸', color: cat?.color ?? '#6b7280' }
  })
)

onMounted(async () => {
  await Promise.all([
    categoryStore.fetchCategories(),
    transactionStore.fetchTransactions(),
    walletStore.fetchWallets(),
  ])
  const { data } = await api.getDashboard()
  dashboard.value = data
})
</script>
