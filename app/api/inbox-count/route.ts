import { authenticatedApi } from '@/lib/apiServer'

export async function GET() {
  const data = await authenticatedApi<{ open: number }>('/tickets/inbox-count')
  return Response.json(data)
}
