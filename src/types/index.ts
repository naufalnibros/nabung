// ─── Enums ────────────────────────────────────────────────────────────────────

export type TransactionType = 'income' | 'expense' | 'transfer'
export type BudgetPeriod = 'monthly' | 'weekly'
export type BudgetRole = 'owner' | 'member'
export type GoalStatus = 'active' | 'completed' | 'withdrawn'
export type WalletType = 'cash' | 'bank' | 'ewallet' | 'investment'

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string
  name: string
  email: string
  avatarUrl?: string
  createdAt: string
}

// ─── Wallet / Rekening ────────────────────────────────────────────────────────

export interface Wallet {
  id: string
  name: string
  type: WalletType
  balance: number
  currency: string
  color: string
  icon: string
  isDefault: boolean
}

// ─── Category ─────────────────────────────────────────────────────────────────

export interface Category {
  id: string
  name: string
  icon: string
  color: string
  type: TransactionType | 'both'
}

// ─── Transaction ──────────────────────────────────────────────────────────────

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  categoryId: string
  walletId: string
  toWalletId?: string // for transfers
  description: string
  date: string
  attachmentUrl?: string
  isRecurring?: boolean
  recurringId?: string
  sharedBudgetId?: string
  createdBy: string
  createdAt: string
}

// ─── Budget ───────────────────────────────────────────────────────────────────

export interface BudgetMember {
  userId: string
  name: string
  avatarUrl?: string
  role: BudgetRole
  totalSpent: number
}

export interface Budget {
  id: string
  name: string
  categoryId: string
  limit: number
  spent: number
  period: BudgetPeriod
  startDate: string
  endDate: string
  isShared: boolean
  members?: BudgetMember[]
  ownerId: string
  color: string
  createdAt: string
}

// ─── Savings Goal ─────────────────────────────────────────────────────────────

export interface GoalContribution {
  id: string
  userId: string
  userName: string
  amount: number
  note?: string
  date: string
}

export interface SavingsGoal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline: string
  walletId: string
  note?: string
  status: GoalStatus
  isShared: boolean
  members?: { userId: string; name: string; avatarUrl?: string }[]
  contributions: GoalContribution[]
  createdAt: string
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface CashFlowPoint {
  label: string
  income: number
  expense: number
}

export interface DashboardSummary {
  totalBalance: number
  monthlyIncome: number
  monthlyExpense: number
  monthlySavings: number
  cashFlow: CashFlowPoint[]
  categoryBreakdown: { categoryId: string; amount: number; percentage: number }[]
}

// ─── Form payloads ────────────────────────────────────────────────────────────

export interface CreateTransactionPayload {
  type: TransactionType
  amount: number
  categoryId: string
  walletId: string
  toWalletId?: string
  description: string
  date: string
  sharedBudgetId?: string
}

export interface CreateBudgetPayload {
  name: string
  categoryId: string
  limit: number
  period: BudgetPeriod
  startDate: string
  endDate: string
  isShared: boolean
}

export interface CreateGoalPayload {
  name: string
  targetAmount: number
  deadline: string
  walletId: string
  note?: string
  isShared: boolean
}

export interface TopUpGoalPayload {
  goalId: string
  amount: number
  note?: string
  walletId: string
}
