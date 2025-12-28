<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { fetchTaskDetail, type ApiError, type Task, type TaskStatus } from '../api'

const route = useRoute()
const taskNo = computed(() => String(route.params.taskNo || route.params.id || ''))
const task = ref<Task | null>(null)
const loading = ref(false)
const errorMessage = ref('')

function formatStatus(status: TaskStatus) {
  if (!status) return 'Unknown'
  if (typeof status === 'string') return status
  return (status.label || status.name || status.code || 'Unknown').toString()
}

function formatDate(value?: string) {
  if (!value) return ''
  return value.replace('T', ' ').split('.')[0]
}

async function loadTask() {
  if (!taskNo.value) return
  loading.value = true
  errorMessage.value = ''
  try {
    task.value = await fetchTaskDetail(taskNo.value)
  } catch (error) {
    errorMessage.value = (error as ApiError)?.message || 'Unable to load task'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadTask()
})
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <div>
        <p class="pill">Task {{ task?.taskNo || taskNo }}</p>
        <h2>{{ task?.title || 'Task detail & requirements' }}</h2>
      </div>
      <RouterLink v-if="taskNo" class="btn btn-primary" :to="`/submission/new?taskNo=${taskNo}`">
        Submit proof
      </RouterLink>
    </div>

    <div v-if="loading" class="muted">Loading task...</div>
    <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
    <div v-else-if="task" class="stack">
      <div class="grid grid-3 metadata">
        <div class="info">
          <div class="label">Reward</div>
          <div class="value">+{{ task.pointReward }} points</div>
        </div>
        <div class="info">
          <div class="label">Deadline</div>
          <div class="value">{{ formatDate(task.deadline) || 'N/A' }}</div>
        </div>
        <div class="info">
          <div class="label">Status</div>
          <div class="value">{{ formatStatus(task.status) }}</div>
        </div>
      </div>
      <div class="stack">
        <h3>Description</h3>
        <p class="muted" v-if="task.description">
          {{ task.description }}
        </p>
        <p v-else class="muted">No description yet</p>
      </div>
    </div>
    <div v-else class="muted">Task not found</div>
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

.metadata {
  gap: 12px;
}

.error {
  color: #b91c1c;
  font-weight: 700;
}
</style>
