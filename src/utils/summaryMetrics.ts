import type { MissedCall } from '../data/mockCalls'

export interface SummaryMetrics {
  missedCalls: number
  returned: number
  pendingFollowUps: number
  avgResponseTime: string
  avgResponseMinutes: number | null
}

export type TrendSentiment = 'positive' | 'negative' | 'neutral'

export interface MetricTrend {
  sentiment: TrendSentiment
  label: string
}

export interface SummaryComparisons {
  missedCalls: MetricTrend
  avgResponseTime: MetricTrend
}

function formatAvgMinutes(minutes: number): string {
  if (minutes < 60) return `${Math.round(minutes)}m`
  const h = Math.floor(minutes / 60)
  const m = Math.round(minutes % 60)
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

export function computeSummary(calls: MissedCall[]): SummaryMetrics {
  const missedCalls = calls.length
  const returned = calls.filter((c) => c.status === 'returned').length
  const pendingFollowUps = calls.filter((c) => c.status === 'pending').length

  const withResponse = calls.filter((c) => c.responseMinutes != null)
  const avgMinutes =
    withResponse.length > 0
      ? withResponse.reduce((sum, c) => sum + (c.responseMinutes ?? 0), 0) /
        withResponse.length
      : null

  return {
    missedCalls,
    returned,
    pendingFollowUps,
    avgResponseTime:
      avgMinutes != null && avgMinutes > 0 ? formatAvgMinutes(avgMinutes) : '—',
    avgResponseMinutes: avgMinutes,
  }
}

function formatPercentChange(current: number, previous: number): number {
  if (previous === 0) return current === 0 ? 0 : 100
  return Math.round((Math.abs(current - previous) / previous) * 100)
}

/** Lower values are better (missed calls, response time). */
function compareLowerIsBetter(
  current: number,
  previous: number,
  unit: string,
  previousLabel: string,
): MetricTrend {
  if (current === previous) {
    return {
      sentiment: 'neutral',
      label: `No change vs ${previousLabel}`,
    }
  }

  const pct = formatPercentChange(current, previous)

  const unitSuffix = unit ? ` ${unit}` : ''

  if (current < previous) {
    return {
      sentiment: 'positive',
      label: `↓ ${pct}%${unitSuffix} vs ${previousLabel}`,
    }
  }

  return {
    sentiment: 'negative',
    label: `↑ ${pct}%${unitSuffix} vs ${previousLabel}`,
  }
}

export function computeComparisons(
  current: SummaryMetrics,
  previous: SummaryMetrics,
  periodLabel: string,
): SummaryComparisons {
  const missedCalls = compareLowerIsBetter(
    current.missedCalls,
    previous.missedCalls,
    '',
    periodLabel,
  )

  const currentAvg = current.avgResponseMinutes
  const previousAvg = previous.avgResponseMinutes

  let avgResponseTime: MetricTrend
  if (currentAvg == null || previousAvg == null) {
    avgResponseTime = {
      sentiment: 'neutral',
      label: `No prior data vs ${periodLabel}`,
    }
  } else if (currentAvg === previousAvg) {
    avgResponseTime = {
      sentiment: 'neutral',
      label: `No change vs ${periodLabel}`,
    }
  } else {
    avgResponseTime = compareLowerIsBetter(
      currentAvg,
      previousAvg,
      '',
      periodLabel,
    )
  }

  return { missedCalls, avgResponseTime }
}
