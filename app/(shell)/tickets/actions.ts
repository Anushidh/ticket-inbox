'use server'

import { updateTag } from 'next/cache'
import { authenticatedApi } from '@/lib/apiServer'
import { getCurrentUser } from '@/lib/tickets'
import type { TicketStatus } from '@/lib/types'

export async function updateStatus(id: number, status: TicketStatus): Promise<{ error: string } | undefined> {
  const user = await getCurrentUser()

  if (user.role !== 'agent') {
    return { error: 'Viewers cannot change ticket status.' }
  }

  await authenticatedApi(`/tickets/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  updateTag('tickets')
}
