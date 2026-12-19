'use client'

import { useActionState } from 'react'
import { login } from './actions'

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(login, undefined)

  return (
    <form action={formAction} style={{ display: 'grid', gap: 16 }}>
      {/* Carry the return URL through the form submission */}
      {next && <input type="hidden" name="next" value={next} />}

      <div style={{ display: 'grid', gap: 6 }}>
        <label htmlFor="email" style={{ fontSize: 14 }}>Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ display: 'grid', gap: 6 }}>
        <label htmlFor="password" style={{ fontSize: 14 }}>Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          style={{ width: '100%' }}
        />
      </div>

      {state?.error && (
        <p role="alert" style={{ margin: 0, fontSize: 14, color: '#c0392b' }}>
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} style={{ marginTop: 4 }}>
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}
