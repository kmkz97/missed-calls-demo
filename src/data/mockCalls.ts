import { getTableDateLabel } from '../utils/datePeriod'

export type CallStatus = 'pending' | 'returned' | 'resolved'
export type CallPriority = 'high' | 'medium' | 'low'
export type TableDateFilter = 'today' | 'yesterday'

export interface MissedCall {
  id: string
  callerName: string
  number: string
  timeMissed: string
  missedAt: string
  missedDate: TableDateFilter | null
  priority: CallPriority
  status: CallStatus
  assignedAgent: string | null
  responseMinutes?: number
  note?: string
}

function daysAgo(days: number, hours: number, minutes: number): string {
  const d = new Date()
  d.setDate(d.getDate() - days)
  d.setHours(hours, minutes, 0, 0)
  return d.toISOString()
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

function buildCall(
  partial: Omit<MissedCall, 'timeMissed' | 'missedDate'> & { missedAt: string },
): MissedCall {
  return {
    ...partial,
    timeMissed: formatTime(partial.missedAt),
    missedDate: getTableDateLabel(partial.missedAt),
  }
}

const rawCalls: Omit<MissedCall, 'timeMissed' | 'missedDate'>[] = [
  // Today
  {
    id: '1',
    callerName: 'Sarah Mitchell',
    number: '+1 (415) 555-0142',
    missedAt: daysAgo(0, 9, 12),
    priority: 'high',
    status: 'pending',
    assignedAgent: 'Alex Rivera',
    responseMinutes: 18,
  },
  {
    id: '2',
    callerName: 'James Chen',
    number: '+1 (628) 555-0198',
    missedAt: daysAgo(0, 8, 47),
    priority: 'medium',
    status: 'returned',
    assignedAgent: 'Jordan Lee',
    responseMinutes: 9,
  },
  {
    id: '3',
    callerName: 'Unknown Caller',
    number: '+1 (212) 555-0331',
    missedAt: daysAgo(0, 8, 15),
    priority: 'low',
    status: 'resolved',
    assignedAgent: 'Alex Rivera',
    responseMinutes: 22,
  },
  {
    id: '4',
    callerName: 'Maria Gonzalez',
    number: '+1 (305) 555-0277',
    missedAt: daysAgo(0, 7, 58),
    priority: 'high',
    status: 'pending',
    assignedAgent: null,
    responseMinutes: 35,
  },
  // Yesterday
  {
    id: '5',
    callerName: 'David Park',
    number: '+1 (510) 555-0410',
    missedAt: daysAgo(1, 18, 32),
    priority: 'medium',
    status: 'pending',
    assignedAgent: 'Sam Okonkwo',
    responseMinutes: 14,
  },
  {
    id: '6',
    callerName: 'Lisa Thompson',
    number: '+1 (702) 555-0089',
    missedAt: daysAgo(1, 16, 11),
    priority: 'high',
    status: 'returned',
    assignedAgent: 'Jordan Lee',
    responseMinutes: 11,
  },
  {
    id: '7',
    callerName: 'Robert Kim',
    number: '+1 (206) 555-0562',
    missedAt: daysAgo(1, 14, 45),
    priority: 'low',
    status: 'resolved',
    assignedAgent: 'Alex Rivera',
    responseMinutes: 8,
  },
  {
    id: '8',
    callerName: 'Emily Watson',
    number: '+1 (617) 555-0134',
    missedAt: daysAgo(1, 11, 20),
    priority: 'medium',
    status: 'pending',
    assignedAgent: 'Sam Okonkwo',
    responseMinutes: 27,
  },
  // Last 7 days (excluding today/yesterday)
  {
    id: '9',
    callerName: 'Nina Patel',
    number: '+1 (480) 555-0220',
    missedAt: daysAgo(3, 10, 5),
    priority: 'high',
    status: 'returned',
    assignedAgent: 'Jordan Lee',
    responseMinutes: 16,
  },
  {
    id: '10',
    callerName: 'Chris Alvarez',
    number: '+1 (312) 555-0771',
    missedAt: daysAgo(4, 15, 40),
    priority: 'medium',
    status: 'resolved',
    assignedAgent: 'Alex Rivera',
    responseMinutes: 12,
  },
  {
    id: '11',
    callerName: 'Taylor Brooks',
    number: '+1 (404) 555-0199',
    missedAt: daysAgo(5, 9, 22),
    priority: 'low',
    status: 'pending',
    assignedAgent: null,
    responseMinutes: 41,
  },
  {
    id: '12',
    callerName: 'Jordan Hayes',
    number: '+1 (713) 555-0444',
    missedAt: daysAgo(6, 13, 8),
    priority: 'high',
    status: 'resolved',
    assignedAgent: 'Sam Okonkwo',
    responseMinutes: 19,
  },
  // Last 30 days (older than 7 days)
  {
    id: '13',
    callerName: 'Amanda Lewis',
    number: '+1 (919) 555-0312',
    missedAt: daysAgo(10, 11, 45),
    priority: 'medium',
    status: 'resolved',
    assignedAgent: 'Alex Rivera',
    responseMinutes: 15,
  },
  {
    id: '14',
    callerName: 'Kevin O\'Brien',
    number: '+1 (503) 555-0666',
    missedAt: daysAgo(14, 16, 30),
    priority: 'high',
    status: 'returned',
    assignedAgent: 'Jordan Lee',
    responseMinutes: 10,
  },
  {
    id: '15',
    callerName: 'Priya Sharma',
    number: '+1 (408) 555-0288',
    missedAt: daysAgo(18, 8, 55),
    priority: 'low',
    status: 'resolved',
    assignedAgent: 'Sam Okonkwo',
    responseMinutes: 24,
  },
  {
    id: '16',
    callerName: 'Marcus Wright',
    number: '+1 (214) 555-0511',
    missedAt: daysAgo(22, 14, 12),
    priority: 'medium',
    status: 'pending',
    assignedAgent: 'Alex Rivera',
    responseMinutes: 33,
  },
  {
    id: '17',
    callerName: 'Hannah Cole',
    number: '+1 (602) 555-0390',
    missedAt: daysAgo(27, 10, 18),
    priority: 'high',
    status: 'returned',
    assignedAgent: 'Jordan Lee',
    responseMinutes: 13,
  },
]

export const mockCalls: MissedCall[] = rawCalls.map(buildCall)
