import { formatPeriodSubtext, type Period } from '../utils/datePeriod'
import type {
  MetricTrend,
  SummaryComparisons,
  SummaryMetrics,
} from '../utils/summaryMetrics'

interface SummaryCardProps {
  label: string
  value: string
  subtext?: string
  trend?: MetricTrend
  accent?: 'slate' | 'emerald' | 'amber' | 'sky'
}

const accentStyles = {
  slate: 'border-slate-200 bg-white',
  emerald: 'border-emerald-200 bg-emerald-50/50',
  amber: 'border-amber-200 bg-amber-50/50',
  sky: 'border-sky-200 bg-sky-50/50',
}

const trendStyles = {
  positive: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  negative: 'bg-rose-50 text-rose-800 ring-rose-200',
  neutral: 'bg-slate-50 text-slate-600 ring-slate-200',
}

function TrendIndicator({ trend }: { trend: MetricTrend }) {
  return (
    <p className="mt-2" aria-label={trend.label}>
      <span
        className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${trendStyles[trend.sentiment]}`}
      >
        {trend.label}
      </span>
    </p>
  )
}

function SummaryCard({
  label,
  value,
  subtext,
  trend,
  accent = 'slate',
}: SummaryCardProps) {
  return (
    <article
      className={`rounded-xl border p-5 shadow-sm ${accentStyles[accent]}`}
    >
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
      {trend && <TrendIndicator trend={trend} />}
      {subtext && (
        <p className={`text-xs text-slate-500 ${trend ? 'mt-1' : 'mt-1'}`}>
          {subtext}
        </p>
      )}
    </article>
  )
}

interface SummaryCardsProps {
  period: Period
  metrics: SummaryMetrics
  comparisons: SummaryComparisons
}

export function SummaryCards({
  period,
  metrics,
  comparisons,
}: SummaryCardsProps) {
  const periodSubtext = formatPeriodSubtext(period)

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard
        label="Missed Calls"
        value={String(metrics.missedCalls)}
        trend={comparisons.missedCalls}
        subtext={periodSubtext}
        accent="slate"
      />
      <SummaryCard
        label="Returned Calls"
        value={String(metrics.returned)}
        subtext="Callbacks completed"
        accent="emerald"
      />
      <SummaryCard
        label="Pending Follow-ups"
        value={String(metrics.pendingFollowUps)}
        subtext="Needs action in period"
        accent="amber"
      />
      <SummaryCard
        label="Avg Response Time"
        value={metrics.avgResponseTime}
        trend={comparisons.avgResponseTime}
        subtext={periodSubtext}
        accent="sky"
      />
    </section>
  )
}
