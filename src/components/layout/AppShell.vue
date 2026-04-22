<template>
  <div class="flex flex-col h-screen max-w-md mx-auto bg-white relative overflow-hidden">
    <!-- Main content area -->
    <main class="flex-1 overflow-y-auto no-scrollbar pb-20">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <!-- Bottom Navigation Bar (iOS style) -->
    <nav class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-ios-nav z-50 safe-bottom">
      <div class="flex items-center justify-around px-2 pt-2 pb-1">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.name"
          :to="tab.to"
          class="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all duration-200 min-w-[56px]"
          :class="isActive(tab.to) ? 'text-primary-600' : 'text-slate-400 hover:text-slate-600'"
        >
          <component :is="tab.icon" class="w-6 h-6 transition-transform duration-200" :class="isActive(tab.to) ? 'scale-110' : ''" />
          <span class="text-[10px] font-medium leading-tight">{{ tab.label }}</span>
          <span v-if="isActive(tab.to)" class="absolute top-0 w-8 h-0.5 bg-primary-500 rounded-full" />
        </RouterLink>
      </div>
    </nav>

    <!-- FAB: Quick Add Transaction -->
    <button
      @click="showAddTransaction = true"
      class="fixed bottom-20 right-4 w-14 h-14 bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      style="box-shadow: 0 4px 20px rgba(2,132,199,0.4)"
    >
      <PlusIcon class="w-7 h-7" />
    </button>

    <!-- Quick Add Transaction Bottom Sheet -->
    <Teleport to="body">
      <AddTransactionSheet v-model="showAddTransaction" />
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  HomeIcon,
  ArrowLeftRightIcon,
  WalletIcon,
  PiggyBankIcon,
  BarChart3Icon,
  PlusIcon,
} from 'lucide-vue-next'
import AddTransactionSheet from '../transactions/AddTransactionSheet.vue'

const route = useRoute()
const showAddTransaction = ref(false)

const tabs = [
  { name: 'dashboard', to: '/', label: 'Beranda', icon: HomeIcon },
  { name: 'transactions', to: '/transactions', label: 'Transaksi', icon: ArrowLeftRightIcon },
  { name: 'budget', to: '/budget', label: 'Anggaran', icon: WalletIcon },
  { name: 'savings', to: '/savings', label: 'Tabungan', icon: PiggyBankIcon },
  { name: 'reports', to: '/reports', label: 'Laporan', icon: BarChart3Icon },
]

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
