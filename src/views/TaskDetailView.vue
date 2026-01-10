<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { fetchTaskDetail, type ApiError, type Task, type TaskStatus } from '../api'

const route = useRoute()
const taskNo = computed(() => String(route.params.taskNo || route.params.id || ''))
const task = ref<Task | null>(null)
const loading = ref(false)
const errorMessage = ref('')

const statusLabelMap: Record<string, string> = {
  ONGOING: '进行中',
  COMPLETED: '已完成',
  CLOSED: '已关闭',
}

function formatStatus(status: TaskStatus) {
  if (!status) return '未知'
  const raw = typeof status === 'string' ? status : (status.label || status.name || status.code || '').toString()
  const key = raw.toUpperCase()
  return statusLabelMap[key] || raw || '未知'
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
    errorMessage.value = (error as ApiError)?.message || '无法加载任务'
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
        <p class="pill">任务 {{ task?.taskNo || taskNo }}</p>
        <h2>{{ task?.title || '任务详情与要求' }}</h2>
      </div>
      <RouterLink v-if="taskNo" class="btn btn-primary" :to="`/submission/new?taskNo=${taskNo}`">
        提交证明
      </RouterLink>
    </div>

    <div v-if="loading" class="muted">任务加载中...</div>
    <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
    <div v-else-if="task" class="stack">
      <div class="grid grid-3 metadata">
        <div class="info">
          <div class="label">奖励</div>
          <div class="value">+{{ task.pointReward }} 积分</div>
        </div>
        <div class="info">
          <div class="label">截止时间</div>
          <div class="value">{{ formatDate(task.deadline) || '无' }}</div>
        </div>
        <div class="info">
          <div class="label">状态</div>
          <div class="value">{{ formatStatus(task.status) }}</div>
        </div>
      </div>
      <div class="stack">
        <h3>描述</h3>
        <p class="muted" v-if="task.description">
          {{ task.description }}
        </p>
        <p v-else class="muted">暂无描述</p>
      </div>
    </div>
    <div v-else class="muted">未找到任务</div>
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
