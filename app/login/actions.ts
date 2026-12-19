'use server'

import { redirect } from 'next/navigation'
import { API_URL } from '@/lib/api'
import { saveSession } from '@/lib/session'

type LoginState = { error: string } | undefined

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const next = (formData.get('next') as string) || '/tickets'

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  let res: Response
  try {
    res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
  } catch {
    return { error: 'Could not reach the server. Try again.' }
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    if (body.error === 'invalid_credentials') {
      return { error: 'Incorrect email or password.' }
    }
    return { error: 'Login failed. Please try again.' }
  }

  const { access_token, refresh_token } = await res.json()
  await saveSession(access_token, refresh_token)

  // Ensure the return URL is relative (never redirect to an external domain).
  const destination = next.startsWith('/') ? next : '/tickets'
  redirect(destination)
}
