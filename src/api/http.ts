import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import type { ApiError, ApiResponse } from './types'

// Default to /api; backend paths are relative to this prefix
const apiBaseURL = import.meta.env.VITE_API_BASE || '/api'

const client: AxiosInstance = axios.create({
  baseURL: apiBaseURL,
  withCredentials: true,
  timeout: 10000,
})

const AUTH_TOKEN_KEY = 'auth_token'
let authToken: string | null = null

export function getStoredToken() {
  if (typeof localStorage === 'undefined') return null
  return localStorage.getItem(AUTH_TOKEN_KEY)
}

export function setAuthToken(token: string | null) {
  authToken = token
  if (typeof localStorage === 'undefined') return
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token)
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY)
  }
}

client.interceptors.request.use((config) => {
  if (authToken) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${authToken}`
  }
  return config
})

client.interceptors.response.use(
  (response: AxiosResponse<ApiResponse<unknown>>) => {
    const payload = response.data
    if (payload && typeof payload.code === 'number') {
      const ok = payload.code === 0 || payload.code === 200
      if (!ok) {
        const err: ApiError = { code: payload.code, message: payload.message || 'Request failed' }
        return Promise.reject(err)
      }
    }
    return response
  },
  (error) => {
    const fallback: ApiError = {
      code: error?.response?.status ?? 500,
      message: error?.response?.data?.message || error.message || 'Network error',
    }
    return Promise.reject(fallback)
  },
)

export async function request<T>(config: AxiosRequestConfig) {
  const res = await client.request<ApiResponse<T>>(config)
  return res.data.data
}

export default client
