<template>
  <RouterLink :to="`/budget/${budget.id}`" class="block">
    <div class="bg-white rounded-ios-xl shadow-ios-card p-4" :class="compact ? '' : ''">
      <div class="flex items-start justify-between mb-3">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full flex items-center justify-center" :style="{ backgroundColor: budget.color + '20' }">
            <span class="text-base">{{ categoryIcon }}</span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <p class="text-sm font-semibold text-slate-800">{{ budget.name }}</p>
              <span v-if="budget.isShared" class="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded-full font-medium">Bersama</span>
            </div>
            <p class="text-xs text-slate-500">{{ formatCurrency(budget.spent) }} / {{ formatCurrency(budget.limit) }}</p>
          </div>
        </div>
        <span class="text-xs font-semibold px-2 py-1 rounded-full" :class="statusClass">
          {{ percent }}%
        </span>
      </div>

      <!-- Progress Bar -->
      <div class="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-700"
          :class="progressColor"
          :style="{ width: `${percent}%` }"
        />
      </div>

      <!-- Remaining -->
      <div class="flex justify-between items-center mt-2" v-if="!compact">
        <span class="text-xs text-slate-500">Sisa anggaran</span>
        <span class="text-xs font-semibold" :class="remaining >= 0 ? 'text-slate-700' : 'text-red-600'">
          {{ formatCurrency(Math.abs(remaining)) }}
          <span v-if="remaining < 0" class="text-red-500"> (melebihi)</span>
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Budget } from '../../types'
import { formatCurrency, formatPercent, getProgressColor, getBudgetStatusColor } from '../../lib/utils'
import { useCategoryStore } from '../../stores/categories'

const props = defineProps<{ budget: Budget & { percent?: number; remaining?: number }; compact?: boolean }>()

const categoryStore = useCategoryStore()

const percent = computed(() => props.budget.percent ?? formatPercent(props.budget.spent, props.budget.limit))
const remaining = computed(() => props.budget.remaining ?? (props.budget.limit - props.budget.spent))
const progressColor = computed(() => getProgressColor(percent.value))
const statusClass = computed(() => getBudgetStatusColor(percent.value))
const categoryIcon = computed(() => categoryStore.getCategoryById(props.budget.categoryId)?.icon ?? '💰')
</script>
