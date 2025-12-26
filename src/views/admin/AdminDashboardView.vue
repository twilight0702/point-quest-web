<template>
  <section class="stack">
    <div class="section-title">
      <h2>Admin Dashboard</h2>
      <span class="hint">Quick links to tasks, submissions, rewards, pools, messages, orders.</span>
    </div>
    <div class="grid grid-3">
      <router-link to="/admin/tasks" class="card admin-card">Tasks</router-link>
      <router-link to="/admin/submissions" class="card admin-card">Submissions</router-link>
      <router-link to="/admin/rewards" class="card admin-card">Rewards</router-link>
      <router-link to="/admin/pools" class="card admin-card">Pools</router-link>
      <router-link to="/admin/messages/send" class="card admin-card">Messages</router-link>
      <router-link to="/admin/orders" class="card admin-card">Orders</router-link>
    </div>
  </section>
</template>

<style scoped>
.admin-card {
  text-decoration: none;
  color: inherit;
  font-weight: 800;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
