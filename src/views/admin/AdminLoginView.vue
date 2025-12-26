<template>
  <section class="card stack" style="max-width: 520px; margin: 0 auto">
    <div class="section-title">
      <h2>Admin Login</h2>
      <span class="hint">Role = ADMIN required for /admin/** APIs.</span>
    </div>
    <label class="field">
      <span>Username</span>
      <input placeholder="admin" />
    </label>
    <label class="field">
      <span>Password</span>
      <input type="password" placeholder="••••••••" />
    </label>
    <button class="btn btn-primary" type="button">Login</button>
  </section>
</template>

<style scoped>
.field {
  display: grid;
  gap: 6px;
}

input {
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  font: inherit;
}
</style>
