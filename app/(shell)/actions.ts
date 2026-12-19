'use server'

import { redirect } from 'next/navigation'
import { API_URL } from '@/lib/api'
import { getRefreshToken, clearSession } from '@/lib/session'

export async function logout() {
  const refreshToken = await getRefreshToken()

  // Best-effort: tell the API to revoke the session. We clear cookies
  // regardless of whether the API call succeeds.
  if (refreshToken) {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    }).catch(() => {})
  }

  await clearSession()
  redirect('/login')
}
