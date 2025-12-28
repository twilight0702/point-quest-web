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
      <p class="pill">Account</p>
      <h1>Register</h1>
      <p class="muted">注册后自动登录，请使用有效邮箱。</p>
    </div>

    <form class="auth__form" @submit.prevent="handleSubmit">
      <label>
        <span>Username</span>
        <input
          v-model="form.username"
          required
          minlength="3"
          maxlength="32"
          placeholder="unique username"
          :disabled="submitting"
          autofocus
        />
      </label>
      <label>
        <span>Email</span>
        <input
          v-model="form.email"
          type="email"
          required
          placeholder="you@example.com"
          :disabled="submitting"
        />
      </label>
      <label>
        <span>Password</span>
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
      <button class="btn btn-primary" type="submit" :disabled="submitting">
        {{ submitting ? 'Creating account...' : 'Create account' }}
      </button>
      <p class="muted">
        Already registered?
        <RouterLink to="/login">Login</RouterLink>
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
