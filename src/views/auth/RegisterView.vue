<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const form = ref({ username: '', email: '', password: '', confirm: '' })
const error = ref('')
const submitting = computed(() => authStore.loading)

async function handleSubmit() {
  error.value = ''
  if (form.value.password.length < 6) {
    error.value = '密码至少 6 位'
    return
  }
  if (form.value.password !== form.value.confirm) {
    error.value = '两次输入的密码不一致'
    return
  }
  try {
    await authStore.register({
      username: form.value.username.trim(),
      email: form.value.email.trim(),
      password: form.value.password,
    })
    router.replace('/')
  } catch (err: any) {
    error.value = err?.message || '注册失败，请稍后再试'
  }
}
</script>

<template>
  <section class="card auth">
    <div>
      <p class="pill">账号</p>
      <h1>注册</h1>
      <p class="muted">注册后自动登录，请使用有效邮箱。</p>
    </div>

    <form class="auth__form" @submit.prevent="handleSubmit">
      <label>
        <span>用户名</span>
        <input
          v-model="form.username"
          required
          minlength="3"
          maxlength="32"
          placeholder="用户名（唯一）"
          :disabled="submitting"
          autofocus
        />
      </label>
      <label>
        <span>邮箱</span>
        <input
          v-model="form.email"
          type="email"
          required
          placeholder="you@example.com"
          :disabled="submitting"
        />
      </label>
      <label>
        <span>密码</span>
        <input
          v-model="form.password"
          type="password"
          required
          minlength="6"
          maxlength="64"
          placeholder="至少 6 位密码"
          :disabled="submitting"
        />
      </label>
      <label>
        <span>确认密码</span>
        <input
          v-model="form.confirm"
          type="password"
          required
          minlength="6"
          maxlength="64"
          placeholder="再次输入密码"
          :disabled="submitting"
        />
      </label>
      <p v-if="error" class="error">{{ error }}</p>
      <button class="btn btn-primary" type="submit" :disabled="submitting">
        {{ submitting ? '创建中...' : '创建账号' }}
      </button>
      <p class="muted">
        已有账号？
        <RouterLink to="/login">去登录</RouterLink>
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

input {
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font: inherit;
  background: #fff;
}
</style>
