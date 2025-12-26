<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const taskId = route.params.id
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <div>
        <p class="pill">Task {{ taskId }}</p>
        <h2>Task detail & requirements</h2>
      </div>
      <RouterLink class="btn btn-primary" :to="`/submission/new?taskId=${taskId}`"
        >Submit proof</RouterLink
      >
    </div>
    <div class="grid grid-3">
      <div class="info">
        <div class="label">Reward</div>
        <div class="value">+180 points</div>
      </div>
      <div class="info">
        <div class="label">Deadline</div>
        <div class="value">2025-01-12 18:00</div>
      </div>
      <div class="info">
        <div class="label">Status</div>
        <div class="value">Ongoing</div>
      </div>
    </div>
    <div class="stack">
      <h3>Description</h3>
      <p class="muted">
        Outline key steps, required formats, and validation rules. Mention that submissions become
        SUBMITTED/PENDING and await admin approval to release points.
      </p>
    </div>
  </section>
</template>

<style scoped>
.info {
  background: #f8fafc;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 12px;
}

.label {
  font-weight: 700;
  color: var(--color-text-muted);
}

.value {
  font-size: 18px;
  font-weight: 800;
}
</style>
