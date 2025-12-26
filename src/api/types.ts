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
}

export interface Paginated<T> {
  list: T[]
  total: number
}

// Domain stubs for the front-end scaffolding
export interface UserInfo {
  username: string
  role: 'USER' | 'ADMIN'
}

export interface Task {
  id: number
  title: string
  status: string
  pointReward: number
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
