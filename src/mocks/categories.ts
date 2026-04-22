import type { Category } from '../types'

export const categories: Category[] = [
  { id: 'cat-food', name: 'Makan & Minum', icon: '🍽️', color: '#f97316', type: 'expense' },
  { id: 'cat-transport', name: 'Transportasi', icon: '🚗', color: '#3b82f6', type: 'expense' },
  { id: 'cat-bills', name: 'Tagihan', icon: '📋', color: '#8b5cf6', type: 'expense' },
  { id: 'cat-shopping', name: 'Belanja', icon: '🛍️', color: '#ec4899', type: 'expense' },
  { id: 'cat-health', name: 'Kesehatan', icon: '🏥', color: '#10b981', type: 'expense' },
  { id: 'cat-entertainment', name: 'Hiburan', icon: '🎬', color: '#f59e0b', type: 'expense' },
  { id: 'cat-education', name: 'Pendidikan', icon: '📚', color: '#06b6d4', type: 'expense' },
  { id: 'cat-home', name: 'Rumah Tangga', icon: '🏠', color: '#84cc16', type: 'expense' },
  { id: 'cat-other-exp', name: 'Lainnya', icon: '💸', color: '#6b7280', type: 'expense' },
  { id: 'cat-salary', name: 'Gaji', icon: '💼', color: '#10b981', type: 'income' },
  { id: 'cat-freelance', name: 'Freelance', icon: '💻', color: '#0ea5e9', type: 'income' },
  { id: 'cat-business', name: 'Bisnis', icon: '📈', color: '#8b5cf6', type: 'income' },
  { id: 'cat-investment', name: 'Investasi', icon: '💹', color: '#f59e0b', type: 'income' },
  { id: 'cat-gift', name: 'Hadiah / Bonus', icon: '🎁', color: '#ec4899', type: 'income' },
  { id: 'cat-other-inc', name: 'Pemasukan Lain', icon: '💰', color: '#6b7280', type: 'income' },
  // Wedding shared budget categories
  { id: 'cat-venue', name: 'Venue', icon: '🏛️', color: '#f43f5e', type: 'both' },
  { id: 'cat-catering', name: 'Catering', icon: '🍱', color: '#f97316', type: 'both' },
  { id: 'cat-doc', name: 'Dokumentasi', icon: '📷', color: '#8b5cf6', type: 'both' },
]
