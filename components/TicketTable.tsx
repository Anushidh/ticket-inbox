'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Ticket } from '@/lib/types'
import { StatusSelect } from './StatusSelect'
import { StatusPill } from './StatusPill'

type Density = 'comfortable' | 'compact'

export function TicketTable({ tickets, role }: { tickets: Ticket[]; role: 'agent' | 'viewer' }) {
  // Always start with 'comfortable' so server and client render identically.
  // After hydration, sync the saved preference from localStorage.
  const [density, setDensity] = useState<Density>('comfortable')

  useEffect(() => {
    const saved = localStorage.getItem('density') as Density | null
    if (saved === 'compact') setDensity('compact')
  }, [])

  function toggle() {
    const next = density === 'compact' ? 'comfortable' : 'compact'
    localStorage.setItem('density', next)
    setDensity(next)
  }

  return (
    <div className="card">
      <div className="toolbar" style={{ padding: 12, justifyContent: 'space-between' }}>
        <span className="muted">{tickets.length} tickets</span>
        <button onClick={toggle}>{density === 'compact' ? 'Comfortable view' : 'Compact view'}</button>
      </div>
      <table className={density}>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            {role === 'agent' && <th>Change</th>}
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id}>
              <td className="muted">{t.id}</td>
              <td><Link href={`/tickets/${t.id}`}>{t.title}</Link></td>
              <td>{t.category.name}</td>
              <td>{t.priority}</td>
              <td><StatusPill status={t.status} /></td>
              {role === 'agent' && (
                <td><StatusSelect id={t.id} status={t.status} /></td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
