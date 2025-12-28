import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  apiLogin,
  apiLogout,
  apiRegister,
  getStoredToken,
  setAuthToken,
  type LoginPayload,
  type RegisterPayload,
  type UserInfo,
} from '../api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserInfo | null>(null)
  const token = ref<string | null>(null)
  const loading = ref(false)

  const USER_KEY = 'auth_user'

  function decodePayload(jwt: string) {
    try {
      const payload = jwt.split('.')[1]
      if (!payload) return null
      const base = payload.replace(/-/g, '+').replace(/_/g, '/')
      const padded = base.padEnd(Math.ceil(base.length / 4) * 4, '=')
      return JSON.parse(atob(padded))
    } catch {
      return null
    }
  }

  function decodeExpiry(jwt: string) {
    const parsed = decodePayload(jwt)
    return parsed && typeof parsed.exp === 'number' ? parsed.exp * 1000 : null
  }

  function isTokenExpired(jwt: string) {
    const exp = decodeExpiry(jwt)
    if (!exp) return false
    return Date.now() >= exp
  }

  function readStoredUser(): UserInfo | null {
    if (typeof localStorage === 'undefined') return null
    try {
      const raw = localStorage.getItem(USER_KEY)
      return raw ? (JSON.parse(raw) as UserInfo) : null
    } catch {
      return null
    }
  }

  function writeStoredUser(value: UserInfo | null) {
    if (typeof localStorage === 'undefined') return
    if (!value) {
      localStorage.removeItem(USER_KEY)
      return
    }
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(value))
    } catch {
      /* ignore persistence errors */
    }
  }

  function persistToken(value: string | null) {
    token.value = value
    setAuthToken(value)
  }

  function buildUserFromToken(jwt: string): UserInfo | null {
    const payload = decodePayload(jwt)
    if (!payload) return null
    const username = payload.username || payload.sub
    if (typeof username !== 'string') return null
    return {
      username,
      email: typeof payload.email === 'string' ? payload.email : undefined,
      role: typeof payload.role === 'string' ? payload.role : undefined,
    }
  }

  function persistSession(nextToken: string | null, info: UserInfo | null) {
    persistToken(nextToken)
    user.value = info
    writeStoredUser(info)
  }

  function clearSession() {
    persistSession(null, null)
  }

  async function init() {
    loading.value = true
    try {
      const storedToken = getStoredToken()
      if (!storedToken) {
        clearSession()
        return
      }
      if (isTokenExpired(storedToken)) {
        clearSession()
        return
      }

      const storedUser = readStoredUser() || buildUserFromToken(storedToken)
      persistSession(storedToken, storedUser)
    } finally {
      loading.value = false
    }
  }

  async function login(payload: LoginPayload) {
    loading.value = true
    try {
      const result = await apiLogin(payload)
      const nextUser = result.user ?? buildUserFromToken(result.token)
      persistSession(result.token, nextUser ?? null)
      return user.value
    } catch (err) {
      clearSession()
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(payload: RegisterPayload) {
    loading.value = true
    try {
      const result = await apiRegister(payload)
      const nextUser = result.user ?? buildUserFromToken(result.token)
      persistSession(result.token, nextUser ?? null)
      return user.value
    } catch (err) {
      clearSession()
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      await apiLogout()
    } finally {
      clearSession()
    }
  }

  return { user, token, loading, init, login, register, logout }
})
