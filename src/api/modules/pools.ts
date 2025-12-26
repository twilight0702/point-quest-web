import { request } from '../http'
import type { Paginated, PageParams, Reward } from '../types'

export interface Pool {
  id: number
  name: string
  status: string
}

export function fetchPools(params?: PageParams) {
  return request<Paginated<Pool>>({ url: '/pools', method: 'GET', params })
}

export function fetchPoolDetail(id: number | string) {
  return request<Pool>({ url: `/pools/${id}`, method: 'GET' })
}

export function fetchPoolItems(id: number | string) {
  return request<Paginated<Reward>>({ url: `/pools/${id}/items`, method: 'GET' })
}
