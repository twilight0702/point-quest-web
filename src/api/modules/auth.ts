import { request } from '../http'
import type { UserInfo } from '../types'

export interface LoginPayload {
  username: string
  password: string
}

export function apiLogin(data: LoginPayload) {
  return request<UserInfo>({ url: '/auth/login', method: 'POST', data })
}

export function apiRegister(data: LoginPayload) {
  return request<null>({ url: '/auth/register', method: 'POST', data })
}

export function apiLogout() {
  return request<null>({ url: '/auth/logout', method: 'POST' })
}

export function apiMe() {
  return request<UserInfo>({ url: '/auth/me', method: 'GET' })
}
