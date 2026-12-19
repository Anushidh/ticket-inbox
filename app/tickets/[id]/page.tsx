import Link from 'next/link'
import { Suspense } from 'react'

// TODO(Part C): ticket detail page.
// Needs: loading state, error state with retry, 404 for unknown ids,
// status change with optimistic UI, and related tickets that stream in.
export default function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <p><Link href="/tickets">← All tickets</Link></p>
      <Suspense fallback={null}>
        <TicketId params={params} />
      </Suspense>
    </>
  )
}

async function TicketId({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <h1>Ticket #{id} — TODO</h1>
}
