<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const form = ref({ email: '', password: '' })
const error = ref('')
const toast = ref('')
const submitting = computed(() => authStore.loading)
let toastTimer: number | undefined

function showToast(message: string, duration = 1800) {
  toast.value = message
  if (toastTimer) {
    clearTimeout(toastTimer)
  }
  toastTimer = window.setTimeout(() => {
    toast.value = ''
  }, duration)
}

async function handleSubmit() {
  error.value = ''
  if (form.value.password.length < 6) {
    error.value = '密码至少 6 位'
    return
  }
  try {
    await authStore.login({ ...form.value })
    showToast('登录成功，欢迎回来')
    const redirect = (route.query.redirect as string) || '/'
    setTimeout(() => router.replace(redirect), 300)
  } catch (err: any) {
    error.value = err?.message || '登录失败，请稍后重试'
  }
}
</script>

<template>
  <section class="card auth">
    <div>
      <p class="pill">账号</p>
      <h1>登录</h1>
      <p class="muted">使用邮箱 + 密码登录。将自动保存登录令牌用于后续请求。</p>
    </div>

    <form class="auth__form" @submit.prevent="handleSubmit">
      <label>
        <span>邮箱</span>
        <input
          v-model="form.email"
          type="email"
          required
          placeholder="you@example.com"
          :disabled="submitting"
          autofocus
        />
      </label>
      <label>
        <span>密码</span>
        <input
          v-model="form.password"
          type="password"
          required
          minlength="6"
          placeholder="至少 6 位密码"
          :disabled="submitting"
        />
      </label>
      <p class="muted">
        忘记密码？
        <RouterLink to="/forgot-password">找回密码</RouterLink>
      </p>
      <p v-if="error" class="error">{{ error }}</p>
      <transition name="fade">
        <p v-if="toast" class="toast">{{ toast }}</p>
      </transition>
      <button class="btn btn-primary" type="submit" :disabled="submitting">
        {{ submitting ? '登录中...' : '登录' }}
      </button>
      <p class="muted">
        还没有账号？
        <RouterLink to="/register">去注册</RouterLink>
      </p>
    </form>
  </section>
</template>

<style scoped>
.auth {
  max-width: 520px;
  margin: 0 auto;
  display: grid;
  gap: 12px;
}

.auth h1 {
  margin: 6px 0;
}

.auth__form {
  display: grid;
  gap: 12px;
}

label {
  display: grid;
  gap: 6px;
  font-weight: 600;
}

.error {
  color: #d14343;
  font-size: 14px;
}

.toast {
  background: #ecfdf3;
  color: #166534;
  border: 1px solid #bbf7d0;
  border-radius: 12px;
  padding: 10px 12px;
  font-weight: 600;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

input {
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font: inherit;
  background: #fff;
}
</style>
