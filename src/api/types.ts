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
  size?: number
  pageSize?: number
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

export interface MyPoints {
  balance: number
  updatedAt?: string
}

export interface PointLedgerEntry {
  delta: number
  refType?: string
  refId?: number
  remark?: string
  createdAt?: string
}

export interface PoolDrawRecord {
  poolNo: string
  rewardId: number
  rewardNo?: string
  rewardName?: string
  pointCost: number
  createdAt?: string
}

export interface OrderSummary {
  orderNo: string
  totalPoints: number
  status: string
  createdAt: string
  itemCount: number
}

export interface OrderItem {
  rewardId: number
  rewardName: string
  pointCost: number
  quantity: number
}

export interface OrderDetail extends OrderSummary {
  address?: string
  items: OrderItem[]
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

export interface ForgotPasswordRequestPayload {
  email: string
}

export interface ResetPasswordPayload {
  token: string
  newPassword: string
}

export interface AuthResult {
  token: string
  user?: UserInfo
}

export interface Reward {
  id: number
  name: string
  rewardNo: string
  description?: string
  pointCost: number
  status: string
  stock: number
  imageUrls?: string[]
  imageUrl?: string
  categoryIds?: number[]
  categoryNames?: string[]
  createdAt?: string
  updatedAt?: string
}

export interface Category {
  id: number
  name: string
}

export interface PoolItem {
  rewardId: number
  rewardName: string
  rewardNo: string
  pointCost: number
  rewardStatus: string
  sortNo: number
  weight: number
}

export interface Pool {
  id: number
  poolNo: string
  title: string
  description: string
  pointCost: number
  startAt: string
  endAt: string
  status: string
  type: string
  createdAt: string
  updatedAt: string
  items?: PoolItem[]
}

export interface PoolDrawResult {
  poolNo: string
  rewardId: number
  rewardNo: string
  rewardName: string
  pointCost: number
  remainingPoints: number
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

export interface TaskSubmissionRequest {
  evidenceText?: string
}

export interface TaskSubmissionCreation {
  submissionNo: string
  status: TaskStatus
}

export interface TaskSubmissionSummary {
  submissionNo: string
  taskNo: string
  taskTitle: string
  pointReward: number
  status: TaskStatus
  createAt?: string
}

export interface TaskSubmissionDetail {
  submissionNo: string
  status: TaskStatus
  taskNo: string
  evidencePreviewUrls?: string[]
  evidenceText?: string
}

export type PageSubmissions = PageResult<TaskSubmissionSummary> & { pages?: number }
