<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchTasks, type ApiError, type Task, type TaskStatus } from '../api'

interface DisplayTask extends Task {
  deadline?: string
  category?: string
}

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Ongoing', value: 'ONGOING' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Closed', value: 'CLOSED' },
]

const statusParamMap: Record<string, string> = {
  ONGOING: 'ONGOING',
  COMPLETED: 'COMPLETED',
  CLOSED: 'CLOSED',
}

const pageSizeOptions = [6, 12, 24]

const fallbackTasks: DisplayTask[] = [
  {
    id: 1,
    taskNo: 'T-1001',
    title: 'Share feedback',
    status: 'ONGOING',
    pointReward: 120,
    deadline: '2025-01-10',
    description: 'Summarize what works well and what can improve.',
    createdBy: 0,
    createdUserType: '',
    createdAt: '',
    updatedAt: '',
    isDel: 0,
  },
  {
    id: 2,
    taskNo: 'T-1002',
    title: 'Upload walkthrough',
    status: 'ONGOING',
    pointReward: 220,
    deadline: '2025-01-14',
    description: 'Record a walkthrough covering main flows.',
    createdBy: 0,
    createdUserType: '',
    createdAt: '',
    updatedAt: '',
    isDel: 0,
  },
  {
    id: 3,
    taskNo: 'T-1003',
    title: 'Bug bounty',
    status: 'CLOSED',
    pointReward: 500,
    deadline: '2025-01-04',
    description: 'Find and document high impact bugs.',
    createdBy: 0,
    createdUserType: '',
    createdAt: '',
    updatedAt: '',
    isDel: 0,
  },
  {
    id: 4,
    taskNo: 'T-1004',
    title: 'Community guide',
    status: 'COMPLETED',
    pointReward: 160,
    deadline: '2025-01-20',
    description: 'Draft a concise community onboarding guide.',
    createdBy: 0,
    createdUserType: '',
    createdAt: '',
    updatedAt: '',
    isDel: 0,
  },
]

const tasks = ref<DisplayTask[]>([])
const activeFilter = ref(filters[0].value)
const page = ref(1)
const pageSize = ref(pageSizeOptions[0])
const total = ref(0)
const loading = ref(false)
const errorMessage = ref('')

const totalPages = computed(() =>
  pageSize.value > 0 ? Math.max(1, Math.ceil(total.value / pageSize.value)) : 1,
)
const pageStart = computed(() => (total.value === 0 ? 0 : (page.value - 1) * pageSize.value + 1))
const pageEnd = computed(() => (total.value === 0 ? 0 : Math.min(total.value, page.value * pageSize.value)))

function formatStatus(status: TaskStatus) {
  if (!status) return 'Unknown'
  if (typeof status === 'string') return status
  return (status.label || status.name || status.code || 'Unknown').toString()
}

function normalizeDeadline(deadline?: string) {
  if (!deadline) return ''
  return deadline.replace('T', ' ').split('.')[0]
}

async function loadTasks() {
  loading.value = true
  errorMessage.value = ''
  try {
    const statusParam =
      activeFilter.value === 'all' ? undefined : statusParamMap[activeFilter.value] || activeFilter.value
    const result = await fetchTasks({
      page: page.value,
      size: pageSize.value,
      status: statusParam,
    })
    const records = result?.records ?? []
    tasks.value = records.map((item) => ({
      ...item,
      deadline: normalizeDeadline(item.deadline),
    }))
    total.value = typeof result?.total === 'number' ? result.total : records.length
  } catch (error) {
    errorMessage.value = (error as ApiError)?.message || 'Unable to load tasks, showing fallback data'
    const statusParam = activeFilter.value === 'all' ? null : activeFilter.value
    const filtered = fallbackTasks.filter((task) =>
      statusParam ? formatStatus(task.status).toUpperCase() === statusParam.toUpperCase() : true,
    )
    total.value = filtered.length
    const start = (page.value - 1) * pageSize.value
    tasks.value = filtered.slice(start, start + pageSize.value)
  } finally {
    loading.value = false
  }
}

function selectFilter(value: string) {
  if (activeFilter.value === value) return
  activeFilter.value = value
  page.value = 1
  loadTasks()
}

function changePageSize(size: number) {
  if (pageSize.value === size) return
  pageSize.value = size
  page.value = 1
  loadTasks()
}

function changePage(step: number) {
  const next = Math.min(Math.max(1, page.value + step), totalPages.value)
  if (next === page.value) return
  page.value = next
  loadTasks()
}

function statusClass(task: DisplayTask) {
  const label = formatStatus(task.status) || 'unknown'
  const safe = label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `status-${safe || 'unknown'}`
}

onMounted(() => {
  loadTasks()
})
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Tasks</h2>
      <span class="hint">Fetch tasks from the API with pagination and status filters</span>
    </div>
    <div class="card">
      <div class="toolbar">
        <div class="filters">
          <button
            v-for="item in filters"
            :key="item.value"
            :class="['btn', 'btn-ghost', { active: activeFilter === item.value }]"
            type="button"
            @click="selectFilter(item.value)"
          >
            {{ item.label }}
          </button>
        </div>
        <label class="page-size">
          <span>Page size</span>
          <select :value="pageSize" @change="changePageSize(Number(($event.target as HTMLSelectElement).value))">
            <option v-for="size in pageSizeOptions" :key="size" :value="size">
              {{ size }} / page
            </option>
          </select>
        </label>
      </div>

      <div v-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-if="loading" class="muted">Loading tasks...</div>
      <div v-else-if="!tasks.length" class="muted empty">No tasks available</div>
      <div v-else class="task-list">
        <router-link
          v-for="task in tasks"
          :key="task.taskNo || task.id"
          :to="`/task/${task.taskNo || task.id}`"
          class="task card"
        >
          <div class="task__header">
            <span class="pill small">#{{ task.taskNo }}</span>
            <div :class="['task__status', statusClass(task)]">{{ formatStatus(task.status) }}</div>
          </div>
          <div class="task__title">{{ task.title }}</div>
          <p v-if="task.description" class="task__desc muted">
            {{ task.description }}
          </p>
          <div class="task__meta">
            <span class="badge">+{{ task.pointReward }} pts</span>
            <span v-if="task.deadline" class="muted">Deadline: {{ task.deadline }}</span>
            <span v-if="task.category" class="pill muted">{{ task.category }}</span>
          </div>
        </router-link>
      </div>

      <div class="pagination-bar">
        <div class="muted">
          Showing {{ pageStart }}-{{ pageEnd }} of {{ total }} tasks
        </div>
        <div class="pager">
          <button class="btn btn-ghost" type="button" :disabled="page === 1" @click="changePage(-1)">
            Prev
          </button>
          <span class="muted">Page {{ page }} / {{ totalPages }}</span>
          <button
            class="btn btn-ghost"
            type="button"
            :disabled="page === totalPages"
            @click="changePage(1)"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.error {
  margin-bottom: 8px;
  color: #b91c1c;
  font-weight: 700;
}

.btn.active {
  background: linear-gradient(120deg, var(--color-primary), var(--color-secondary));
  color: #fff;
  border-color: transparent;
}

.page-size {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.page-size select {
  padding: 8px 10px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: #fff;
  font-weight: 700;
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

.task__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.task__title {
  font-weight: 800;
}

.task__desc {
  line-height: 1.5;
}

.task__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.task__status {
  font-weight: 700;
  text-transform: capitalize;
}

.pill.small {
  padding: 4px 8px;
}

.status-ongoing {
  color: #0ea5e9;
}

.status-completed {
  color: #16a34a;
}

.status-closed {
  color: #9ca3af;
}

.status-unknown {
  color: #6b7280;
}

.pagination-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
}

.pager {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn[disabled] {
  cursor: not-allowed;
  opacity: 0.6;
}

.empty {
  padding: 8px 0;
}
</style>
