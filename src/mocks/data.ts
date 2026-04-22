import type { Wallet, Transaction, Budget, SavingsGoal, DashboardSummary, User } from '../types'

export const currentUser: User = {
  id: 'user-1',
  name: 'Andi Pratama',
  email: 'andi@nabung.app',
  avatarUrl: '',
  createdAt: '2026-01-01T00:00:00Z',
}

export const wallets: Wallet[] = [
  {
    id: 'wallet-cash',
    name: 'Tunai',
    type: 'cash',
    balance: 350000,
    currency: 'IDR',
    color: '#10b981',
    icon: '💵',
    isDefault: false,
  },
  {
    id: 'wallet-bca',
    name: 'BCA Tabungan',
    type: 'bank',
    balance: 12500000,
    currency: 'IDR',
    color: '#0284c7',
    icon: '🏦',
    isDefault: true,
  },
  {
    id: 'wallet-gopay',
    name: 'GoPay',
    type: 'ewallet',
    balance: 875000,
    currency: 'IDR',
    color: '#00aa5b',
    icon: '📱',
    isDefault: false,
  },
  {
    id: 'wallet-ovo',
    name: 'OVO',
    type: 'ewallet',
    balance: 250000,
    currency: 'IDR',
    color: '#4c2a8a',
    icon: '💜',
    isDefault: false,
  },
]

const today = new Date()
const fmt = (d: Date) => d.toISOString().split('T')[0]
const daysAgo = (n: number) => { const d = new Date(today); d.setDate(d.getDate() - n); return fmt(d) }

export const transactions: Transaction[] = [
  { id: 'tx-1', type: 'expense', amount: 45000, categoryId: 'cat-food', walletId: 'wallet-gopay', description: 'Makan siang Warteg Bu Yati', date: daysAgo(0), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-2', type: 'expense', amount: 25000, categoryId: 'cat-transport', walletId: 'wallet-gopay', description: 'GoCar ke kantor', date: daysAgo(0), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-3', type: 'income', amount: 8500000, categoryId: 'cat-salary', walletId: 'wallet-bca', description: 'Gaji April 2026', date: daysAgo(1), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-4', type: 'expense', amount: 150000, categoryId: 'cat-bills', walletId: 'wallet-bca', description: 'Tagihan PLN', date: daysAgo(2), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-5', type: 'expense', amount: 75000, categoryId: 'cat-food', walletId: 'wallet-cash', description: 'Belanja sayur & buah', date: daysAgo(2), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-6', type: 'expense', amount: 350000, categoryId: 'cat-shopping', walletId: 'wallet-bca', description: 'Beli kemeja kerja', date: daysAgo(3), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-7', type: 'transfer', amount: 500000, categoryId: 'cat-other-exp', walletId: 'wallet-bca', toWalletId: 'wallet-gopay', description: 'Top-up GoPay', date: daysAgo(4), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-8', type: 'income', amount: 1500000, categoryId: 'cat-freelance', walletId: 'wallet-bca', description: 'Project design logo', date: daysAgo(5), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-9', type: 'expense', amount: 89000, categoryId: 'cat-entertainment', walletId: 'wallet-gopay', description: 'Netflix + Spotify', date: daysAgo(6), createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-10', type: 'expense', amount: 200000, categoryId: 'cat-health', walletId: 'wallet-bca', description: 'Konsultasi dokter umum', date: daysAgo(7), createdBy: 'user-1', createdAt: new Date().toISOString() },
  // Shared budget transactions
  { id: 'tx-11', type: 'expense', amount: 5000000, categoryId: 'cat-venue', walletId: 'wallet-bca', description: 'DP Wedding Organizer Melati', date: daysAgo(5), sharedBudgetId: 'budget-wedding', createdBy: 'user-1', createdAt: new Date().toISOString() },
  { id: 'tx-12', type: 'expense', amount: 2000000, categoryId: 'cat-catering', walletId: 'wallet-bca', description: 'Tasting menu catering', date: daysAgo(10), sharedBudgetId: 'budget-wedding', createdBy: 'user-2', createdAt: new Date().toISOString() },
]

export const budgets: Budget[] = [
  {
    id: 'budget-food',
    name: 'Makan & Minum',
    categoryId: 'cat-food',
    limit: 1500000,
    spent: 985000,
    period: 'monthly',
    startDate: fmt(new Date(today.getFullYear(), today.getMonth(), 1)),
    endDate: fmt(new Date(today.getFullYear(), today.getMonth() + 1, 0)),
    isShared: false,
    ownerId: 'user-1',
    color: '#f97316',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'budget-transport',
    name: 'Transportasi',
    categoryId: 'cat-transport',
    limit: 600000,
    spent: 420000,
    period: 'monthly',
    startDate: fmt(new Date(today.getFullYear(), today.getMonth(), 1)),
    endDate: fmt(new Date(today.getFullYear(), today.getMonth() + 1, 0)),
    isShared: false,
    ownerId: 'user-1',
    color: '#3b82f6',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'budget-entertainment',
    name: 'Hiburan',
    categoryId: 'cat-entertainment',
    limit: 300000,
    spent: 89000,
    period: 'monthly',
    startDate: fmt(new Date(today.getFullYear(), today.getMonth(), 1)),
    endDate: fmt(new Date(today.getFullYear(), today.getMonth() + 1, 0)),
    isShared: false,
    ownerId: 'user-1',
    color: '#f59e0b',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'budget-wedding',
    name: 'Persiapan Pernikahan',
    categoryId: 'cat-venue',
    limit: 50000000,
    spent: 7000000,
    period: 'monthly',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    isShared: true,
    ownerId: 'user-1',
    color: '#ec4899',
    members: [
      { userId: 'user-1', name: 'Andi Pratama', role: 'owner', totalSpent: 5000000 },
      { userId: 'user-2', name: 'Sari Dewi', role: 'member', totalSpent: 2000000 },
    ],
    createdAt: new Date().toISOString(),
  },
]

export const savingsGoals: SavingsGoal[] = [
  {
    id: 'goal-laptop',
    name: 'Laptop Baru',
    targetAmount: 10000000,
    currentAmount: 3500000,
    deadline: '2026-10-31',
    walletId: 'wallet-bca',
    note: 'MacBook Air M3 untuk kerja',
    status: 'active',
    isShared: false,
    contributions: [
      { id: 'cont-1', userId: 'user-1', userName: 'Andi Pratama', amount: 2000000, note: 'Gaji Februari', date: '2026-02-28' },
      { id: 'cont-2', userId: 'user-1', userName: 'Andi Pratama', amount: 1000000, note: 'Bonus project', date: '2026-03-15' },
      { id: 'cont-3', userId: 'user-1', userName: 'Andi Pratama', amount: 500000, note: 'Sisa anggaran Maret', date: '2026-03-31' },
    ],
    createdAt: '2026-02-01T00:00:00Z',
  },
  {
    id: 'goal-vacation',
    name: 'Liburan Bali',
    targetAmount: 5000000,
    currentAmount: 5000000,
    deadline: '2026-06-15',
    walletId: 'wallet-bca',
    note: 'Liburan keluarga ke Bali',
    status: 'completed',
    isShared: true,
    members: [
      { userId: 'user-1', name: 'Andi Pratama' },
      { userId: 'user-3', name: 'Budi Santoso' },
    ],
    contributions: [
      { id: 'cont-4', userId: 'user-1', userName: 'Andi Pratama', amount: 2500000, date: '2026-04-01' },
      { id: 'cont-5', userId: 'user-3', userName: 'Budi Santoso', amount: 2500000, date: '2026-04-10' },
    ],
    createdAt: '2026-03-01T00:00:00Z',
  },
  {
    id: 'goal-emergency',
    name: 'Dana Darurat',
    targetAmount: 30000000,
    currentAmount: 8750000,
    deadline: '2027-12-31',
    walletId: 'wallet-bca',
    note: '3–6 bulan pengeluaran',
    status: 'active',
    isShared: false,
    contributions: [
      { id: 'cont-6', userId: 'user-1', userName: 'Andi Pratama', amount: 8750000, date: '2026-01-31' },
    ],
    createdAt: '2026-01-01T00:00:00Z',
  },
]

export const dashboardSummary: DashboardSummary = {
  totalBalance: 13975000,
  monthlyIncome: 10000000,
  monthlyExpense: 1933000,
  monthlySavings: 8067000,
  cashFlow: [
    { label: 'Nov', income: 8500000, expense: 4200000 },
    { label: 'Des', income: 9200000, expense: 5100000 },
    { label: 'Jan', income: 8500000, expense: 3800000 },
    { label: 'Feb', income: 11000000, expense: 4600000 },
    { label: 'Mar', income: 8500000, expense: 3900000 },
    { label: 'Apr', income: 10000000, expense: 1933000 },
  ],
  categoryBreakdown: [
    { categoryId: 'cat-food', amount: 985000, percentage: 51 },
    { categoryId: 'cat-transport', amount: 420000, percentage: 22 },
    { categoryId: 'cat-entertainment', amount: 89000, percentage: 5 },
    { categoryId: 'cat-shopping', amount: 350000, percentage: 18 },
    { categoryId: 'cat-health', amount: 89000, percentage: 4 },
  ],
}
