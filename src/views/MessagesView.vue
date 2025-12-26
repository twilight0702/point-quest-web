<template>
  <section class="stack">
    <div class="section-title">
      <h2>Messages</h2>
      <span class="hint">Unread badge, list with pagination, mark-as-read.</span>
    </div>
    <div class="card">
      <div class="msg-row" v-for="i in 5" :key="i">
        <div>
          <div class="title">System notice {{ i }}</div>
          <div class="muted">2025-01-02 12:00</div>
        </div>
        <router-link :to="`/messages/${i}`" class="btn btn-ghost">View</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.msg-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);
}

.title {
  font-weight: 800;
}
</style>
