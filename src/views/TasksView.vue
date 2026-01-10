<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetchTasks, type ApiError, type Task, type TaskStatus } from '../api'

interface DisplayTask extends Task {
  deadline?: string
  category?: string
}

const filters = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'ONGOING' },
  { label: '已完成', value: 'COMPLETED' },
  { label: '已关闭', value: 'CLOSED' },
]

const statusParamMap: Record<string, string> = {
  ONGOING: 'ONGOING',
  COMPLETED: 'COMPLETED',
  CLOSED: 'CLOSED',
}

const pageSizeOptions = [6, 12, 24]

const statusLabelMap: Record<string, string> = {
  ONGOING: '进行中',
  COMPLETED: '已完成',
  CLOSED: '已关闭',
}

const fallbackTasks: DisplayTask[] = [
  {
    id: 1,
    taskNo: 'T-1001',
    title: '反馈分享',
    status: 'ONGOING',
    pointReward: 120,
    deadline: '2025-01-10',
    description: '总结哪些地方做得好，以及哪些地方可以改进。',
    createdBy: 0,
    createdUserType: '',
    createdAt: '',
    updatedAt: '',
    isDel: 0,
  },
  {
    id: 2,
    taskNo: 'T-1002',
    title: '上传演示流程',
    status: 'ONGOING',
    pointReward: 220,
    deadline: '2025-01-14',
    description: '录制包含主要流程的演示。',
    createdBy: 0,
    createdUserType: '',
    createdAt: '',
    updatedAt: '',
    isDel: 0,
  },
  {
    id: 3,
    taskNo: 'T-1003',
    title: '漏洞悬赏',
    status: 'CLOSED',
    pointReward: 500,
    deadline: '2025-01-04',
    description: '发现并记录高影响漏洞。',
    createdBy: 0,
    createdUserType: '',
    createdAt: '',
    updatedAt: '',
    isDel: 0,
  },
  {
    id: 4,
    taskNo: 'T-1004',
    title: '社区指南',
    status: 'COMPLETED',
    pointReward: 160,
    deadline: '2025-01-20',
    description: '撰写简明的社区入门指南。',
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
  if (!status) return '未知'
  const raw = typeof status === 'string' ? status : (status.label || status.name || status.code || '').toString()
  const key = raw.toUpperCase()
  return statusLabelMap[key] || raw || '未知'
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
    errorMessage.value = (error as ApiError)?.message || '无法加载任务，已显示示例数据'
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
  const raw =
    typeof task.status === 'string'
      ? task.status
      : (task.status?.code || task.status?.name || task.status?.label || 'unknown').toString()
  const safe = raw.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `status-${safe || 'unknown'}`
}

onMounted(() => {
  loadTasks()
})
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>任务</h2>
      <span class="hint">从接口获取任务，支持分页与状态筛选</span>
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
          <span>每页数量</span>
          <select :value="pageSize" @change="changePageSize(Number(($event.target as HTMLSelectElement).value))">
            <option v-for="size in pageSizeOptions" :key="size" :value="size">
              {{ size }} / 页
            </option>
          </select>
        </label>
      </div>

      <div v-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-if="loading" class="muted">任务加载中...</div>
      <div v-else-if="!tasks.length" class="muted empty">暂无任务</div>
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
            <span class="badge">+{{ task.pointReward }} 积分</span>
            <span v-if="task.deadline" class="muted">截止时间：{{ task.deadline }}</span>
            <span v-if="task.category" class="pill muted">{{ task.category }}</span>
          </div>
        </router-link>
      </div>

      <div class="pagination-bar">
        <div class="muted">
          显示 {{ pageStart }}-{{ pageEnd }} / 共 {{ total }} 条任务
        </div>
        <div class="pager">
          <button class="btn btn-ghost" type="button" :disabled="page === 1" @click="changePage(-1)">
            上一页
          </button>
          <span class="muted">第 {{ page }} / {{ totalPages }} 页</span>
          <button
            class="btn btn-ghost"
            type="button"
            :disabled="page === totalPages"
            @click="changePage(1)"
          >
            下一页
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
