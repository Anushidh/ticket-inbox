import 'server-only'
import { api, ApiError, API_URL } from './api'
import { getAccessToken, getRefreshToken, saveSession, clearSession } from './session'

// One promise shared across all concurrent requests that hit token_expired at
// the same moment. While a refresh is in-flight every other caller waits for
// it instead of firing its own refresh (which would burn the refresh token).
let refreshPromise: Promise<string> | null = null

async function refreshAccessToken(): Promise<string> {
  if (refreshPromise) return refreshPromise

  refreshPromise = (async () => {
    const refreshToken = await getRefreshToken()
    if (!refreshToken) throw new ApiError(401, 'no_refresh_token', 'Not authenticated')

    const res = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken }),
    })

    if (!res.ok) {
      await clearSession()
      const body = await res.json().catch(() => ({}))
      throw new ApiError(res.status, body.error ?? 'refresh_failed', body.message ?? res.statusText)
    }

    const { access_token, refresh_token } = await res.json()
    await saveSession(access_token, refresh_token)
    return access_token as string
  })().finally(() => {
    refreshPromise = null
  })

  return refreshPromise
}

// Drop-in replacement for api() that automatically attaches the user's token
// and refreshes it once on token_expired before retrying.
export async function authenticatedApi<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getAccessToken()

  try {
    return await api<T>(path, init, token)
  } catch (err) {
    if (err instanceof ApiError && err.code === 'token_expired') {
      const newToken = await refreshAccessToken()
      return await api<T>(path, init, newToken)
    }
    throw err
  }
}
