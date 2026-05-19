# Missed Calls Dashboard (Demo)

A single-page demo dashboard for tracking and following up on missed inbound calls.

## Features

- **Period dropdown** (top of dashboard): Today, yesterday, last 7 days, last 30 days — drives summary metrics
- **Summary cards**: Missed calls, returned calls, pending follow-ups, average response time (scoped to selected period)
- **Call list table**: Caller name, number, time missed, priority, status, assigned agent
- **Quick actions**: Call back, mark resolved, add note
- **Filters**: Today / yesterday, high priority only, unresolved only

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically http://localhost:5173).

## Stack

- React + TypeScript
- Vite
- Tailwind CSS

All data is mocked in `src/data/mockCalls.ts` for demo purposes.
