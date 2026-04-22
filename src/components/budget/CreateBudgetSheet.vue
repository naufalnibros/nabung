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
        <h2 class="text-lg font-semibold text-slate-900">Buat Anggaran</h2>
        <button @click="emit('update:modelValue', false)" class="text-slate-400 p-1">
          <XIcon class="w-5 h-5" />
        </button>
      </div>

      <div class="px-5 pt-4 pb-8 space-y-4 overflow-y-auto max-h-[70vh]">
        <!-- Name -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Nama Anggaran</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="Contoh: Makan & Minum"
            class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all placeholder:text-slate-300"
          />
          <p v-if="errors.name" class="text-xs text-red-500 mt-1">{{ errors.name }}</p>
        </div>

        <!-- Category -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Kategori</label>
          <select v-model="form.categoryId" class="w-full bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all">
            <option value="">Pilih kategori...</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.icon }} {{ cat.name }}</option>
          </select>
          <p v-if="errors.categoryId" class="text-xs text-red-500 mt-1">{{ errors.categoryId }}</p>
        </div>

        <!-- Limit Amount -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Limit Anggaran</label>
          <div class="flex items-center bg-slate-50 border border-slate-200 rounded-ios px-4 py-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
            <span class="text-slate-500 text-sm mr-2 font-medium">Rp</span>
            <input
              v-model="limitInput"
              type="number"
              inputmode="numeric"
              placeholder="0"
              class="flex-1 bg-transparent text-slate-900 font-semibold text-lg outline-none placeholder:text-slate-300"
            />
          </div>
          <p v-if="errors.limit" class="text-xs text-red-500 mt-1">{{ errors.limit }}</p>
        </div>

        <!-- Period -->
        <div>
          <label class="text-xs font-medium text-slate-500 mb-1 block">Periode</label>
          <div class="flex gap-2">
            <button
              v-for="p in periods"
              :key="p.value"
              @click="form.period = p.value"
              class="flex-1 py-2.5 rounded-ios text-sm font-medium border transition-all"
              :class="form.period === p.value ? 'bg-primary-50 border-primary-300 text-primary-700' : 'bg-slate-50 border-slate-200 text-slate-600'"
            >
              {{ p.label }}
            </button>
          </div>
        </div>

        <!-- Date Range -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-xs font-medium text-slate-500 mb-1 block">Mulai</label>
            <input v-model="form.startDate" type="date" class="w-full bg-slate-50 border border-slate-200 rounded-ios px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-primary-400 transition-all" />
          </div>
          <div>
            <label class="text-xs font-medium text-slate-500 mb-1 block">Selesai</label>
            <input v-model="form.endDate" type="date" class="w-full bg-slate-50 border border-slate-200 rounded-ios px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-primary-400 transition-all" />
          </div>
        </div>

        <!-- Shared toggle -->
        <div class="flex items-center justify-between bg-slate-50 rounded-ios px-4 py-3">
          <div>
            <p class="text-sm font-medium text-slate-800">Anggaran Bersama</p>
            <p class="text-xs text-slate-500">Izinkan anggota lain berkontribusi</p>
          </div>
          <button
            @click="form.isShared = !form.isShared"
            class="w-12 h-6 rounded-full transition-colors duration-200 relative"
            :class="form.isShared ? 'bg-primary-600' : 'bg-slate-300'"
          >
            <div
              class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
              :class="form.isShared ? 'translate-x-6' : 'translate-x-0.5'"
            />
          </button>
        </div>

        <button
          @click="handleSave"
          :disabled="saving"
          class="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-semibold py-3.5 rounded-ios-lg transition-all active:scale-[0.98]"
        >
          {{ saving ? 'Menyimpan...' : 'Simpan Anggaran' }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { XIcon } from 'lucide-vue-next'
import { useBudgetStore } from '../../stores/budgets'
import { useCategoryStore } from '../../stores/categories'
import type { BudgetPeriod } from '../../types'

const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void }>()

const budgetStore = useBudgetStore()
const categoryStore = useCategoryStore()

const saving = ref(false)
const limitInput = ref('')
const errors = ref<Record<string, string>>({})

const today = new Date()
const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0]
const lastOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0]

const form = ref({
  name: '',
  categoryId: '',
  limit: 0,
  period: 'monthly' as BudgetPeriod,
  startDate: firstOfMonth,
  endDate: lastOfMonth,
  isShared: false,
})

const periods = [
  { value: 'monthly' as BudgetPeriod, label: '📅 Bulanan' },
  { value: 'weekly' as BudgetPeriod, label: '📆 Mingguan' },
]

const categories = computed(() => categoryStore.categories.filter(c => c.type === 'expense' || c.type === 'both'))

watch(limitInput, v => { form.value.limit = parseFloat(v) || 0 })

watch(() => props.modelValue, (val) => {
  if (val) {
    form.value = { name: '', categoryId: '', limit: 0, period: 'monthly', startDate: firstOfMonth, endDate: lastOfMonth, isShared: false }
    limitInput.value = ''
    errors.value = {}
  }
})

function validate(): boolean {
  errors.value = {}
  if (!form.value.name.trim()) errors.value.name = 'Nama anggaran wajib diisi'
  if (!form.value.categoryId) errors.value.categoryId = 'Pilih kategori'
  if (!form.value.limit || form.value.limit <= 0) errors.value.limit = 'Limit harus lebih dari 0'
  return Object.keys(errors.value).length === 0
}

async function handleSave() {
  if (!validate()) return
  saving.value = true
  try {
    await budgetStore.createBudget(form.value)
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
