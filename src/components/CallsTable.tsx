import type { ReactNode } from 'react'
import type { CallPriority, CallStatus, MissedCall } from '../data/mockCalls'

const priorityStyles: Record<CallPriority, string> = {
  high: 'bg-rose-100 text-rose-800 ring-rose-200',
  medium: 'bg-amber-100 text-amber-800 ring-amber-200',
  low: 'bg-slate-100 text-slate-700 ring-slate-200',
}

const statusStyles: Record<CallStatus, string> = {
  pending: 'bg-amber-100 text-amber-900',
  returned: 'bg-sky-100 text-sky-900',
  resolved: 'bg-emerald-100 text-emerald-900',
}

function Badge({
  children,
  className,
}: {
  children: ReactNode
  className: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${className}`}
    >
      {children}
    </span>
  )
}

interface CallsTableProps {
  calls: MissedCall[]
  onCallBack: (id: string) => void
  onMarkResolved: (id: string) => void
  onAddNote: (id: string, note: string) => void
}

export function CallsTable({
  calls,
  onCallBack,
  onMarkResolved,
  onAddNote,
}: CallsTableProps) {
  const handleAddNote = (call: MissedCall) => {
    const note = window.prompt('Add a note for this call:', call.note ?? '')
    if (note !== null) onAddNote(call.id, note)
  }

  if (calls.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <p className="text-sm font-medium text-slate-900">No calls match your filters</p>
        <p className="mt-1 text-sm text-slate-500">
          Try adjusting the date or filter options above.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-slate-700">Caller name</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Number</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Time missed</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Priority</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Status</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Assigned agent</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Quick actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {calls.map((call) => (
              <tr key={call.id} className="hover:bg-slate-50/80">
                <td className="px-4 py-3 font-medium text-slate-900">
                  {call.callerName}
                  {call.note && (
                    <p className="mt-0.5 max-w-xs truncate text-xs font-normal text-slate-500">
                      Note: {call.note}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 font-mono text-slate-600">{call.number}</td>
                <td className="px-4 py-3 text-slate-600">{call.timeMissed}</td>
                <td className="px-4 py-3">
                  <Badge className={priorityStyles[call.priority]}>
                    {call.priority}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge className={statusStyles[call.status]}>
                    {call.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {call.assignedAgent ?? (
                    <span className="italic text-slate-400">Unassigned</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCallBack(call.id)}
                      disabled={call.status === 'resolved'}
                      className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Call back
                    </button>
                    <button
                      type="button"
                      onClick={() => onMarkResolved(call.id)}
                      disabled={call.status === 'resolved'}
                      className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Mark resolved
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddNote(call)}
                      className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Add note
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
