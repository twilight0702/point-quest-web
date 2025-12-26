import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import type { ApiError, ApiResponse } from './types'

const apiBaseURL = import.meta.env.VITE_API_BASE || '/api'

const client: AxiosInstance = axios.create({
  baseURL: apiBaseURL,
  withCredentials: true,
  timeout: 10000,
})

client.interceptors.response.use(
  (response: AxiosResponse<ApiResponse<unknown>>) => {
    const payload = response.data
    if (payload && typeof payload.code === 'number' && payload.code !== 200) {
      const err: ApiError = { code: payload.code, message: payload.message || 'Request failed' }
      return Promise.reject(err)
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
