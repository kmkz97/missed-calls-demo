export type Period = 'today' | 'yesterday' | 'last7days' | 'last30days'

export const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: 'last7days', label: 'Last 7 days' },
  { value: 'last30days', label: 'Last 30 days' },
]

function startOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

function endOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(23, 59, 59, 999)
  return d
}

export function getPeriodRange(period: Period, now = new Date()): {
  start: Date
  end: Date
} {
  const today = startOfDay(now)

  switch (period) {
    case 'today':
      return { start: today, end: endOfDay(now) }
    case 'yesterday': {
      const start = new Date(today)
      start.setDate(start.getDate() - 1)
      const end = new Date(today)
      end.setMilliseconds(-1)
      return { start, end }
    }
    case 'last7days': {
      const start = new Date(today)
      start.setDate(start.getDate() - 6)
      return { start, end: endOfDay(now) }
    }
    case 'last30days': {
      const start = new Date(today)
      start.setDate(start.getDate() - 29)
      return { start, end: endOfDay(now) }
    }
  }
}

export function isWithinPeriod(
  isoDate: string,
  period: Period,
  now = new Date(),
): boolean {
  const { start, end } = getPeriodRange(period, now)
  const date = new Date(isoDate)
  return date >= start && date <= end
}

export function getPeriodLabel(period: Period): string {
  return PERIOD_OPTIONS.find((o) => o.value === period)?.label ?? period
}

export function formatPeriodSubtext(period: Period): string {
  switch (period) {
    case 'today':
      return 'Selected period: today'
    case 'yesterday':
      return 'Selected period: yesterday'
    case 'last7days':
      return 'Selected period: last 7 days'
    case 'last30days':
      return 'Selected period: last 30 days'
  }
}

export function getPreviousPeriodLabel(period: Period): string {
  switch (period) {
    case 'today':
      return 'yesterday'
    case 'yesterday':
      return 'prior day'
    case 'last7days':
      return 'prior 7 days'
    case 'last30days':
      return 'prior 30 days'
  }
}

/** Comparable window immediately before the selected period. */
export function getPreviousPeriodRange(
  period: Period,
  now = new Date(),
): { start: Date; end: Date } {
  const today = startOfDay(now)

  switch (period) {
    case 'today': {
      const start = new Date(today)
      start.setDate(start.getDate() - 1)
      const end = new Date(today)
      end.setMilliseconds(-1)
      return { start, end }
    }
    case 'yesterday': {
      const start = new Date(today)
      start.setDate(start.getDate() - 2)
      const end = new Date(today)
      end.setDate(end.getDate() - 1)
      end.setMilliseconds(-1)
      return { start, end }
    }
    case 'last7days': {
      const end = new Date(today)
      end.setDate(end.getDate() - 7)
      end.setHours(23, 59, 59, 999)
      const start = new Date(today)
      start.setDate(start.getDate() - 13)
      return { start, end }
    }
    case 'last30days': {
      const end = new Date(today)
      end.setDate(end.getDate() - 30)
      end.setHours(23, 59, 59, 999)
      const start = new Date(today)
      start.setDate(start.getDate() - 59)
      return { start, end }
    }
  }
}

export function isWithinRange(
  isoDate: string,
  start: Date,
  end: Date,
): boolean {
  const date = new Date(isoDate)
  return date >= start && date <= end
}

export function filterCallsByPreviousPeriod<T extends { missedAt: string }>(
  calls: T[],
  period: Period,
  now = new Date(),
): T[] {
  const { start, end } = getPreviousPeriodRange(period, now)
  return calls.filter((call) => isWithinRange(call.missedAt, start, end))
}

/** For table row filter (today / yesterday chips). */
export function getTableDateLabel(
  isoDate: string,
  now = new Date(),
): 'today' | 'yesterday' | null {
  if (isWithinPeriod(isoDate, 'today', now)) return 'today'
  if (isWithinPeriod(isoDate, 'yesterday', now)) return 'yesterday'
  return null
}
