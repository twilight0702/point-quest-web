import { request } from '../http'
import type {
  PageResult,
  Task,
  TaskSubmissionCreation,
  TaskSubmissionDetail,
  TaskSubmissionRequest,
  TaskSubmissionSummary,
  PageSubmissions,
} from '../types'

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
  return request<TaskSubmissionCreation>({
    url: `/tasks/${taskNo}/submissions`,
    method: 'POST',
    data,
  })
}

export function uploadSubmissionFiles(submissionNo: string, files: File[]) {
  const formData = new FormData()
  files.forEach((file) => formData.append('files', file))
  return request<void>({
    url: `/tasks/${submissionNo}/uploads`,
    method: 'POST',
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export function fetchMySubmissions(params?: { page?: number; size?: number; status?: string }) {
  return request<PageSubmissions>({
    url: '/me/submissions',
    method: 'GET',
    params,
  })
}

export function fetchMySubmissionDetail(submissionNo: string) {
  return request<TaskSubmissionDetail>({
    url: `/me/submissions/${submissionNo}`,
    method: 'GET',
  })
}
