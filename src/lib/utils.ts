export const formatCurrency = (amount: number, compact = false): string => {
  if (compact && amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toFixed(1).replace('.0', '')}jt`
  }
  if (compact && amount >= 1_000) {
    return `Rp ${(amount / 1_000).toFixed(0)}rb`
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const formatDate = (dateStr: string, format: 'short' | 'long' | 'relative' = 'short'): string => {
  const date = new Date(dateStr)
  const now = new Date()

  if (format === 'relative') {
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    if (diffDays === 0) return 'Hari ini'
    if (diffDays === 1) return 'Kemarin'
    if (diffDays < 7) return `${diffDays} hari lalu`
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: format === 'long' ? 'long' : 'short',
    year: 'numeric',
  }).format(date)
}

export const formatPercent = (current: number, total: number): number => {
  if (total === 0) return 0
  return Math.min(Math.round((current / total) * 100), 100)
}

export const getProgressColor = (percent: number): string => {
  if (percent >= 90) return 'bg-red-500'
  if (percent >= 75) return 'bg-amber-500'
  return 'bg-primary-500'
}

export const getBudgetStatusColor = (percent: number): string => {
  if (percent >= 100) return 'text-red-300 bg-red-500/20'
  if (percent >= 80) return 'text-amber-300 bg-amber-500/20'
  return 'text-emerald-300 bg-emerald-500/20'
}

export const generateId = (): string => `id-${Date.now()}-${Math.random().toString(36).slice(2)}`

export const estimateMonthlySaving = (target: number, current: number, deadline: string): number => {
  const now = new Date()
  const end = new Date(deadline)
  const monthsLeft = Math.max(
    (end.getFullYear() - now.getFullYear()) * 12 + (end.getMonth() - now.getMonth()),
    1
  )
  return Math.ceil((target - current) / monthsLeft)
}
