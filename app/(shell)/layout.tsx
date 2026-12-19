import { Suspense } from 'react'
import Link from 'next/link'
import { getCategories, getCurrentUser } from '@/lib/tickets'
import { InboxBadge } from '@/components/InboxBadge'
import { LogoutButton } from '@/components/LogoutButton'

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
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
        <Suspense fallback={<p className="muted">Loading…</p>}>
          <UserSection />
        </Suspense>
      </aside>
      <main className="main">{children}</main>
    </div>
  )
}

async function UserSection() {
  const user = await getCurrentUser()
  return (
    <>
      <p style={{ margin: 0, fontSize: 14 }}>{user.name}</p>
      <p className="muted" style={{ margin: '2px 0 0' }}>{user.email}</p>
      <LogoutButton />
    </>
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
