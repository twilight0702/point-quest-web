export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface ApiError {
  code: number
  message: string
}

export interface PageParams {
  page?: number
  pageSize?: number
  size?: number
}

export interface Paginated<T> {
  list: T[]
  total: number
}

export interface PageResult<T> {
  records: T[]
  total: number
  size?: number
  current?: number
  orders?: Array<Record<string, unknown>>
  optimizeCountSql?: boolean
  searchCount?: boolean
  optimizeJoinOfCountSql?: boolean
  maxLimit?: number
  countId?: string
}

export interface UserInfo {
  id?: number
  username: string
  email?: string
  role?: 'USER' | 'ADMIN' | string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  username: string
  email: string
  password: string
}

export interface AuthResult {
  token: string
  user?: UserInfo
}

export interface Reward {
  id: number
  name: string
  pointCost: number
  stock: number
}

export interface Message {
  id: number
  title: string
  content: string
  read: boolean
  createdAt: string
}

export type TaskStatus = string | { code?: string; name?: string; label?: string; [key: string]: unknown }

export interface Task {
  id: number
  taskNo: string
  title: string
  description: string
  pointReward: number
  deadline: string
  status: TaskStatus
  createdBy: number
  createdUserType: string
  createdAt: string
  updatedAt: string
  isDel: number
}

export interface TaskSubmission {
  id: number
  submissionNo?: string
  submission_no?: string
  taskId?: number
  task_id?: number
  userId?: number
  user_id?: number
  evidenceUrl?: string
  evidence_url?: string
  evidenceText?: string
  evidence_text?: string
  status: TaskStatus
  createdAt?: string
  created_at?: string
  updatedAt?: string
  updated_at?: string
}

export interface TaskSubmissionRequest {
  evidenceUrl?: string
  evidenceText?: string
}
