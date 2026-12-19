'use server'

import { updateTag } from 'next/cache'
import { authenticatedApi } from '@/lib/apiServer'
import type { TicketStatus } from '@/lib/types'

export async function updateStatus(id: number, status: TicketStatus) {
  await authenticatedApi(`/tickets/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  updateTag('tickets')
}
