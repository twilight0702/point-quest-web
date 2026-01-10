<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { apiForgotPasswordRequest } from '../../api'

const form = ref({ email: '' })
const error = ref('')
const toast = ref('')
const submitting = ref(false)
let toastTimer: number | undefined

function showToast(message: string, duration = 2200) {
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
  submitting.value = true
  try {
    await apiForgotPasswordRequest({ email: form.value.email.trim() })
    showToast('如果邮箱存在，我们已发送重置链接，请检查邮件。')
  } catch (err: any) {
    error.value = err?.message || '请求失败，请稍后重试'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="card auth">
    <div>
      <p class="pill">Account</p>
      <h1>Forgot password</h1>
      <p class="muted">输入注册邮箱，我们会发送一次性重置链接。</p>
    </div>

    <form class="auth__form" @submit.prevent="handleSubmit">
      <label>
        <span>Email</span>
        <input
          v-model="form.email"
          type="email"
          required
          placeholder="you@example.com"
          :disabled="submitting"
          autofocus
        />
      </label>
      <p v-if="error" class="error">{{ error }}</p>
      <transition name="fade">
        <p v-if="toast" class="toast">{{ toast }}</p>
      </transition>
      <button class="btn btn-primary" type="submit" :disabled="submitting">
        {{ submitting ? 'Sending...' : 'Send reset link' }}
      </button>
      <p class="muted">
        想起密码了？
        <RouterLink to="/login">返回登录</RouterLink>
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
