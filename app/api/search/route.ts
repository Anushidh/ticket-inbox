import type { NextRequest } from 'next/server'
import { api } from '@/lib/api'
import type { TicketPage } from '@/lib/types'

// Cache keyed by both query and token so users never see each other's results.
const cache = new Map<string, TicketPage>()

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? ''
  const token = request.headers.get('authorization') ?? ''
  const cacheKey = `${token}:${q}`

  const hit = cache.get(cacheKey)
  if (hit) return Response.json(hit)

  const data = await api<TicketPage>(`/tickets?q=${encodeURIComponent(q)}&limit=5`)
  cache.set(cacheKey, data)
  return Response.json(data)
}
