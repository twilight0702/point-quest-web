import { request } from '../http'
import type { Paginated } from '../types'

export interface PointAccount {
  balance: number
}

export interface PointLedgerEntry {
  id: number
  delta: number
  source: string
  createdAt: string
}

export function fetchMyPoints() {
  return request<PointAccount>({ url: '/me/points', method: 'GET' })
}

export function fetchPointLedger(params?: { page?: number; pageSize?: number }) {
  return request<Paginated<PointLedgerEntry>>({ url: '/me/point-ledger', method: 'GET', params })
}
