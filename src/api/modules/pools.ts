import { request } from '../http'
import type { PageParams, PageResult, Pool } from '../types'

function withPageDefaults(params?: PageParams) {
  const { page = 1, size = 10, ...rest } = params || {}
  return { page, size, ...rest }
}

export function fetchPools(params?: PageParams) {
  return request<PageResult<Pool>>({ url: '/pools', method: 'GET', params: withPageDefaults(params) })
}

export function fetchPoolDetail(poolNo: string) {
  return request<Pool>({ url: `/pools/${poolNo}`, method: 'GET' })
}
