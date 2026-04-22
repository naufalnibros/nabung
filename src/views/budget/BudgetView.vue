<template>
  <div class="min-h-full bg-slate-100">
    <!-- Header -->
    <div class="bg-white px-5 pt-12 pb-5 border-b border-slate-100">
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-slate-900">Anggaran</h1>
        <button
          @click="showCreateSheet = true"
          class="flex items-center gap-1.5 bg-primary-600 text-white text-sm font-medium px-3.5 py-2 rounded-xl active:scale-95 transition-transform"
        >
          <PlusIcon class="w-4 h-4" />
          Buat Anggaran
        </button>
      </div>

      <!-- Month summary -->
      <div class="flex gap-3 mt-4">
        <div class="flex-1 bg-slate-50 rounded-ios p-3 text-center">
          <p class="text-xs text-slate-500 mb-1">Total Limit</p>
          <p class="text-sm font-bold text-slate-800">{{ formatCurrency(totalLimit, true) }}</p>
        </div>
        <div class="flex-1 bg-slate-50 rounded-ios p-3 text-center">
          <p class="text-xs text-slate-500 mb-1">Total Terpakai</p>
          <p class="text-sm font-bold text-red-600">{{ formatCurrency(totalSpent, true) }}</p>
        </div>
        <div class="flex-1 bg-slate-50 rounded-ios p-3 text-center">
          <p class="text-xs text-slate-500 mb-1">Sisa</p>
          <p class="text-sm font-bold text-emerald-600">{{ formatCurrency(totalRemaining, true) }}</p>
        </div>
      </div>
    </div>

    <!-- Budget tabs -->
    <div class="px-5 py-4">
      <div class="flex gap-2 bg-slate-100 rounded-xl p-1">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          @click="activeTab = tab.value"
          class="flex-1 py-2 text-sm font-medium rounded-lg transition-all"
          :class="activeTab === tab.value ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Budget list -->
    <div class="px-5 pb-6">
      <!-- Personal budgets -->
      <div v-if="activeTab === 'personal'">
        <div v-if="!personalBudgets.length" class="text-center py-16 text-slate-400">
          <p class="text-4xl mb-3">💼</p>
          <p class="font-medium">Belum ada anggaran</p>
          <p class="text-sm mt-1">Buat anggaran pertama Anda</p>
          <button @click="showCreateSheet = true" class="mt-4 text-primary-600 font-medium text-sm">+ Buat Anggaran</button>
        </div>
        <div v-else class="space-y-3">
          <BudgetCard v-for="budget in personalBudgets" :key="budget.id" :budget="budget" />
        </div>
      </div>

      <!-- Shared budgets -->
      <div v-if="activeTab === 'shared'">
        <div v-if="!sharedBudgets.length" class="text-center py-16 text-slate-400">
          <p class="text-4xl mb-3">👥</p>
          <p class="font-medium">Belum ada anggaran bersama</p>
          <p class="text-sm mt-1">Undang anggota untuk berkolaborasi</p>
        </div>
        <div v-else class="space-y-3">
          <BudgetCard v-for="budget in sharedBudgets" :key="budget.id" :budget="budget" />
        </div>
      </div>
    </div>

    <!-- Create Budget Bottom Sheet -->
    <Teleport to="body">
      <CreateBudgetSheet v-model="showCreateSheet" />
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { PlusIcon } from 'lucide-vue-next'
import { useBudgetStore } from '../../stores/budgets'
import { useCategoryStore } from '../../stores/categories'
import { formatCurrency } from '../../lib/utils'
import BudgetCard from '../../components/budget/BudgetCard.vue'
import CreateBudgetSheet from '../../components/budget/CreateBudgetSheet.vue'

const budgetStore = useBudgetStore()
const categoryStore = useCategoryStore()
const showCreateSheet = ref(false)
const activeTab = ref<'personal' | 'shared'>('personal')

const tabs: { value: 'personal' | 'shared'; label: string }[] = [
  { value: 'personal', label: 'Personal' },
  { value: 'shared', label: '👥 Bersama' },
]

const personalBudgets = computed(() =>
  budgetStore.budgetsWithProgress.filter(b => !b.isShared)
)
const sharedBudgets = computed(() =>
  budgetStore.budgetsWithProgress.filter(b => b.isShared)
)

const totalLimit = computed(() => personalBudgets.value.reduce((s, b) => s + b.limit, 0))
const totalSpent = computed(() => personalBudgets.value.reduce((s, b) => s + b.spent, 0))
const totalRemaining = computed(() => totalLimit.value - totalSpent.value)

onMounted(async () => {
  await Promise.all([budgetStore.fetchBudgets(), categoryStore.fetchCategories()])
})
</script>
