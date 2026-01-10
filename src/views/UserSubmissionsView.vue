<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fetchMySubmissions, type ApiError, type TaskStatus, type TaskSubmissionSummary } from '../api'

const router = useRouter()

const submissions = ref<TaskSubmissionSummary[]>([])
const total = ref(0)
const page = ref(1)
const size = ref(10)
const loading = ref(false)
const errorMessage = ref('')

const pageSizeOptions = [5, 10, 20]
const totalPages = computed(() => (size.value > 0 ? Math.max(1, Math.ceil(total.value / size.value)) : 1))

const statusLabelMap: Record<string, string> = {
  PENDING: '待审核',
  APPROVED: '已通过',
  REJECTED: '已拒绝',
}

function formatStatus(status: TaskStatus) {
  if (!status) return '未知'
  const raw = typeof status === 'string' ? status : (status.label || status.name || status.code || '').toString()
  const key = raw.toUpperCase()
  return statusLabelMap[key] || raw || '未知'
}

function statusClass(status: TaskStatus) {
  const raw = typeof status === 'string' ? status : (status.label || status.name || status.code || '').toString()
  const safe = raw.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `status-${safe || 'unknown'}`
}

function getSubmissionNo(submission: TaskSubmissionSummary) {
  return submission.submissionNo
}

function getTaskTitle(submission: TaskSubmissionSummary) {
  return submission.taskTitle || submission.taskNo || '-'
}

function getCreated(submission: TaskSubmissionSummary) {
  return submission.createAt || '无'
}

function viewDetail(submission: TaskSubmissionSummary) {
  const submissionNo = getSubmissionNo(submission)
  if (!submissionNo) return
  router.push({ name: 'submission-detail', params: { submissionNo } })
}

async function loadData() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await fetchMySubmissions({ page: page.value, size: size.value })
    submissions.value = res.records || []
    total.value = res.total ?? submissions.value.length
  } catch (error) {
    errorMessage.value = (error as ApiError)?.message || '无法加载我的提交'
  } finally {
    loading.value = false
  }
}

function changePage(next: number) {
  const target = Math.min(Math.max(1, next), totalPages.value)
  if (target === page.value) return
  page.value = target
  loadData()
}

function changeSize(next: number) {
  if (size.value === next) return
  size.value = next
  page.value = 1
  loadData()
}

onMounted(loadData)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>我的提交</h2>
      <span class="hint">个人中心 - 分页提交记录</span>
    </div>

    <div class="card toolbar">
      <div class="muted">第 {{ page }} / {{ totalPages }} 页</div>
      <label class="inline">
        <span>每页数量</span>
        <select :value="size" @change="changeSize(Number(($event.target as HTMLSelectElement).value))">
          <option v-for="opt in pageSizeOptions" :key="opt" :value="opt">{{ opt }}</option>
        </select>
      </label>
    </div>

    <div class="card">
      <div v-if="loading" class="muted">提交加载中...</div>
      <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-else-if="!submissions.length" class="muted">暂无提交</div>
      <div v-else class="list">
        <article v-for="item in submissions" :key="getSubmissionNo(item)" class="submission card">
          <header class="submission__header">
            <div>
              <div class="muted">#{{ getSubmissionNo(item) }}</div>
              <div class="title">{{ getTaskTitle(item) }}</div>
            </div>
            <div :class="['pill', statusClass(item.status)]">{{ formatStatus(item.status) }}</div>
          </header>
          <p class="muted ellipsis">任务编号：{{ item.taskNo }} · 奖励 +{{ item.pointReward }} 积分</p>
          <footer class="submission__footer">
            <span class="muted">提交时间：{{ getCreated(item) }}</span>
            <button class="btn btn-ghost" type="button" @click="viewDetail(item)">查看详情</button>
          </footer>
        </article>
      </div>
    </div>

    <div class="pagination card" v-if="submissions.length">
      <button class="btn btn-ghost" type="button" :disabled="page === 1" @click="changePage(page - 1)">
        上一页
      </button>
      <span class="muted">第 {{ page }} / {{ totalPages }} 页</span>
      <button
        class="btn btn-ghost"
        type="button"
        :disabled="page === totalPages"
        @click="changePage(page + 1)"
      >
        下一页
      </button>
      <span class="muted">共 {{ total }} 条</span>
    </div>
  </section>
</template>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.list {
  display: grid;
  gap: 12px;
}

.submission {
  border: 1px solid var(--color-border);
}

.submission__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.title {
  font-weight: 800;
}

.submission__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
}

.pill {
  padding: 6px 10px;
  border-radius: 12px;
  font-weight: 700;
  text-transform: capitalize;
}

.status-pending {
  background: #fef9c3;
  color: #854d0e;
}

.status-approved {
  background: #ecfdf3;
  color: #15803d;
}

.status-rejected {
  background: #fef2f2;
  color: #b91c1c;
}

.status-unknown {
  background: #f3f4f6;
  color: #4b5563;
}

.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.error {
  color: #b91c1c;
  font-weight: 700;
}

.pagination {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
