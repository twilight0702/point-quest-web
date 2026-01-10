<template>
  <section class="stack">
    <div class="section-title">
      <h2>后台概览</h2>
      <span class="hint">任务、提交、奖励、奖池、消息、订单快捷入口。</span>
    </div>
    <div class="grid grid-3">
      <router-link to="/admin/tasks" class="card admin-card">任务</router-link>
      <router-link to="/admin/submissions" class="card admin-card">提交</router-link>
      <router-link to="/admin/rewards" class="card admin-card">奖励</router-link>
      <router-link to="/admin/pools" class="card admin-card">奖池</router-link>
      <router-link to="/admin/messages/send" class="card admin-card">消息</router-link>
      <router-link to="/admin/orders" class="card admin-card">订单</router-link>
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
