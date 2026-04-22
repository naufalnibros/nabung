<template>
  <div class="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden">
    <!-- Main content area -->
    <main
      id="main-scroll"
      class="flex-1 overflow-y-auto no-scrollbar transition-all"
      :class="showNav ? 'pb-20' : 'pb-0'"
    >
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <!-- Bottom Navigation Bar with center-docked FAB -->
    <Transition name="nav-slide">
      <nav
        v-if="showNav"
        class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md glass-header shadow-ios-nav z-50 safe-bottom"
      >
        <div class="flex items-center justify-around px-2 pt-2 pb-1">

          <!-- Left tabs: Beranda, Anggaran -->
          <RouterLink
            v-for="tab in leftTabs"
            :key="tab.name"
            :to="tab.to"
            class="flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all duration-200 min-w-[56px] relative"
            :class="isActive(tab.to) ? 'text-white' : 'text-white/40 hover:text-white/65'"
          >
            <component :is="tab.icon" class="w-6 h-6 transition-transform duration-200" :class="isActive(tab.to) ? 'scale-110' : ''" />
            <span class="text-[10px] font-medium leading-tight">{{ tab.label }}</span>
            <span v-if="isActive(tab.to)" class="absolute top-0 w-8 h-0.5 bg-primary-300 rounded-full" />
          </RouterLink>

          <!-- Center FAB -->
          <div class="flex flex-col items-center min-w-[64px] relative">
            <button
              @click="showAddTransaction = true"
              class="-mt-6 w-14 h-14 bg-primary-500 text-white rounded-full flex items-center justify-center active:scale-95 transition-transform"
              style="box-shadow: 0 4px 20px rgba(14,165,233,0.5)"
            >
              <PlusIcon class="w-7 h-7" />
            </button>
            <span class="text-[10px] font-medium text-white/40 mt-0.5">Catat</span>
          </div>

          <!-- Right tabs: Tabungan, Laporan -->
          <RouterLink
            v-for="tab in rightTabs"
            :key="tab.name"
            :to="tab.to"
            class="flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all duration-200 min-w-[56px] relative"
            :class="isActive(tab.to) ? 'text-white' : 'text-white/40 hover:text-white/65'"
          >
            <component :is="tab.icon" class="w-6 h-6 transition-transform duration-200" :class="isActive(tab.to) ? 'scale-110' : ''" />
            <span class="text-[10px] font-medium leading-tight">{{ tab.label }}</span>
            <span v-if="isActive(tab.to)" class="absolute top-0 w-8 h-0.5 bg-primary-300 rounded-full" />
          </RouterLink>

        </div>
      </nav>
    </Transition>

    <!-- Quick Add Transaction Bottom Sheet -->
    <Teleport to="body">
      <AddTransactionSheet v-model="showAddTransaction" />
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  HomeIcon,
  WalletIcon,
  PiggyBankIcon,
  BarChart3Icon,
  PlusIcon,
} from 'lucide-vue-next'
import AddTransactionSheet from '../transactions/AddTransactionSheet.vue'

const route = useRoute()
const showAddTransaction = ref(false)

const showNav = computed(() => !route.meta.hideNav)

const leftTabs = [
  { name: 'dashboard', to: '/', label: 'Beranda', icon: HomeIcon },
  { name: 'budget', to: '/budget', label: 'Anggaran', icon: WalletIcon },
]

const rightTabs = [
  { name: 'savings', to: '/savings', label: 'Tabungan', icon: PiggyBankIcon },
  { name: 'reports', to: '/reports', label: 'Laporan', icon: BarChart3Icon },
]

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}

// Auto scroll to top on every route change
watch(
  () => route.path,
  () => {
    const el = document.getElementById('main-scroll')
    if (el) el.scrollTop = 0
  }
)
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

.nav-slide-enter-active,
.nav-slide-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.nav-slide-enter-from,
.nav-slide-leave-to {
  transform: translateX(-50%) translateY(100%);
  opacity: 0;
}
</style>
