<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const form = ref({ username: '', password: '' })
</script>

<template>
  <section class="card auth">
    <div>
      <p class="pill">Account</p>
      <h1>Login</h1>
      <p class="muted">Use username + password. Successful login issues an HttpOnly JWT cookie.</p>
    </div>

    <form class="auth__form" @submit.prevent>
      <label>
        <span>Username</span>
        <input v-model="form.username" required placeholder="unique username" />
      </label>
      <label>
        <span>Password</span>
        <input
          v-model="form.password"
          type="password"
          required
          minlength="8"
          placeholder="••••••••"
        />
      </label>
      <button class="btn btn-primary" type="submit">Login</button>
      <p class="muted">
        No account?
        <RouterLink to="/register">Register</RouterLink>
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

input {
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font: inherit;
  background: #fff;
}
</style>
