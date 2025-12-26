import { request } from '../http'
import type { Paginated, PageParams, Task } from '../types'

export function fetchTasks(params?: PageParams & { status?: string; category?: string }) {
  return request<Paginated<Task>>({ url: '/tasks', method: 'GET', params })
}

export function fetchTaskDetail(id: number | string) {
  return request<Task>({ url: `/tasks/${id}`, method: 'GET' })
}

export interface SubmissionPayload {
  taskId: number | string
  description: string
  proofUrl: string
}

export function submitTaskProof(taskId: number | string, data: SubmissionPayload) {
  return request<null>({ url: `/tasks/${taskId}/submissions`, method: 'POST', data })
}

export function fetchMySubmissions(params?: PageParams) {
  return request<Paginated<Record<string, unknown>>>({
    url: '/me/submissions',
    method: 'GET',
    params,
  })
}
