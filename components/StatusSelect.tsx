'use client'

import { useState, useTransition } from 'react'
import { STATUS_OPTIONS } from '@/lib/api'
import { updateStatus } from '@/app/(shell)/tickets/actions'
import type { TicketStatus } from '@/lib/types'

export function StatusSelect({ id, status }: { id: number; status: TicketStatus }) {
  const [current, setCurrent] = useState<TicketStatus>(status)
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as TicketStatus
    const previous = current
    setError(null)
    setCurrent(next)
    startTransition(async () => {
      try {
        const result = await updateStatus(id, next)
        if (result?.error) {
          setCurrent(previous)
          setError(result.error)
        }
      } catch {
        setCurrent(previous)
        setError('Failed to update status. Please try again.')
      }
    })
  }

  return (
    <div>
      <select value={current} disabled={pending} onChange={handleChange}>
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && (
        <p role="alert" style={{ margin: '4px 0 0', fontSize: 12, color: '#c0392b' }}>
          {error}
        </p>
      )}
    </div>
  )
}
