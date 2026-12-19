'use client'

import { useTransition } from 'react'
import { logout } from '@/app/(shell)/actions'

export function LogoutButton() {
  const [pending, startTransition] = useTransition()

  return (
    <button
      style={{ marginTop: 8, fontSize: 13, width: '100%' }}
      disabled={pending}
      onClick={() => startTransition(() => logout())}
    >
      {pending ? 'Signing out…' : 'Log out'}
    </button>
  )
}
