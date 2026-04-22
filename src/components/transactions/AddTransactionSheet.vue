<template>
  <!-- Backdrop -->
  <Transition name="backdrop">
    <div
      v-if="modelValue"
      class="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
      @click="emit('update:modelValue', false)"
    />
  </Transition>

  <!-- Sheet -->
  <Transition name="sheet">
    <div
      v-if="modelValue"
      class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white rounded-t-2xl z-50 shadow-ios-sheet pb-safe"
    >
      <!-- Handle -->
      <div class="flex justify-center pt-3 pb-2">
        <div class="w-10 h-1 bg-slate-300 rounded-full" />
      </div>

      <!-- Header -->
      <div class="flex items-center justify-between px-5 pb-4 border-b border-slate-100">
        <h2 class="text-lg font-semibold text-slate-900">Catat Transaksi</h2>
        <button @click="emit('update:modelValue', false)" class="text-slate-400 hover:text-slate-600 p-1">
          <XIcon class="w-5 h-5" />
        </button>
      </div>

      <!-- Transaction Type Tabs -->
      <div class="flex gap-2 px-5 pt-4">
        <button
          v-for="t in types"
          :key="t.value"
          @click="form.type = t.value"
          class="flex-1 py-2 rounded-xl text-sm font-medium transition-all"
          :class="form.type === t.value ? t.activeClass : 'bg-slate-100 text-slate-500'"
        >
          {{ t.label }}
        </button>
      </div>

      <!-- Form -->
      <div class="px-5 pt-4 pb-6 space-y-4">
        <!-- Amount -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Nominal</label>
          <div class="flex items-center bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
            <span class="text-slate-500 text-sm mr-2 font-medium">Rp</span>
            <input
              v-model="amountInput"
              type="number"
              inputmode="numeric"
              placeholder="0"
              class="flex-1 bg-transparent text-slate-900 font-semibold text-lg outline-none placeholder:text-slate-300"
            />
          </div>
          <p v-if="errors.amount" class="text-xs text-red-500 mt-1">{{ errors.amount }}</p>
        </div>

        <!-- Category -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Kategori</label>
          <select
            v-model="form.categoryId"
            class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
          >
            <option value="">Pilih kategori...</option>
            <option v-for="cat in filteredCategories" :key="cat.id" :value="cat.id">
              {{ cat.icon }} {{ cat.name }}
            </option>
          </select>
          <p v-if="errors.categoryId" class="text-xs text-red-500 mt-1">{{ errors.categoryId }}</p>
        </div>

        <!-- Wallet -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">
            {{ form.type === 'transfer' ? 'Dari Rekening' : 'Rekening' }}
          </label>
          <select
            v-model="form.walletId"
            class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
          >
            <option v-for="w in walletStore.wallets" :key="w.id" :value="w.id">
              {{ w.icon }} {{ w.name }} ({{ formatCurrency(w.balance, true) }})
            </option>
          </select>
        </div>

        <!-- To Wallet (transfer only) -->
        <div v-if="form.type === 'transfer'">
          <label class="text-xs font-medium text-slate-500 mb-1 block">Ke Rekening</label>
          <select
            v-model="form.toWalletId"
            class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
          >
            <option value="">Pilih rekening tujuan...</option>
            <option v-for="w in walletStore.wallets.filter(w => w.id !== form.walletId)" :key="w.id" :value="w.id">
              {{ w.icon }} {{ w.name }}
            </option>
          </select>
        </div>

        <!-- Description -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Keterangan</label>
          <input
            v-model="form.description"
            type="text"
            placeholder="Tulis keterangan..."
            class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-300"
          />
          <p v-if="errors.description" class="text-xs text-red-500 mt-1">{{ errors.description }}</p>
        </div>

        <!-- Date -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Tanggal</label>
          <input
            v-model="form.date"
            type="date"
            class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
          />
        </div>

        <!-- Save Button -->
        <button
          @click="handleSave"
          :disabled="saving"
          class="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-semibold py-3.5 rounded-ios-lg transition-all active:scale-[0.98]"
        >
          <span v-if="saving">Menyimpan...</span>
          <span v-else>Simpan Transaksi</span>
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { XIcon } from 'lucide-vue-next'
import { useCategoryStore } from '../../stores/categories'
import { useWalletStore } from '../../stores/wallets'
import { useTransactionStore } from '../../stores/transactions'
import type { TransactionType } from '../../types'
import { formatCurrency } from '../../lib/utils'

const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void }>()

const categoryStore = useCategoryStore()
const walletStore = useWalletStore()
const transactionStore = useTransactionStore()

const saving = ref(false)
const amountInput = ref('')
const errors = ref<Record<string, string>>({})

const form = ref({
  type: 'expense' as TransactionType,
  amount: 0,
  categoryId: '',
  walletId: walletStore.defaultWallet?.id ?? '',
  toWalletId: '',
  description: '',
  date: new Date().toISOString().split('T')[0],
})

const types = [
  { value: 'expense' as TransactionType, label: '💸 Pengeluaran', activeClass: 'bg-red-100 text-red-700' },
  { value: 'income' as TransactionType, label: '💰 Pemasukan', activeClass: 'bg-emerald-100 text-emerald-700' },
  { value: 'transfer' as TransactionType, label: '🔄 Transfer', activeClass: 'bg-indigo-100 text-indigo-700' },
]

const filteredCategories = computed(() => {
  return categoryStore.categories.filter(c => c.type === form.value.type || c.type === 'both')
})

watch(amountInput, (v) => {
  form.value.amount = parseFloat(v) || 0
})

watch(() => props.modelValue, (val) => {
  if (val) {
    form.value.type = 'expense'
    form.value.categoryId = ''
    form.value.description = ''
    form.value.date = new Date().toISOString().split('T')[0]
    amountInput.value = ''
    errors.value = {}
  }
})

function validate(): boolean {
  errors.value = {}
  if (!form.value.amount || form.value.amount <= 0) errors.value.amount = 'Nominal harus lebih dari 0'
  if (!form.value.categoryId && form.value.type !== 'transfer') errors.value.categoryId = 'Pilih kategori terlebih dahulu'
  if (!form.value.description.trim()) errors.value.description = 'Keterangan tidak boleh kosong'
  return Object.keys(errors.value).length === 0
}

async function handleSave() {
  if (!validate()) return
  saving.value = true
  try {
    await transactionStore.addTransaction({
      type: form.value.type,
      amount: form.value.amount,
      categoryId: form.value.categoryId || 'cat-other-exp',
      walletId: form.value.walletId,
      toWalletId: form.value.toWalletId || undefined,
      description: form.value.description,
      date: form.value.date,
    })
    await walletStore.fetchWallets()
    emit('update:modelValue', false)
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.sheet-enter-active,
.sheet-leave-active {
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}
.sheet-enter-from,
.sheet-leave-to {
  transform: translateX(-50%) translateY(100%);
}

.backdrop-enter-active,
.backdrop-leave-active {
  transition: opacity 0.3s ease;
}
.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
}
</style>
