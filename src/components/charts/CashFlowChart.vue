<template>
  <div class="flex flex-col items-end" :style="{ height: `${chartHeight}px` }">
    <div class="flex items-end gap-1 h-full w-full">
      <div
        v-for="(point, i) in data"
        :key="i"
        class="flex-1 flex flex-col items-center gap-0.5 h-full justify-end"
      >
        <!-- Bars -->
        <div class="w-full flex gap-0.5 items-end" :style="{ height: `${barAreaHeight}px` }">
          <div
            class="flex-1 rounded-t-sm bg-emerald-400 transition-all duration-500"
            :style="{ height: `${getBarHeight(point.income)}px` }"
            :title="`Pemasukan: ${formatCurrency(point.income)}`"
          />
          <div
            class="flex-1 rounded-t-sm bg-red-400 transition-all duration-500"
            :style="{ height: `${getBarHeight(point.expense)}px` }"
            :title="`Pengeluaran: ${formatCurrency(point.expense)}`"
          />
        </div>
        <!-- Label -->
        <span class="text-[10px] text-slate-400 font-medium">{{ point.label }}</span>
      </div>
    </div>
    <!-- Legend -->
    <div class="flex gap-4 mt-2">
      <div class="flex items-center gap-1.5">
        <div class="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
        <span class="text-[11px] text-slate-500">Pemasukan</span>
      </div>
      <div class="flex items-center gap-1.5">
        <div class="w-2.5 h-2.5 rounded-sm bg-red-400" />
        <span class="text-[11px] text-slate-500">Pengeluaran</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CashFlowPoint } from '../../types'
import { formatCurrency } from '../../lib/utils'

const props = defineProps<{ data: CashFlowPoint[] }>()

const chartHeight = 140
const barAreaHeight = 100

const maxValue = computed(() => {
  const all = props.data.flatMap(p => [p.income, p.expense])
  return Math.max(...all, 1)
})

function getBarHeight(value: number): number {
  return Math.max(Math.round((value / maxValue.value) * barAreaHeight), 2)
}
</script>
