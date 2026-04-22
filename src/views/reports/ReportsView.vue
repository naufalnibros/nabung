<template>
  <div class="min-h-full bg-slate-100">
    <!-- Header -->
    <div class="bg-white px-5 pt-12 pb-5 border-b border-slate-100">
      <h1 class="text-xl font-bold text-slate-900 mb-1">Laporan</h1>
      <p class="text-sm text-slate-500">Ringkasan keuangan Anda</p>
    </div>

    <!-- Period selector -->
    <div class="px-5 py-4">
      <div class="flex gap-2 bg-slate-100 rounded-xl p-1">
        <button
          v-for="p in periods"
          :key="p.value"
          @click="activePeriod = p.value"
          class="flex-1 py-2 text-sm font-medium rounded-lg transition-all"
          :class="activePeriod === p.value ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'"
        >
          {{ p.label }}
        </button>
      </div>
    </div>

    <!-- Summary cards -->
    <div class="px-5 grid grid-cols-2 gap-3 mb-4">
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4">
        <p class="text-xs text-slate-500 mb-1">Pemasukan</p>
        <p class="text-lg font-bold text-emerald-600">{{ formatCurrency(dashboard?.monthlyIncome ?? 0, true) }}</p>
        <div class="flex items-center gap-1 mt-1">
          <TrendingUpIcon class="w-3 h-3 text-emerald-500" />
          <span class="text-[10px] text-emerald-500">+8% vs bulan lalu</span>
        </div>
      </div>
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4">
        <p class="text-xs text-slate-500 mb-1">Pengeluaran</p>
        <p class="text-lg font-bold text-red-500">{{ formatCurrency(dashboard?.monthlyExpense ?? 0, true) }}</p>
        <div class="flex items-center gap-1 mt-1">
          <TrendingDownIcon class="w-3 h-3 text-emerald-500" />
          <span class="text-[10px] text-emerald-500">-12% vs bulan lalu</span>
        </div>
      </div>
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4">
        <p class="text-xs text-slate-500 mb-1">Tabungan Bersih</p>
        <p class="text-lg font-bold text-primary-600">{{ formatCurrency(dashboard?.monthlySavings ?? 0, true) }}</p>
      </div>
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4">
        <p class="text-xs text-slate-500 mb-1">Tingkat Tabungan</p>
        <p class="text-lg font-bold text-slate-800">{{ savingsRate }}%</p>
        <div class="h-1.5 bg-slate-100 rounded-full mt-2">
          <div class="h-full bg-primary-500 rounded-full" :style="{ width: `${savingsRate}%` }" />
        </div>
      </div>
    </div>

    <!-- Cash Flow Chart -->
    <div class="px-5 mb-4">
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4">
        <h2 class="font-semibold text-slate-800 mb-4">Arus Kas 6 Bulan</h2>
        <CashFlowChart :data="dashboard?.cashFlow ?? []" />
      </div>
    </div>

    <!-- Category breakdown -->
    <div class="px-5 mb-4">
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4">
        <h2 class="font-semibold text-slate-800 mb-4">Pengeluaran per Kategori</h2>
        <div class="space-y-3">
          <div v-for="item in categoryBreakdown" :key="item.categoryId" class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0" :style="{ backgroundColor: item.color + '20' }">
              {{ item.icon }}
            </div>
            <div class="flex-1">
              <div class="flex justify-between items-center mb-1">
                <span class="text-sm text-slate-700">{{ item.name }}</span>
                <span class="text-xs font-semibold text-slate-800">{{ formatCurrency(item.amount, true) }}</span>
              </div>
              <div class="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500" :style="{ width: `${item.percentage}%`, backgroundColor: item.color }" />
              </div>
            </div>
            <span class="text-xs text-slate-500 w-8 text-right">{{ item.percentage }}%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Export buttons -->
    <div class="px-5 mb-6 space-y-2">
      <button class="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 border border-red-200 py-3.5 rounded-ios-lg text-sm font-semibold active:scale-[0.98] transition-all">
        <FileTextIcon class="w-4 h-4" />
        Ekspor Laporan PDF
      </button>
      <button class="w-full flex items-center justify-center gap-2 bg-emerald-50 text-emerald-600 border border-emerald-200 py-3.5 rounded-ios-lg text-sm font-semibold active:scale-[0.98] transition-all">
        <TableIcon class="w-4 h-4" />
        Ekspor Data CSV / Excel
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { TrendingUpIcon, TrendingDownIcon, FileTextIcon, TableIcon } from 'lucide-vue-next'
import { api } from '../../lib/api'
import { useCategoryStore } from '../../stores/categories'
import type { DashboardSummary } from '../../types'
import { formatCurrency } from '../../lib/utils'
import CashFlowChart from '../../components/charts/CashFlowChart.vue'

const categoryStore = useCategoryStore()
const dashboard = ref<DashboardSummary | null>(null)
const activePeriod = ref('monthly')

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
  await categoryStore.fetchCategories()
  const { data } = await api.getDashboard()
  dashboard.value = data
})
</script>
