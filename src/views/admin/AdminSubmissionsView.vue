<template>
  <section class="stack">
    <div class="section-title">
      <h2>Admin · Submissions</h2>
      <span class="hint">Review PENDING submissions, approve/reject with comment and points.</span>
    </div>
    <div class="card">
      <div class="muted">List pending submissions with detail view.</div>
      <div class="actions">
        <button class="btn btn-ghost" type="button">Reject</button>
        <button class="btn btn-primary" type="button">Approve</button>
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
