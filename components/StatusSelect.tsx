'use client'

import { useState, useTransition } from 'react'
import { STATUS_OPTIONS } from '@/lib/api'
import { updateStatus } from '@/app/(shell)/tickets/actions'
import type { TicketStatus } from '@/lib/types'

export function StatusSelect({ id, status }: { id: number; status: TicketStatus }) {
  const [current, setCurrent] = useState<TicketStatus>(status)
  const [pending, startTransition] = useTransition()

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as TicketStatus
    const previous = current
    setCurrent(next)
    startTransition(async () => {
      try {
        await updateStatus(id, next)
      } catch {
        setCurrent(previous)
        alert(`Failed to update status. Please try again.`)
      }
    })
  }

  return (
    <select value={current} disabled={pending} onChange={handleChange}>
      {STATUS_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  )
}
