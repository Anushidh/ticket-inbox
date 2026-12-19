import { Suspense } from 'react'
import { getTickets } from '@/lib/tickets'
import { SearchBox } from '@/components/SearchBox'
import { TicketTable } from '@/components/TicketTable'

export default function TicketsPage() {
  return (
    <>
      <div className="topbar">
        <h1>Tickets</h1>
        <SearchBox />
      </div>
      {/* TODO(Part C): status filter + search driven by the URL (?status=open&q=login) */}
      <Suspense fallback={<p className="muted">Loading tickets…</p>}>
        <TicketList />
      </Suspense>
    </>
  )
}

async function TicketList() {
  const page = await getTickets()
  return <TicketTable tickets={page.items} />
}
