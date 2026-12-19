import { cacheLife, cacheTag } from 'next/cache'
import { authenticatedApi } from './apiServer'
import type { Category, TicketDetail, TicketPage, User } from './types'

export async function getCurrentUser(): Promise<User> {
  return authenticatedApi<User>('/me')
}

export async function getTickets(filters: { status?: string; q?: string } = {}) {
  'use cache'
  cacheLife('hours')
  cacheTag('tickets')

  const params = new URLSearchParams()
  if (filters.status) params.set('status', filters.status)
  if (filters.q) params.set('q', filters.q)
  return authenticatedApi<TicketPage>(`/tickets?${params}`)
}

export async function getTicket(id: number) {
  'use cache'
  cacheLife('hours')
  cacheTag('tickets')
  return authenticatedApi<TicketDetail>(`/tickets/${id}`)
}

export async function getCategories() {
  return authenticatedApi<{ items: Category[] }>('/meta/categories')
}
