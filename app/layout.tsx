import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { getCategories } from '@/lib/tickets'
import { InboxBadge } from '@/components/InboxBadge'
import './globals.css'

export const metadata: Metadata = { title: 'Ticket Inbox' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <aside className="sidebar">
            <div className="brand">Ticket Inbox</div>
            <h2>Views</h2>
            <ul>
              <li>
                <Link href="/tickets">All tickets</Link> <InboxBadge />
              </li>
            </ul>
            <h2>Categories</h2>
            <Suspense fallback={<p className="muted">Loading…</p>}>
              <CategoryList />
            </Suspense>
            <h2>Signed in as</h2>
            {/* TODO(auth): show the real user and a logout button */}
            <p className="muted">Dev agent (static token)</p>
          </aside>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  )
}

async function CategoryList() {
  const { items } = await getCategories()
  return (
    <ul>
      {items.map((c) => (
        <li key={c.id} className="muted">{c.name}</li>
      ))}
    </ul>
  )
}
