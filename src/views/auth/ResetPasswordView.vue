<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { apiResetPassword } from '../../api'

const route = useRoute()
const router = useRouter()

const form = ref({
  token: typeof route.query.token === 'string' ? route.query.token : '',
  newPassword: '',
  confirm: '',
})
const error = ref('')
const toast = ref('')
const submitting = ref(false)
let toastTimer: number | undefined

const canSubmit = computed(
  () =>
    form.value.token.trim().length > 0 &&
    form.value.newPassword.length >= 6 &&
    form.value.newPassword === form.value.confirm,
)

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
  if (form.value.newPassword !== form.value.confirm) {
    error.value = '两次输入的密码不一致'
    return
  }
  submitting.value = true
  try {
    await apiResetPassword({
      token: form.value.token.trim(),
      newPassword: form.value.newPassword,
    })
    showToast('密码已更新，请使用新密码登录。')
    form.value.newPassword = ''
    form.value.confirm = ''
    setTimeout(() => router.replace('/login'), 600)
  } catch (err: any) {
    error.value = err?.message || '重置失败，请稍后重试'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="card auth">
    <div>
      <p class="pill">Account</p>
      <h1>Reset password</h1>
      <p class="muted">从邮件中打开链接，或手动粘贴 token 以设置新密码。</p>
    </div>

    <form class="auth__form" @submit.prevent="handleSubmit">
      <label>
        <span>Reset token</span>
        <input
          v-model="form.token"
          required
          placeholder="token"
          :disabled="submitting"
          autofocus
        />
      </label>
      <label>
        <span>New password</span>
        <input
          v-model="form.newPassword"
          type="password"
          required
          minlength="6"
          maxlength="64"
          placeholder="至少 6 位密码"
          :disabled="submitting"
        />
      </label>
      <label>
        <span>Confirm password</span>
        <input
          v-model="form.confirm"
          type="password"
          required
          minlength="6"
          maxlength="64"
          placeholder="Repeat password"
          :disabled="submitting"
        />
      </label>
      <p v-if="error" class="error">{{ error }}</p>
      <transition name="fade">
        <p v-if="toast" class="toast">{{ toast }}</p>
      </transition>
      <button class="btn btn-primary" type="submit" :disabled="submitting || !canSubmit">
        {{ submitting ? 'Resetting...' : 'Reset password' }}
      </button>
      <p class="muted">
        没有 token？
        <RouterLink to="/forgot-password">重新发送</RouterLink>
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
