<template>
  <!-- Backdrop -->
  <Transition name="backdrop">
    <div v-if="modelValue" class="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm" @click="emit('update:modelValue', false)" />
  </Transition>

  <!-- Sheet -->
  <Transition name="sheet">
    <div v-if="modelValue" class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white rounded-t-2xl z-50 shadow-ios-sheet">
      <div class="flex justify-center pt-3 pb-2">
        <div class="w-10 h-1 bg-slate-300 rounded-full" />
      </div>
      <div class="flex items-center justify-between px-5 pb-4 border-b border-slate-100">
        <h2 class="text-lg font-semibold text-slate-900">Tambah Dana</h2>
        <button @click="emit('update:modelValue', false)" class="text-slate-400 p-1">
          <XIcon class="w-5 h-5" />
        </button>
      </div>
      <div class="px-5 pt-4 pb-8 space-y-4">
        <!-- Goal info -->
        <div class="bg-amber-50 rounded-ios px-4 py-3 flex justify-between">
          <span class="text-sm text-amber-700">{{ goal.name }}</span>
          <span class="text-sm font-semibold text-amber-700">{{ formatPercent(goal.currentAmount, goal.targetAmount) }}%</span>
        </div>

        <!-- Amount -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Nominal Setoran</label>
          <div class="flex items-center bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
            <span class="text-slate-500 text-sm mr-2 font-medium">Rp</span>
            <input
              v-model="amountInput"
              type="number"
              inputmode="numeric"
              placeholder="0"
              class="flex-1 bg-transparent text-slate-900 font-semibold text-xl outline-none placeholder:text-slate-300"
              autofocus
            />
          </div>
          <p v-if="errors.amount" class="text-xs text-red-500 mt-1">{{ errors.amount }}</p>
        </div>

        <!-- Wallet balance -->
        <div class="flex justify-between text-xs text-slate-500 px-1">
          <span>Saldo {{ walletName }}</span>
          <span class="font-medium text-slate-700">{{ formatCurrency(walletBalance) }}</span>
        </div>

        <!-- Note -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Catatan <span class="text-slate-400">(opsional)</span></label>
          <input v-model="note" type="text" placeholder="Contoh: Bonus bulan ini" class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 transition-all placeholder:text-slate-300" />
        </div>

        <!-- Confirm modal -->
        <div v-if="showConfirm" class="bg-slate-50 rounded-ios p-4 space-y-2">
          <p class="text-sm font-semibold text-slate-800">Konfirmasi Setoran</p>
          <div class="flex justify-between text-sm">
            <span class="text-slate-500">Nominal</span>
            <span class="font-semibold text-emerald-600">+{{ formatCurrency(amount) }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-slate-500">Saldo setelah</span>
            <span class="font-semibold text-slate-800">{{ formatCurrency(walletBalance - amount) }}</span>
          </div>
          <div class="flex gap-2 mt-3">
            <button @click="showConfirm = false" class="flex-1 py-2.5 rounded-ios border border-slate-200 text-sm text-slate-600 font-medium">Batal</button>
            <button @click="handleConfirm" :disabled="saving" class="flex-1 py-2.5 rounded-ios bg-amber-500 text-white text-sm font-semibold disabled:opacity-50">
              {{ saving ? 'Menyimpan...' : 'Konfirmasi' }}
            </button>
          </div>
        </div>

        <button v-else @click="handleSave" class="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3.5 rounded-ios-lg transition-all active:scale-[0.98]">
          Simpan Setoran
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { XIcon } from 'lucide-vue-next'
import { useSavingsStore } from '../../stores/savings'
import { useWalletStore } from '../../stores/wallets'
import type { SavingsGoal } from '../../types'
import { formatCurrency, formatPercent } from '../../lib/utils'

const props = defineProps<{ modelValue: boolean; goal: SavingsGoal }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void }>()

const savingsStore = useSavingsStore()
const walletStore = useWalletStore()

const amountInput = ref('')
const note = ref('')
const saving = ref(false)
const showConfirm = ref(false)
const errors = ref<Record<string, string>>({})

const amount = computed(() => parseFloat(amountInput.value) || 0)
const walletBalance = computed(() => walletStore.wallets.find(w => w.id === props.goal.walletId)?.balance ?? 0)
const walletName = computed(() => walletStore.wallets.find(w => w.id === props.goal.walletId)?.name ?? '')

watch(() => props.modelValue, val => {
  if (val) { amountInput.value = ''; note.value = ''; showConfirm.value = false; errors.value = {} }
})

function handleSave() {
  errors.value = {}
  if (!amount.value || amount.value <= 0) { errors.value.amount = 'Nominal harus lebih dari 0'; return }
  showConfirm.value = true
}

async function handleConfirm() {
  saving.value = true
  try {
    await savingsStore.topUp({ goalId: props.goal.id, amount: amount.value, note: note.value, walletId: props.goal.walletId })
    await walletStore.fetchWallets()
    emit('update:modelValue', false)
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.sheet-enter-active, .sheet-leave-active { transition: transform 0.3s cubic-bezier(0.32,0.72,0,1); }
.sheet-enter-from, .sheet-leave-to { transform: translateX(-50%) translateY(100%); }
.backdrop-enter-active, .backdrop-leave-active { transition: opacity 0.3s ease; }
.backdrop-enter-from, .backdrop-leave-to { opacity: 0; }
</style>
