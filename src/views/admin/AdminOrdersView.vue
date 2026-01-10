<template>
  <section class="stack">
    <div class="section-title">
      <h2>后台订单</h2>
      <span class="hint">查看订单列表、状态与详情。</span>
    </div>
    <div class="card">
      <div class="order-row head">
        <span>订单号</span>
        <span>状态</span>
        <span>积分</span>
      </div>
      <div class="order-row" v-for="i in 3" :key="i">
        <span>ORD-2025-00{{ i }}</span>
        <span class="pill">已发货</span>
        <span>520</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.order-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);
}

.head {
  font-weight: 800;
}
</style>
