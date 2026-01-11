import { request } from '../http'
import type { Category, PageParams, PageResult, Reward } from '../types'

export interface RewardQuery extends PageParams {
  keyword?: string
  categoryIds?: number[]
  onlyInStock?: boolean
}

function withPageDefaults(params?: PageParams) {
  const { page = 1, size = 10, ...rest } = params || {}
  return { page, size, ...rest }
}

export function fetchRewards(params?: RewardQuery) {
  return request<PageResult<Reward>>({
    url: '/rewards',
    method: 'GET',
    params: withPageDefaults(params),
  })
}

export function searchRewards(params?: RewardQuery) {
  return request<PageResult<Reward>>({
    url: '/rewards/search',
    method: 'GET',
    params: withPageDefaults(params),
  })
}

export function fetchRewardCategories() {
  return request<{ categories: Category[] }>({
    url: '/rewards/categories',
    method: 'GET',
  })
}

export function fetchRewardDetail(rewardNo: string) {
  return request<Reward>({ url: `/rewards/${rewardNo}`, method: 'GET' })
}
