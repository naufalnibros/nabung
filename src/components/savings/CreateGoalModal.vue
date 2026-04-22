<template>
  <!-- Backdrop -->
  <Transition name="backdrop">
    <div v-if="modelValue" class="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" @click="emit('update:modelValue', false)" />
  </Transition>

  <!-- Modal -->
  <Transition name="modal">
    <div v-if="modelValue" class="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-white rounded-2xl z-50 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
      <!-- Header -->
      <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
        <h2 class="text-lg font-semibold text-slate-900">Buat Target Tabungan</h2>
        <button @click="emit('update:modelValue', false)" class="text-slate-400 p-1">
          <XIcon class="w-5 h-5" />
        </button>
      </div>

      <div class="px-5 py-4 space-y-4 overflow-y-auto flex-1">
        <!-- Goal name -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Nama Target</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="Contoh: Laptop Baru"
            class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-300"
          />
          <p v-if="errors.name" class="text-xs text-red-500 mt-1">{{ errors.name }}</p>
        </div>

        <!-- Target amount -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Nominal Target</label>
          <div class="flex items-center bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
            <span class="text-slate-500 text-sm mr-2 font-medium">Rp</span>
            <input
              v-model="targetInput"
              type="number"
              inputmode="numeric"
              placeholder="0"
              class="flex-1 bg-transparent text-slate-900 font-semibold text-lg outline-none placeholder:text-slate-300"
            />
          </div>
          <p v-if="errors.targetAmount" class="text-xs text-red-500 mt-1">{{ errors.targetAmount }}</p>
        </div>

        <!-- Deadline -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Target Tanggal Tercapai</label>
          <input v-model="form.deadline" type="date" :min="minDate" class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 transition-all" />
          <p v-if="errors.deadline" class="text-xs text-red-500 mt-1">{{ errors.deadline }}</p>
        </div>

        <!-- Source wallet -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Rekening Sumber</label>
          <select v-model="form.walletId" class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 transition-all">
            <option v-for="w in wallets" :key="w.id" :value="w.id">{{ w.icon }} {{ w.name }}</option>
          </select>
        </div>

        <!-- Note -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Catatan Motivasi <span class="text-slate-400">(opsional)</span></label>
          <input v-model="form.note" type="text" placeholder="Tulis motivasi Anda..." class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 transition-all placeholder:text-slate-300" />
        </div>

        <!-- Estimation callout -->
        <div v-if="monthlySaving > 0" class="bg-blue-50 border border-blue-200 rounded-ios p-3">
          <p class="text-xs text-blue-700">
            💡 Untuk mencapai target ini, Anda perlu menabung
            <strong>{{ formatCurrency(monthlySaving) }}</strong> per bulan.
          </p>
        </div>

        <!-- Shared toggle -->
        <div class="flex items-center justify-between bg-slate-50 rounded-ios px-4 py-3">
          <div>
            <p class="text-sm font-medium text-slate-800">Tabungan Bersama</p>
            <p class="text-xs text-slate-500">Undang orang lain untuk berkontribusi</p>
          </div>
          <button @click="form.isShared = !form.isShared" class="w-12 h-6 rounded-full transition-colors duration-200 relative" :class="form.isShared ? 'bg-primary-600' : 'bg-slate-300'">
            <div class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200" :class="form.isShared ? 'translate-x-6' : 'translate-x-0.5'" />
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="px-5 pb-6 pt-3 border-t border-slate-100 flex-shrink-0">
        <button @click="handleSave" :disabled="saving" class="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-semibold py-3.5 rounded-ios-lg transition-all active:scale-[0.98]">
          {{ saving ? 'Menyimpan...' : 'Buat Target Tabungan' }}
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
import { formatCurrency, estimateMonthlySaving } from '../../lib/utils'

const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void }>()

const savingsStore = useSavingsStore()
const walletStore = useWalletStore()

const saving = ref(false)
const targetInput = ref('')
const errors = ref<Record<string, string>>({})
const wallets = computed(() => walletStore.wallets)
const minDate = new Date().toISOString().split('T')[0]

const form = ref({
  name: '',
  targetAmount: 0,
  deadline: '',
  walletId: walletStore.defaultWallet?.id ?? '',
  note: '',
  isShared: false,
})

watch(targetInput, v => { form.value.targetAmount = parseFloat(v) || 0 })

const monthlySaving = computed(() => {
  if (!form.value.targetAmount || !form.value.deadline) return 0
  return estimateMonthlySaving(form.value.targetAmount, 0, form.value.deadline)
})

watch(() => props.modelValue, val => {
  if (val) {
    form.value = { name: '', targetAmount: 0, deadline: '', walletId: walletStore.defaultWallet?.id ?? '', note: '', isShared: false }
    targetInput.value = ''
    errors.value = {}
  }
})

function validate(): boolean {
  errors.value = {}
  if (!form.value.name.trim()) errors.value.name = 'Nama target wajib diisi'
  if (!form.value.targetAmount || form.value.targetAmount <= 0) errors.value.targetAmount = 'Nominal harus lebih dari 0'
  if (!form.value.deadline) errors.value.deadline = 'Pilih tanggal target'
  return Object.keys(errors.value).length === 0
}

async function handleSave() {
  if (!validate()) return
  saving.value = true
  try {
    await savingsStore.createGoal(form.value)
    emit('update:modelValue', false)
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: all 0.25s cubic-bezier(0.32,0.72,0,1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: translateY(-50%) scale(0.95); }
.backdrop-enter-active, .backdrop-leave-active { transition: opacity 0.25s ease; }
.backdrop-enter-from, .backdrop-leave-to { opacity: 0; }
</style>
