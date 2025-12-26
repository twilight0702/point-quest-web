<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const form = ref({ username: '', password: '', confirm: '' })
</script>

<template>
  <section class="card auth">
    <div>
      <p class="pill">Account</p>
      <h1>Register</h1>
      <p class="muted">Username must be unique. Password requires enough complexity.</p>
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
          placeholder="At least 8 characters"
        />
      </label>
      <label>
        <span>Confirm password</span>
        <input
          v-model="form.confirm"
          type="password"
          required
          minlength="8"
          placeholder="Repeat password"
        />
      </label>
      <button class="btn btn-primary" type="submit">Create account</button>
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

input {
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font: inherit;
  background: #fff;
}
</style>
