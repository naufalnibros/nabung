<template>
  <div class="min-h-full bg-transparent">
    <!-- Header -->
    <div class="glass-header px-5 pt-12 pb-5">
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-white">Tabungan</h1>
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
        <div class="flex-1 glass-surface rounded-ios p-3 text-center">
          <p class="text-xs text-white/55 mb-1">Aktif</p>
          <p class="text-lg font-bold text-primary-300">{{ savingsStore.activeGoals.length }}</p>
        </div>
        <div class="flex-1 glass-surface rounded-ios p-3 text-center">
          <p class="text-xs text-white/55 mb-1">Tercapai</p>
          <p class="text-lg font-bold text-emerald-400">{{ savingsStore.completedGoals.length }}</p>
        </div>
        <div class="flex-1 glass-surface rounded-ios p-3 text-center">
          <p class="text-xs text-white/55 mb-1">Total Tabungan</p>
          <p class="text-sm font-bold text-white/90">{{ formatCurrency(totalSaved, true) }}</p>
        </div>
      </div>
    </div>

    <!-- Goals list -->
    <div class="px-5 pt-4 pb-6 space-y-3">
      <div v-if="!savingsStore.goals.length" class="text-center py-16 text-white/45">
        <p class="text-4xl mb-3">🐷</p>
        <p class="font-medium">Belum ada target tabungan</p>
        <p class="text-sm mt-1">Mulai menabung untuk tujuan Anda</p>
        <button @click="showCreateModal = true" class="mt-4 text-white/70 font-medium text-sm">+ Buat Target</button>
      </div>

      <!-- Active goals -->
      <div v-if="savingsStore.activeGoals.length">
        <p class="text-xs font-semibold text-white/55 uppercase tracking-wide mb-2">Aktif</p>
        <div class="space-y-2">
          <GoalCard v-for="goal in savingsStore.activeGoals" :key="goal.id" :goal="goal" />
        </div>
      </div>

      <!-- Completed goals -->
      <div v-if="savingsStore.completedGoals.length" class="mt-4">
        <p class="text-xs font-semibold text-white/55 uppercase tracking-wide mb-2">Tercapai ✓</p>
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
