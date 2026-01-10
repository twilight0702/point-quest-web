import { request } from '../http'
import type {
  MyPoints,
  OrderDetail,
  OrderSummary,
  PageParams,
  PageResult,
  PointLedgerEntry,
  PoolDrawRecord,
} from '../types'

function withPageDefaults(params?: PageParams) {
  const { page = 1, size, pageSize, ...rest } = params || {}
  const effectiveSize = typeof size === 'number' ? size : typeof pageSize === 'number' ? pageSize : 10
  return { page, size: effectiveSize, ...rest }
}

export function fetchMyPoints() {
  return request<MyPoints>({ url: '/me/points', method: 'GET' })
}

export function fetchPointLedger(params?: PageParams) {
  return request<PageResult<PointLedgerEntry>>({
    url: '/me/point-ledger',
    method: 'GET',
    params: withPageDefaults(params),
  })
}

export function fetchPoolDraws(params?: PageParams & { poolNo?: string }) {
  return request<PageResult<PoolDrawRecord>>({
    url: '/me/pool-draws',
    method: 'GET',
    params: withPageDefaults(params),
  })
}

export function fetchMyOrders(params?: PageParams) {
  return request<PageResult<OrderSummary>>({
    url: '/orders',
    method: 'GET',
    params: withPageDefaults(params),
  })
}

export function fetchOrderDetail(orderNo: string) {
  return request<OrderDetail>({ url: `/orders/${orderNo}`, method: 'GET' })
}
