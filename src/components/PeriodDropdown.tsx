import { PERIOD_OPTIONS, type Period } from '../utils/datePeriod'

interface PeriodDropdownProps {
  period: Period
  onChange: (period: Period) => void
}

export function PeriodDropdown({ period, onChange }: PeriodDropdownProps) {
  return (
    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:gap-4">
      <div>
        <p className="text-sm font-medium text-slate-700">Reporting period</p>
        <p className="mt-0.5 text-xs text-slate-500">
          Summary metrics below reflect the selected range
        </p>
      </div>
      <label className="flex w-full flex-col gap-1 sm:w-auto">
        <span className="sr-only">Select reporting period</span>
        <select
          value={period}
          onChange={(e) => onChange(e.target.value as Period)}
          className="w-full cursor-pointer rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-9 text-sm font-medium text-slate-900 shadow-sm outline-none transition-colors hover:border-slate-300 focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-200 sm:min-w-[10rem] sm:w-auto"
          aria-label="Reporting period"
        >
          {PERIOD_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
