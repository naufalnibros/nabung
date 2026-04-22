<template>
  <div class="min-h-full bg-slate-100" v-if="goal">
    <!-- Header -->
    <div class="bg-white px-5 pt-12 pb-5 border-b border-slate-100">
      <div class="flex items-center gap-3 mb-4">
        <RouterLink to="/savings" class="text-slate-400">
          <ChevronLeftIcon class="w-6 h-6" />
        </RouterLink>
        <h1 class="text-xl font-bold text-slate-900 flex-1">{{ goal.name }}</h1>
      </div>

      <!-- Progress summary card -->
      <div class="bg-gradient-to-br from-amber-500 to-orange-500 text-white rounded-ios-xl p-4">
        <div class="flex justify-between mb-4">
          <div>
            <p class="text-amber-100 text-xs mb-1">Terkumpul</p>
            <p class="text-2xl font-bold">{{ formatCurrency(goal.currentAmount) }}</p>
          </div>
          <div class="text-right">
            <p class="text-amber-100 text-xs mb-1">Target</p>
            <p class="text-2xl font-bold">{{ formatCurrency(goal.targetAmount) }}</p>
          </div>
        </div>
        <!-- Progress bar -->
        <div class="h-3 bg-white/25 rounded-full overflow-hidden mb-2">
          <div
            class="h-full rounded-full transition-all duration-700"
            :class="goal.status === 'completed' ? 'bg-emerald-300' : 'bg-white'"
            :style="{ width: `${percent}%` }"
          />
        </div>
        <div class="flex justify-between items-center">
          <span class="text-xs text-amber-100">{{ percent }}% tercapai</span>
          <span class="text-xs font-semibold text-white">
            <span v-if="goal.status !== 'completed'">Sisa {{ formatCurrency(goal.targetAmount - goal.currentAmount, true) }}</span>
            <span v-else>🎉 Target tercapai!</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Milestone tracker -->
    <div class="px-5 mt-4">
      <h2 class="font-semibold text-slate-800 mb-3">Pencapaian</h2>
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4">
        <div class="flex items-center justify-between">
          <div v-for="(milestone, i) in milestones" :key="milestone.percent" class="flex flex-col items-center flex-1">
            <div class="relative flex items-center w-full" v-if="i < milestones.length - 1">
              <div
                class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold z-10 flex-shrink-0"
                :class="percent >= milestone.percent ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'"
              >
                {{ milestone.percent >= 100 ? '🏆' : '✓' }}
              </div>
              <div class="flex-1 h-0.5 mx-1" :class="percent >= milestones[i+1].percent ? 'bg-emerald-400' : 'bg-slate-200'" />
            </div>
            <div v-else class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" :class="percent >= 100 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'">
              🏆
            </div>
            <span class="text-[10px] text-slate-500 mt-1">{{ milestone.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Details -->
    <div class="px-5 mt-4">
      <div class="bg-white rounded-ios-xl shadow-ios-card p-4 space-y-3">
        <div class="flex justify-between">
          <span class="text-sm text-slate-500">Tenggat</span>
          <span class="text-sm font-medium text-slate-800">{{ formatDate(goal.deadline, 'long') }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-sm text-slate-500">Rekening Sumber</span>
          <span class="text-sm font-medium text-slate-800">{{ walletName }}</span>
        </div>
        <div v-if="goal.note" class="flex justify-between">
          <span class="text-sm text-slate-500">Catatan</span>
          <span class="text-sm font-medium text-slate-800 text-right max-w-[60%]">{{ goal.note }}</span>
        </div>
        <div v-if="monthlySaving > 0 && goal.status === 'active'" class="pt-2 border-t border-slate-100">
          <p class="text-xs text-blue-600 bg-blue-50 rounded-ios px-3 py-2">
            💡 Perlu menabung ±<strong>{{ formatCurrency(monthlySaving, true) }}</strong>/bulan untuk mencapai target.
          </p>
        </div>
      </div>
    </div>

    <!-- Top-up button -->
    <div v-if="goal.status === 'active'" class="px-5 mt-4">
      <button
        @click="showTopUp = true"
        class="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3.5 rounded-ios-lg transition-all active:scale-[0.98] shadow-md"
        style="box-shadow: 0 4px 16px rgba(245,158,11,0.35)"
      >
        + Tambah Dana
      </button>
    </div>

    <!-- Contribution history -->
    <div class="px-5 mt-4 pb-6">
      <h2 class="font-semibold text-slate-800 mb-3">Riwayat Setoran</h2>
      <div class="bg-white rounded-ios-xl shadow-ios-card overflow-hidden">
        <div
          v-for="c in [...goal.contributions].reverse()"
          :key="c.id"
          class="flex items-center gap-3 px-4 py-3 border-b border-slate-50 last:border-0"
        >
          <div class="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-sm font-bold text-amber-700">
            {{ c.userName[0] }}
          </div>
          <div class="flex-1">
            <p class="text-sm font-medium text-slate-800">{{ c.userName }}</p>
            <p class="text-xs text-slate-400">{{ c.note ?? 'Setoran' }} · {{ formatDate(c.date, 'short') }}</p>
          </div>
          <p class="text-sm font-semibold text-emerald-600">+{{ formatCurrency(c.amount, true) }}</p>
        </div>
        <div v-if="!goal.contributions.length" class="py-8 text-center text-slate-400 text-sm">
          Belum ada setoran
        </div>
      </div>
    </div>

    <!-- Top-Up Bottom Sheet -->
    <Teleport to="body">
      <TopUpSheet v-model="showTopUp" :goal="goal" />
    </Teleport>
  </div>

  <div v-else class="flex items-center justify-center min-h-screen text-slate-400">
    Target tidak ditemukan
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronLeftIcon } from 'lucide-vue-next'
import { useSavingsStore } from '../../stores/savings'
import { useWalletStore } from '../../stores/wallets'
import { formatCurrency, formatDate, formatPercent, estimateMonthlySaving } from '../../lib/utils'
import TopUpSheet from '../../components/savings/TopUpSheet.vue'

const route = useRoute()
const savingsStore = useSavingsStore()
const walletStore = useWalletStore()
const showTopUp = ref(false)

const goal = computed(() => savingsStore.getGoalById(route.params.id as string))
const percent = computed(() => goal.value ? formatPercent(goal.value.currentAmount, goal.value.targetAmount) : 0)
const walletName = computed(() => walletStore.wallets.find(w => w.id === goal.value?.walletId)?.name ?? '')
const monthlySaving = computed(() => {
  if (!goal.value || goal.value.status !== 'active') return 0
  return estimateMonthlySaving(goal.value.targetAmount, goal.value.currentAmount, goal.value.deadline)
})

const milestones = [
  { percent: 0, label: 'Mulai' },
  { percent: 25, label: '25%' },
  { percent: 50, label: '50%' },
  { percent: 75, label: '75%' },
  { percent: 100, label: '100%' },
]

onMounted(async () => {
  await Promise.all([savingsStore.fetchGoals(), walletStore.fetchWallets()])
})
</script>
