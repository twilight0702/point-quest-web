import { request } from '../http'
import type { Message, Paginated, PageParams } from '../types'

export function fetchMessages(params?: PageParams) {
  return request<Paginated<Message>>({ url: '/messages', method: 'GET', params })
}

export function fetchMessageDetail(id: number | string) {
  return request<Message>({ url: `/messages/${id}`, method: 'GET' })
}

export function markMessageRead(id: number | string) {
  return request<null>({ url: `/messages/${id}/read`, method: 'POST' })
}
