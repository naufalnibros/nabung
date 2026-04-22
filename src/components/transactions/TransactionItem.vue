<template>
  <div class="flex items-center gap-3 px-4 py-3 border-b border-white/10 last:border-0 active:bg-white/10 transition-colors">
    <!-- Category Icon -->
    <div
      class="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
      :style="{ backgroundColor: category?.color ? category.color + '20' : '#f1f5f9' }"
    >
      {{ category?.icon ?? '💸' }}
    </div>

    <!-- Info -->
    <div class="flex-1 min-w-0">
      <p class="text-sm font-medium text-white/90 truncate">{{ transaction.description }}</p>
      <p class="text-xs text-white/45 truncate">
        {{ category?.name ?? 'Lainnya' }} · {{ walletName }}
      </p>
    </div>

    <!-- Amount -->
    <div class="text-right flex-shrink-0">
      <p class="text-sm font-semibold" :class="amountColor">
        {{ amountPrefix }}{{ formatCurrency(transaction.amount) }}
      </p>
      <p class="text-[10px] text-white/45">{{ formatDate(transaction.date, 'relative') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Transaction } from '../../types'
import { useCategoryStore } from '../../stores/categories'
import { useWalletStore } from '../../stores/wallets'
import { formatCurrency, formatDate } from '../../lib/utils'

const props = defineProps<{ transaction: Transaction }>()

const categoryStore = useCategoryStore()
const walletStore = useWalletStore()

const category = computed(() => categoryStore.getCategoryById(props.transaction.categoryId))
const walletName = computed(() => walletStore.wallets.find(w => w.id === props.transaction.walletId)?.name ?? '')

const amountColor = computed(() => {
  if (props.transaction.type === 'income') return 'text-emerald-300'
  if (props.transaction.type === 'transfer') return 'text-blue-300'
  return 'text-red-300'
})

const amountPrefix = computed(() => {
  if (props.transaction.type === 'income') return '+'
  if (props.transaction.type === 'transfer') return '→'
  return '-'
})
</script>
