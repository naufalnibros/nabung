<template>
  <div class="min-h-full bg-transparent">
    <!-- Header -->
    <div class="bg-gradient-to-br from-white/20 to-white/8 text-white px-5 pt-12 pb-8 relative overflow-hidden" style="backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,0.18)">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white" />
        <div class="absolute -bottom-16 -left-8 w-56 h-56 rounded-full bg-white" />
      </div>
      <div class="relative">
        <div class="flex items-center justify-between mb-6">
          <div>
            <p class="text-primary-200 text-sm font-medium">Selamat Pagi,</p>
            <h1 class="text-xl font-bold">{{ user?.name ?? 'Pengguna' }} 👋</h1>
          </div>
          <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">
            {{ user?.name?.[0] ?? 'A' }}
          </div>
        </div>

        <!-- Total Balance Card -->
        <div class="bg-white/15 backdrop-blur-sm border border-white/20 rounded-ios-xl p-4">
          <p class="text-primary-100 text-xs font-medium mb-1">Total Saldo</p>
          <p class="text-3xl font-bold tracking-tight">{{ formatCurrency(totalBalance) }}</p>
          <div class="flex gap-4 mt-3">
            <div class="flex items-center gap-1.5">
              <div class="w-2 h-2 rounded-full bg-emerald-300" />
              <span class="text-xs text-primary-100">Pemasukan</span>
              <span class="text-xs font-semibold text-white">{{ formatCurrency(dashboard?.monthlyIncome ?? 0, true) }}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <div class="w-2 h-2 rounded-full bg-red-300" />
              <span class="text-xs text-primary-100">Pengeluaran</span>
              <span class="text-xs font-semibold text-white">{{ formatCurrency(dashboard?.monthlyExpense ?? 0, true) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Wallet Scroll -->
    <div class="px-5 -mt-2 mb-4">
      <div class="flex gap-3 overflow-x-auto no-scrollbar py-3">
        <div
          v-for="wallet in wallets"
          :key="wallet.id"
          class="flex-shrink-0 glass-card rounded-ios-lg px-4 py-3 flex items-center gap-3 min-w-[160px]"
        >
          <div class="w-9 h-9 rounded-full flex items-center justify-center text-xl" :style="{ backgroundColor: wallet.color + '20' }">
            {{ wallet.icon }}
          </div>
          <div>
            <p class="text-xs text-white/55 font-medium">{{ wallet.name }}</p>
            <p class="text-sm font-bold text-white/90">{{ formatCurrency(wallet.balance, true) }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Cash Flow Chart -->
    <div class="px-5 mb-4">
      <div class="glass-card rounded-ios-xl p-4">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-white/90">Arus Kas</h2>
          <span class="text-xs text-white/55 bg-white/10 px-2 py-1 rounded-full">6 Bulan</span>
        </div>
        <CashFlowChart :data="dashboard?.cashFlow ?? []" />
      </div>
    </div>

    <!-- Active Budgets -->
    <div class="px-5 mb-4">
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-semibold text-white/90">Anggaran Aktif</h2>
        <RouterLink to="/budget" class="text-xs text-primary-300 font-medium">Lihat semua</RouterLink>
      </div>
      <div class="space-y-2">
        <BudgetCard
          v-for="budget in budgets.slice(0, 3)"
          :key="budget.id"
          :budget="budget"
          compact
        />
      </div>
    </div>

    <!-- Savings Goals -->
    <div class="px-5 mb-4">
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-semibold text-white/90">Target Tabungan</h2>
        <RouterLink to="/savings" class="text-xs text-primary-300 font-medium">Lihat semua</RouterLink>
      </div>
      <div class="space-y-2">
        <GoalCard
          v-for="goal in savingsStore.activeGoals.slice(0, 2)"
          :key="goal.id"
          :goal="goal"
          compact
        />
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="px-5 mb-6">
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-semibold text-white/90">Transaksi Terbaru</h2>
        <RouterLink to="/transactions" class="text-xs text-primary-300 font-medium">Lihat semua</RouterLink>
      </div>
      <div class="glass-card rounded-ios-xl overflow-hidden">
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
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useWalletStore } from '../stores/wallets'
import { useTransactionStore } from '../stores/transactions'
import { useBudgetStore } from '../stores/budgets'
import { useSavingsStore } from '../stores/savings'
import { useCategoryStore } from '../stores/categories'
import { api } from '../lib/api'
import type { DashboardSummary, User } from '../types'
import { formatCurrency } from '../lib/utils'
import BudgetCard from '../components/budget/BudgetCard.vue'
import GoalCard from '../components/savings/GoalCard.vue'
import TransactionItem from '../components/transactions/TransactionItem.vue'
import CashFlowChart from '../components/charts/CashFlowChart.vue'

const walletStore = useWalletStore()
const transactionStore = useTransactionStore()
const budgetStore = useBudgetStore()
const savingsStore = useSavingsStore()
const categoryStore = useCategoryStore()

const dashboard = ref<DashboardSummary | null>(null)
const user = ref<User | null>(null)

const wallets = computed(() => walletStore.wallets)
const totalBalance = computed(() => walletStore.totalBalance)
const budgets = computed(() => budgetStore.budgetsWithProgress)
const recentTransactions = computed(() => transactionStore.sortedTransactions.slice(0, 5))

onMounted(async () => {
  await Promise.all([
    walletStore.fetchWallets(),
    transactionStore.fetchTransactions(),
    budgetStore.fetchBudgets(),
    savingsStore.fetchGoals(),
    categoryStore.fetchCategories(),
  ])
  const [dashRes, userRes] = await Promise.all([api.getDashboard(), api.getMe()])
  dashboard.value = dashRes.data
  user.value = userRes.data
})
</script>
