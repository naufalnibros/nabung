import axios from 'axios'
import type { Wallet, Transaction, Budget, SavingsGoal, DashboardSummary } from '../types'
import * as mockData from '../mocks/data'
import { categories } from '../mocks/categories'

// Simulate network delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

// ─── In-memory state (simulates backend) ─────────────────────────────────────
let _wallets: Wallet[] = [...mockData.wallets]
let _transactions: Transaction[] = [...mockData.transactions]
let _budgets: Budget[] = [...mockData.budgets]
let _goals: SavingsGoal[] = [...mockData.savingsGoals]

export const api = {
  // Auth
  async getMe() {
    await delay()
    return { data: mockData.currentUser }
  },

  // Wallets
  async getWallets(): Promise<{ data: Wallet[] }> {
    await delay()
    return { data: _wallets }
  },
  async updateWalletBalance(walletId: string, delta: number) {
    await delay(100)
    _wallets = _wallets.map(w => w.id === walletId ? { ...w, balance: w.balance + delta } : w)
    return { data: _wallets.find(w => w.id === walletId) }
  },

  // Categories
  async getCategories() {
    await delay(100)
    return { data: categories }
  },

  // Transactions
  async getTransactions(): Promise<{ data: Transaction[] }> {
    await delay()
    return { data: [..._transactions].sort((a, b) => b.date.localeCompare(a.date)) }
  },
  async createTransaction(payload: Omit<Transaction, 'id' | 'createdAt' | 'createdBy'>) {
    await delay()
    const tx: Transaction = {
      ...payload,
      id: `tx-${Date.now()}`,
      createdBy: 'user-1',
      createdAt: new Date().toISOString(),
    }
    _transactions = [tx, ..._transactions]
    // update wallet balance
    if (tx.type === 'expense') {
      _wallets = _wallets.map(w => w.id === tx.walletId ? { ...w, balance: w.balance - tx.amount } : w)
    } else if (tx.type === 'income') {
      _wallets = _wallets.map(w => w.id === tx.walletId ? { ...w, balance: w.balance + tx.amount } : w)
    } else if (tx.type === 'transfer' && tx.toWalletId) {
      _wallets = _wallets.map(w => {
        if (w.id === tx.walletId) return { ...w, balance: w.balance - tx.amount }
        if (w.id === tx.toWalletId) return { ...w, balance: w.balance + tx.amount }
        return w
      })
    }
    return { data: tx }
  },

  // Budgets
  async getBudgets(): Promise<{ data: Budget[] }> {
    await delay()
    return { data: _budgets }
  },
  async createBudget(payload: Omit<Budget, 'id' | 'spent' | 'createdAt'>) {
    await delay()
    const budget: Budget = {
      ...payload,
      id: `budget-${Date.now()}`,
      spent: 0,
      createdAt: new Date().toISOString(),
    }
    _budgets = [..._budgets, budget]
    return { data: budget }
  },

  // Savings Goals
  async getGoals(): Promise<{ data: SavingsGoal[] }> {
    await delay()
    return { data: _goals }
  },
  async createGoal(payload: Omit<SavingsGoal, 'id' | 'currentAmount' | 'status' | 'contributions' | 'createdAt'>) {
    await delay()
    const goal: SavingsGoal = {
      ...payload,
      id: `goal-${Date.now()}`,
      currentAmount: 0,
      status: 'active',
      contributions: [],
      createdAt: new Date().toISOString(),
    }
    _goals = [..._goals, goal]
    return { data: goal }
  },
  async topUpGoal(goalId: string, amount: number, note?: string) {
    await delay()
    _goals = _goals.map(g => {
      if (g.id !== goalId) return g
      const newAmount = g.currentAmount + amount
      return {
        ...g,
        currentAmount: newAmount,
        status: newAmount >= g.targetAmount ? 'completed' : g.status,
        contributions: [...g.contributions, {
          id: `cont-${Date.now()}`,
          userId: 'user-1',
          userName: 'Andi Pratama',
          amount,
          note,
          date: new Date().toISOString().split('T')[0],
        }],
      }
    })
    return { data: _goals.find(g => g.id === goalId) }
  },

  // Dashboard
  async getDashboard(): Promise<{ data: DashboardSummary }> {
    await delay()
    const totalBalance = _wallets.reduce((s, w) => s + w.balance, 0)
    return { data: { ...mockData.dashboardSummary, totalBalance } }
  },
}

export default axios
