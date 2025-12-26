import { request } from '../http'
import type { Paginated, PageParams, Reward, Task } from '../types'

export function adminFetchTasks(params?: PageParams) {
  return request<Paginated<Task>>({ url: '/admin/tasks', method: 'GET', params })
}

export function adminFetchPendingSubmissions(params?: PageParams & { status?: string }) {
  return request<Paginated<Record<string, unknown>>>({
    url: '/admin/submissions',
    method: 'GET',
    params,
  })
}

export function adminApproveSubmission(
  id: number | string,
  data: { points: number; comment?: string },
) {
  return request<null>({ url: `/admin/submissions/${id}/approve`, method: 'POST', data })
}

export function adminRejectSubmission(id: number | string, data: { comment: string }) {
  return request<null>({ url: `/admin/submissions/${id}/reject`, method: 'POST', data })
}

export function adminSaveReward(data: Partial<Reward>) {
  return request<Reward>({ url: '/admin/rewards', method: 'POST', data })
}

export function adminUpdateStock(id: number | string, quantity: number) {
  return request<Reward>({ url: `/admin/rewards/${id}/stock`, method: 'POST', data: { quantity } })
}

export function adminToggleReward(id: number | string, on: boolean) {
  return request<Reward>({ url: `/admin/rewards/${id}/${on ? 'on' : 'off'}`, method: 'POST' })
}

export function adminSavePool(data: Record<string, unknown>) {
  return request<null>({ url: '/admin/pools', method: 'POST', data })
}

export function adminUpdatePoolItems(
  id: number | string,
  items: Array<{ rewardId: number; sortNo: number }>,
) {
  return request<null>({ url: `/admin/pools/${id}/items`, method: 'PUT', data: { items } })
}

export function adminSendMessage(data: { title: string; content: string; receiver?: string }) {
  return request<null>({ url: '/admin/messages/send', method: 'POST', data })
}

export function adminFetchOrders(params?: PageParams) {
  return request<Paginated<Record<string, unknown>>>({
    url: '/admin/orders',
    method: 'GET',
    params,
  })
}
