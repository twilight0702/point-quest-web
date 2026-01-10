<template>
  <section class="stack">
    <div class="section-title">
      <h2>后台提交审核</h2>
      <span class="hint">审核待提交，批准/驳回并附带评语与积分。</span>
    </div>
    <div class="card">
      <div class="muted">列表展示待审核提交及详情。</div>
      <div class="actions">
        <button class="btn btn-ghost" type="button">驳回</button>
        <button class="btn btn-primary" type="button">通过</button>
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
