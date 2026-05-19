import { useMemo, useState } from 'react'
import { CallsTable } from './components/CallsTable'
import { Filters, type FiltersState } from './components/Filters'
import { PeriodDropdown } from './components/PeriodDropdown'
import { SummaryCards } from './components/SummaryCards'
import { mockCalls, type MissedCall } from './data/mockCalls'
import {
  filterCallsByPreviousPeriod,
  getPreviousPeriodLabel,
  isWithinPeriod,
  type Period,
} from './utils/datePeriod'
import {
  computeComparisons,
  computeSummary,
} from './utils/summaryMetrics'

function filterCallsForTable(calls: MissedCall[], filters: FiltersState): MissedCall[] {
  return calls.filter((call) => {
    if (call.missedDate !== filters.date) return false
    if (filters.highPriorityOnly && call.priority !== 'high') return false
    if (filters.unresolvedOnly && call.status === 'resolved') return false
    return true
  })
}

function filterCallsForPeriod(calls: MissedCall[], period: Period): MissedCall[] {
  return calls.filter((call) => isWithinPeriod(call.missedAt, period))
}

export default function App() {
  const [calls, setCalls] = useState<MissedCall[]>(mockCalls)
  const [period, setPeriod] = useState<Period>('today')
  const [filters, setFilters] = useState<FiltersState>({
    date: 'today',
    highPriorityOnly: false,
    unresolvedOnly: false,
  })

  const periodCalls = useMemo(
    () => filterCallsForPeriod(calls, period),
    [calls, period],
  )

  const previousPeriodCalls = useMemo(
    () => filterCallsByPreviousPeriod(calls, period),
    [calls, period],
  )

  const summary = useMemo(() => computeSummary(periodCalls), [periodCalls])

  const previousSummary = useMemo(
    () => computeSummary(previousPeriodCalls),
    [previousPeriodCalls],
  )

  const comparisons = useMemo(
    () =>
      computeComparisons(
        summary,
        previousSummary,
        getPreviousPeriodLabel(period),
      ),
    [summary, previousSummary, period],
  )

  const filteredCalls = useMemo(
    () => filterCallsForTable(calls, filters),
    [calls, filters],
  )

  const handleCallBack = (id: string) => {
    setCalls((prev) =>
      prev.map((c) =>
        c.id === id && c.status === 'pending'
          ? { ...c, status: 'returned' as const }
          : c,
      ),
    )
  }

  const handleMarkResolved = (id: string) => {
    setCalls((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: 'resolved' as const } : c,
      ),
    )
  }

  const handleAddNote = (id: string, note: string) => {
    setCalls((prev) =>
      prev.map((c) => (c.id === id ? { ...c, note: note || undefined } : c)),
    )
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-semibold text-slate-900">
                Missed Calls Dashboard
              </h1>
              <p className="text-sm text-slate-500">
                Track, prioritize, and follow up on missed inbound calls
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Demo · mock data
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <PeriodDropdown period={period} onChange={setPeriod} />
          <SummaryCards
            period={period}
            metrics={summary}
            comparisons={comparisons}
          />
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Missed calls
              <span className="ml-2 text-sm font-normal text-slate-500">
                ({filteredCalls.length} shown)
              </span>
            </h2>
            <Filters filters={filters} onChange={setFilters} />
          </div>

          <CallsTable
            calls={filteredCalls}
            onCallBack={handleCallBack}
            onMarkResolved={handleMarkResolved}
            onAddNote={handleAddNote}
          />
        </section>
      </main>
    </div>
  )
}
