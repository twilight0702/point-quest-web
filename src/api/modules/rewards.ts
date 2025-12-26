import { request } from '../http'
import type { Paginated, PageParams, Reward } from '../types'

export function fetchRewards(params?: PageParams & { poolId?: number }) {
  return request<Paginated<Reward>>({ url: '/rewards', method: 'GET', params })
}

export function searchRewards(
  params?: PageParams & { keyword?: string; category?: string; onlyAvailable?: boolean },
) {
  return request<Paginated<Reward>>({ url: '/rewards/search', method: 'GET', params })
}

export function fetchRewardDetail(id: number | string) {
  return request<Reward>({ url: `/rewards/${id}`, method: 'GET' })
}
