<template>
  <div class="min-h-full bg-slate-100">
    <!-- Header -->
    <div class="bg-white px-5 pt-12 pb-5 border-b border-slate-100">
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-slate-900">Tabungan</h1>
        <button
          @click="showCreateModal = true"
          class="flex items-center gap-1.5 bg-primary-600 text-white text-sm font-medium px-3.5 py-2 rounded-xl active:scale-95 transition-transform"
        >
          <PlusIcon class="w-4 h-4" />
          Buat Target
        </button>
      </div>

      <!-- Stats -->
      <div class="flex gap-3 mt-4">
        <div class="flex-1 bg-slate-50 rounded-ios p-3 text-center">
          <p class="text-xs text-slate-500 mb-1">Aktif</p>
          <p class="text-lg font-bold text-primary-600">{{ savingsStore.activeGoals.length }}</p>
        </div>
        <div class="flex-1 bg-slate-50 rounded-ios p-3 text-center">
          <p class="text-xs text-slate-500 mb-1">Tercapai</p>
          <p class="text-lg font-bold text-emerald-600">{{ savingsStore.completedGoals.length }}</p>
        </div>
        <div class="flex-1 bg-slate-50 rounded-ios p-3 text-center">
          <p class="text-xs text-slate-500 mb-1">Total Tabungan</p>
          <p class="text-sm font-bold text-slate-800">{{ formatCurrency(totalSaved, true) }}</p>
        </div>
      </div>
    </div>

    <!-- Goals list -->
    <div class="px-5 pt-4 pb-6 space-y-3">
      <div v-if="!savingsStore.goals.length" class="text-center py-16 text-slate-400">
        <p class="text-4xl mb-3">🐷</p>
        <p class="font-medium">Belum ada target tabungan</p>
        <p class="text-sm mt-1">Mulai menabung untuk tujuan Anda</p>
        <button @click="showCreateModal = true" class="mt-4 text-primary-600 font-medium text-sm">+ Buat Target</button>
      </div>

      <!-- Active goals -->
      <div v-if="savingsStore.activeGoals.length">
        <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Aktif</p>
        <div class="space-y-2">
          <GoalCard v-for="goal in savingsStore.activeGoals" :key="goal.id" :goal="goal" />
        </div>
      </div>

      <!-- Completed goals -->
      <div v-if="savingsStore.completedGoals.length" class="mt-4">
        <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Tercapai ✓</p>
        <div class="space-y-2">
          <GoalCard v-for="goal in savingsStore.completedGoals" :key="goal.id" :goal="goal" />
        </div>
      </div>
    </div>

    <!-- Create Goal Modal -->
    <Teleport to="body">
      <CreateGoalModal v-model="showCreateModal" />
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { PlusIcon } from 'lucide-vue-next'
import { useSavingsStore } from '../../stores/savings'
import { useWalletStore } from '../../stores/wallets'
import { formatCurrency } from '../../lib/utils'
import GoalCard from '../../components/savings/GoalCard.vue'
import CreateGoalModal from '../../components/savings/CreateGoalModal.vue'

const savingsStore = useSavingsStore()
const walletStore = useWalletStore()
const showCreateModal = ref(false)

const totalSaved = computed(() =>
  savingsStore.goals.reduce((s, g) => s + g.currentAmount, 0)
)

onMounted(async () => {
  await Promise.all([savingsStore.fetchGoals(), walletStore.fetchWallets()])
})
</script>
