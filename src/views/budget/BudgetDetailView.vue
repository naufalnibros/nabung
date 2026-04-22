<template>
  <div class="min-h-full bg-slate-100" v-if="budget">
    <!-- Header -->
    <div class="bg-white px-5 pt-12 pb-5 border-b border-slate-100">
      <div class="flex items-center gap-3 mb-4">
        <RouterLink to="/budget" class="text-slate-400">
          <ChevronLeftIcon class="w-6 h-6" />
        </RouterLink>
        <h1 class="text-xl font-bold text-slate-900 flex-1">{{ budget.name }}</h1>
        <span v-if="budget.isShared" class="text-xs bg-violet-100 text-violet-700 px-2.5 py-1 rounded-full font-medium">Bersama</span>
      </div>

      <!-- Summary card -->
      <div class="bg-gradient-to-br from-slate-800 to-slate-700 text-white rounded-ios-xl p-4">
        <div class="flex justify-between mb-4">
          <div>
            <p class="text-slate-300 text-xs mb-1">Terpakai</p>
            <p class="text-2xl font-bold">{{ formatCurrency(budget.spent) }}</p>
          </div>
          <div class="text-right">
            <p class="text-slate-300 text-xs mb-1">Limit</p>
            <p class="text-2xl font-bold">{{ formatCurrency(budget.limit) }}</p>
          </div>
        </div>
        <div class="h-2.5 bg-white/20 rounded-full overflow-hidden">
          <div class="h-full rounded-full transition-all duration-700" :class="progressColor" :style="{ width: `${percent}%` }" />
        </div>
        <div class="flex justify-between items-center mt-2">
          <span class="text-xs text-slate-300">{{ percent }}% terpakai</span>
          <span class="text-xs font-semibold" :class="budget.spent > budget.limit ? 'text-red-300' : 'text-emerald-300'">
            Sisa {{ formatCurrency(Math.abs(budget.limit - budget.spent), true) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Member breakdown (shared only) -->
    <div v-if="budget.isShared && budget.members" class="px-5 mt-4">
      <h2 class="font-semibold text-slate-800 mb-3">Kontribusi Anggota</h2>
      <div class="bg-white rounded-ios-xl shadow-ios-card overflow-hidden">
        <div
          v-for="member in budget.members"
          :key="member.userId"
          class="flex items-center gap-3 px-4 py-3 border-b border-slate-50 last:border-0"
        >
          <div class="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-sm font-bold text-primary-700">
            {{ member.name[0] }}
          </div>
          <div class="flex-1">
            <p class="text-sm font-medium text-slate-800">{{ member.name }}</p>
            <span class="text-[10px] px-1.5 py-0.5 rounded-full font-medium" :class="member.role === 'owner' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'">
              {{ member.role === 'owner' ? 'Owner' : 'Member' }}
            </span>
          </div>
          <p class="text-sm font-semibold text-red-500">{{ formatCurrency(member.totalSpent, true) }}</p>
        </div>
      </div>
    </div>

    <!-- Transactions in this budget -->
    <div class="px-5 mt-4 pb-6">
      <h2 class="font-semibold text-slate-800 mb-3">Transaksi Terkait</h2>
      <div class="bg-white rounded-ios-xl shadow-ios-card overflow-hidden">
        <TransactionItem v-for="tx in budgetTransactions" :key="tx.id" :transaction="tx" />
        <div v-if="!budgetTransactions.length" class="py-8 text-center text-slate-400 text-sm">
          Belum ada transaksi dalam anggaran ini
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex items-center justify-center min-h-screen text-slate-400">
    Anggaran tidak ditemukan
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronLeftIcon } from 'lucide-vue-next'
import { useBudgetStore } from '../../stores/budgets'
import { useTransactionStore } from '../../stores/transactions'
import { useCategoryStore } from '../../stores/categories'
import { useWalletStore } from '../../stores/wallets'
import { formatCurrency, formatPercent, getProgressColor } from '../../lib/utils'
import TransactionItem from '../../components/transactions/TransactionItem.vue'

const route = useRoute()
const budgetStore = useBudgetStore()
const transactionStore = useTransactionStore()
const categoryStore = useCategoryStore()
const walletStore = useWalletStore()

const budget = computed(() => budgetStore.getBudgetById(route.params.id as string))
const percent = computed(() => budget.value ? formatPercent(budget.value.spent, budget.value.limit) : 0)
const progressColor = computed(() => getProgressColor(percent.value))

const budgetTransactions = computed(() =>
  transactionStore.sortedTransactions.filter(tx =>
    budget.value?.isShared ? tx.sharedBudgetId === budget.value.id : tx.categoryId === budget.value?.categoryId
  ).slice(0, 10)
)

onMounted(async () => {
  await Promise.all([
    budgetStore.fetchBudgets(),
    transactionStore.fetchTransactions(),
    categoryStore.fetchCategories(),
    walletStore.fetchWallets(),
  ])
})
</script>
