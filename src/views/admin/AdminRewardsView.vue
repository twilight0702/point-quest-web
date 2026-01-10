<template>
  <section class="stack">
    <div class="section-title">
      <h2>后台奖励</h2>
      <span class="hint">创建/编辑奖励，使用乐观锁（版本）调整库存，上下架。</span>
    </div>
    <div class="card">
      <div class="muted">管理奖励库存与状态。</div>
      <div class="actions">
        <button class="btn btn-ghost" type="button">调整库存</button>
        <button class="btn btn-primary" type="button">新建奖励</button>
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
