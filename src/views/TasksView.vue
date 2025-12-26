<script setup lang="ts">
const filters = [
  { label: 'All', value: 'all' },
  { label: 'Ongoing', value: 'ongoing' },
  { label: 'Completed', value: 'completed' },
]

const sampleTasks = [
  { id: 1, title: 'Share feedback', reward: '+120 pts', deadline: '2025-01-10', status: 'Ongoing' },
  {
    id: 2,
    title: 'Upload walkthrough',
    reward: '+220 pts',
    deadline: '2025-01-14',
    status: 'Ongoing',
  },
  { id: 3, title: 'Bug bounty', reward: '+500 pts', deadline: '2025-01-04', status: 'Closed' },
]
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Tasks</h2>
      <span class="hint">Filter by status and type. Pagination ready.</span>
    </div>
    <div class="card">
      <div class="filters">
        <button v-for="item in filters" :key="item.value" class="btn btn-ghost" type="button">
          {{ item.label }}
        </button>
      </div>
      <div class="task-list">
        <router-link
          v-for="task in sampleTasks"
          :key="task.id"
          :to="`/task/${task.id}`"
          class="task card"
        >
          <div class="task__title">{{ task.title }}</div>
          <div class="task__meta">
            <span class="badge">{{ task.reward }}</span>
            <span class="muted">Deadline: {{ task.deadline }}</span>
          </div>
          <div class="task__status">{{ task.status }}</div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.task-list {
  display: grid;
  gap: 10px;
}

.task {
  text-decoration: none;
  color: inherit;
  display: grid;
  gap: 6px;
}

.task__title {
  font-weight: 800;
}

.task__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.task__status {
  font-weight: 700;
  color: #0ea5e9;
}
</style>
