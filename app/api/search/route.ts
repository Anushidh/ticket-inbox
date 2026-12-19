import type { NextRequest } from 'next/server'
import { authenticatedApi } from '@/lib/apiServer'
import type { TicketPage } from '@/lib/types'

// Cache keyed by both query and token so users never see each other's results.
const cache = new Map<string, TicketPage>()

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? ''
  // The access_token cookie is httpOnly so the browser can't read it, but it
  // is sent automatically with same-origin requests and is available here.
  const token = request.cookies.get('access_token')?.value ?? ''
  const cacheKey = `${token}:${q}`

  const hit = cache.get(cacheKey)
  if (hit) return Response.json(hit)

  const data = await authenticatedApi<TicketPage>(`/tickets?q=${encodeURIComponent(q)}&limit=5`)
  cache.set(cacheKey, data)
  return Response.json(data)
}
