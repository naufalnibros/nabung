<template>
  <RouterLink :to="`/savings/${goal.id}`" class="block">
    <div class="glass-card rounded-ios-xl p-4">
      <div class="flex items-start justify-between mb-3">
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-0.5">
            <p class="text-sm font-semibold text-white/90">{{ goal.name }}</p>
            <span v-if="goal.isShared" class="text-[10px] bg-white/15 text-white/75 px-1.5 py-0.5 rounded-full font-medium border border-white/20">Bersama</span>
            <span v-if="goal.status === 'completed'" class="text-[10px] bg-emerald-500/25 text-emerald-300 px-1.5 py-0.5 rounded-full font-medium border border-emerald-400/30">✓ Tercapai</span>
          </div>
          <p class="text-xs text-white/55">
            {{ formatCurrency(goal.currentAmount) }} dari {{ formatCurrency(goal.targetAmount) }}
          </p>
        </div>
        <span class="text-sm font-bold" :class="percent >= 100 ? 'text-emerald-400' : 'text-primary-300'">
          {{ percent }}%
        </span>
      </div>

      <!-- Progress Bar -->
      <div class="h-2 bg-white/15 rounded-full overflow-hidden mb-2">
        <div
          class="h-full rounded-full transition-all duration-700"
          :class="percent >= 100 ? 'bg-emerald-500/150' : 'bg-saving'"
          :style="{ width: `${percent}%` }"
        />
      </div>

      <div v-if="!compact" class="flex justify-between items-center">
        <span class="text-xs text-white/55">Tenggat: {{ formatDate(goal.deadline) }}</span>
        <span class="text-xs text-white/55">Sisa: {{ formatCurrency(Math.max(goal.targetAmount - goal.currentAmount, 0), true) }}</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SavingsGoal } from '../../types'
import { formatCurrency, formatDate, formatPercent } from '../../lib/utils'

const props = defineProps<{ goal: SavingsGoal; compact?: boolean }>()

const percent = computed(() => formatPercent(props.goal.currentAmount, props.goal.targetAmount))
</script>
