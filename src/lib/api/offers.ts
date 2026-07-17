import type { ListOffersQuery, OfferWithBusiness, PaginatedData } from '@0xc1x/role-commons'
import { api } from './client'

export type { ListOffersQuery, OfferWithBusiness }

export type PaginatedResponse<T> = PaginatedData<T>

export const offersApi = {
  list: (query?: Partial<ListOffersQuery>) => {
    const params = new URLSearchParams()
    if (query?.category) params.set('category', query.category)
    if (query?.business_id) params.set('business_id', query.business_id)
    if (query?.page) params.set('page', String(query.page))
    if (query?.limit) params.set('limit', String(query.limit))
    const qs = params.toString()
    return api.get<PaginatedData<OfferWithBusiness>>(
      `/offers${qs ? `?${qs}` : ''}`,
    )
  },
  getById: (id: string) => api.get<OfferWithBusiness>(`/offers/${id}`),
}
