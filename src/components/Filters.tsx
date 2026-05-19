export type DateFilter = 'today' | 'yesterday'

export interface FiltersState {
  date: DateFilter
  highPriorityOnly: boolean
  unresolvedOnly: boolean
}

interface FiltersProps {
  filters: FiltersState
  onChange: (filters: FiltersState) => void
}

export function Filters({ filters, onChange }: FiltersProps) {
  const setDate = (date: DateFilter) =>
    onChange({ ...filters, date })

  const toggleHighPriority = () =>
    onChange({ ...filters, highPriorityOnly: !filters.highPriorityOnly })

  const toggleUnresolved = () =>
    onChange({ ...filters, unresolvedOnly: !filters.unresolvedOnly })

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-slate-600">Filters:</span>

      <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm">
        {(['today', 'yesterday'] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDate(d)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
              filters.date === d
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={toggleHighPriority}
        className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
          filters.highPriorityOnly
            ? 'border-rose-300 bg-rose-50 text-rose-800'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
        }`}
      >
        High priority
      </button>

      <button
        type="button"
        onClick={toggleUnresolved}
        className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
          filters.unresolvedOnly
            ? 'border-amber-300 bg-amber-50 text-amber-900'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
        }`}
      >
        Unresolved
      </button>
    </div>
  )
}
