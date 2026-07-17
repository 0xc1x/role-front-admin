import type { CreateOrderRequest, ListOrdersQuery, Order, PaginatedData, UpdateOrderStatusRequest } from '@0xc1x/role-commons'
import { api } from './client'

export type { CreateOrderRequest, ListOrdersQuery, UpdateOrderStatusRequest }

export type PaginatedResponse<T> = PaginatedData<T>

export const ordersApi = {
  create: (body: CreateOrderRequest) =>
    api.post<Order>('/orders', body),
  listMine: (query?: ListOrdersQuery) => {
    const params = new URLSearchParams()
    if (query?.status) params.set('status', query.status)
    if (query?.page) params.set('page', String(query.page))
    if (query?.limit) params.set('limit', String(query.limit))
    const qs = params.toString()
    return api.get<PaginatedData<Order>>(
      `/orders${qs ? `?${qs}` : ''}`,
    )
  },
  getById: (id: string) => api.get<Order>(`/orders/${id}`),
  updateStatus: (id: string, body: UpdateOrderStatusRequest) =>
    api.patch<Order>(`/orders/${id}/status`, body),
}
