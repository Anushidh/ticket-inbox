// Shared helpers for talking to the ticket API.
// Used by server components, server actions, and route handlers.
// NEVER import this from a client component — use route handlers instead.

import type { TicketStatus } from './types'

export const API_URL = process.env.API_URL ?? 'http://localhost:4000'

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message)
  }
}

export async function api<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'content-type': 'application/json',
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new ApiError(res.status, body.error ?? 'unknown', body.message ?? res.statusText)
  }
  return res.json() as Promise<T>
}

export const STATUS_OPTIONS: { value: TicketStatus; label: string }[] = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
]

export function statusLabel(status: TicketStatus) {
  return STATUS_OPTIONS.find((o) => o.value === status)?.label ?? status
}
