import { request } from '../http'
import type { PageResult, Task, TaskSubmission, TaskSubmissionRequest } from '../types'

export interface TaskListParams {
  page?: number
  size?: number
  status?: string
}

export function fetchTasks(params?: TaskListParams) {
  return request<PageResult<Task>>({ url: '/tasks', method: 'GET', params })
}

export function fetchTaskDetail(taskNo: string) {
  return request<Task>({ url: `/tasks/${taskNo}`, method: 'GET' })
}

export function submitTaskProof(
  taskNo: string,
  data: TaskSubmissionRequest,
) {
  return request<TaskSubmission>({
    url: `/tasks/${taskNo}/submissions`,
    method: 'POST',
    data,
  })
}

export function fetchMySubmissions(params?: { page?: number; size?: number; status?: string }) {
  return request<PageResult<TaskSubmission>>({
    url: '/me/submissions',
    method: 'GET',
    params,
  })
}

export function fetchMySubmissionDetail(submissionNo: string) {
  return request<TaskSubmission>({
    url: `/me/submissions/${submissionNo}`,
    method: 'GET',
  })
}
