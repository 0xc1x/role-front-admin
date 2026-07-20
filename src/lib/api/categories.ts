import type { CreateCategoryDto, ListCategoriesQuery, Category, PaginatedData, UpdateCategoryDto } from '@0xc1x/role-commons'
import { api } from './client'


export type PaginatedResponse<T> = PaginatedData<T>

export const categoriesApi = {
    create: (body: CreateCategoryDto) => {
        api.post<Category>('/categories', body)
    },
    list: (query?: ListCategoriesQuery) => {
        const params = new URLSearchParams()
        if (query?.search) params.set('status', query.search)
        if (query?.page) params.set('page', String(query.page))
        if (query?.limit) params.set('limit', String(query.limit))
        const qs = params.toString()
        return api.get<PaginatedData<Category>>(
            `/categories${qs ? `?${qs}` : ''}`,
        )
    },
    update: (id: string, body: UpdateCategoryDto) => {
        api.patch<Category>(`/categories/${id}`, body)
    }
}