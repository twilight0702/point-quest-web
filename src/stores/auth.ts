import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiLogin, apiLogout, apiMe, type LoginPayload, type UserInfo } from '../api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserInfo | null>(null)
  const loading = ref(false)

  async function init() {
    try {
      loading.value = true
      user.value = await apiMe()
    } catch {
      user.value = null
    } finally {
      loading.value = false
    }
  }

  async function login(payload: LoginPayload) {
    loading.value = true
    try {
      user.value = await apiLogin(payload)
      return user.value
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await apiLogout()
    user.value = null
  }

  return { user, loading, init, login, logout }
})
