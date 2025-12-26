<template>
  <section class="stack">
    <div class="section-title">
      <h2>Admin · Rewards</h2>
      <span class="hint"
        >Create/edit rewards, adjust stock with optimistic lock (version), on/offline.</span
      >
    </div>
    <div class="card">
      <div class="muted">Manage reward inventory and status.</div>
      <div class="actions">
        <button class="btn btn-ghost" type="button">Adjust stock</button>
        <button class="btn btn-primary" type="button">New reward</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
</style>
