import { request } from '../http'
import type {
  AuthResult,
  ForgotPasswordRequestPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  UserInfo,
} from '../types'

export function apiLogin(data: LoginPayload) {
  return request<AuthResult>({ url: '/auth/login', method: 'POST', data })
}

export function apiRegister(data: RegisterPayload) {
  return request<AuthResult>({ url: '/auth/register', method: 'POST', data })
}

export function apiLogout() {
  return request<null>({ url: '/auth/logout', method: 'POST' })
}

export function apiMe() {
  return request<UserInfo>({ url: '/auth/me', method: 'GET' })
}

export function apiForgotPasswordRequest(data: ForgotPasswordRequestPayload) {
  return request<null>({ url: '/auth/forgot-password/request', method: 'POST', data })
}

export function apiResetPassword(data: ResetPasswordPayload) {
  return request<null>({ url: '/auth/forgot-password/reset', method: 'POST', data })
}
