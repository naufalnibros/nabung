import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: () => import('../components/layout/AppShell.vue'),
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('../views/DashboardView.vue'),
          meta: { title: 'Beranda' },
        },
        {
          path: 'transactions',
          name: 'transactions',
          component: () => import('../views/transactions/TransactionsView.vue'),
          meta: { title: 'Transaksi', hideNav: true },
        },
        {
          path: 'budget',
          name: 'budget',
          component: () => import('../views/budget/BudgetView.vue'),
          meta: { title: 'Anggaran' },
        },
        {
          path: 'budget/:id',
          name: 'budget-detail',
          component: () => import('../views/budget/BudgetDetailView.vue'),
          meta: { title: 'Detail Anggaran' },
        },
        {
          path: 'savings',
          name: 'savings',
          component: () => import('../views/savings/SavingsView.vue'),
          meta: { title: 'Tabungan' },
        },
        {
          path: 'savings/:id',
          name: 'savings-detail',
          component: () => import('../views/savings/SavingsDetailView.vue'),
          meta: { title: 'Detail Tabungan' },
        },
        {
          path: 'reports',
          name: 'reports',
          component: () => import('../views/reports/ReportsView.vue'),
          meta: { title: 'Laporan' },
        },
      ],
    },
  ],
})

export default router
