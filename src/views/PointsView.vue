<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchMySubmissions, type ApiError, type TaskStatus, type TaskSubmissionSummary } from '../api'

const submissions = ref<TaskSubmissionSummary[]>([])
const loading = ref(false)
const errorMessage = ref('')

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

function submissionKey(item: TaskSubmissionSummary) {
  return item.submissionNo
}

function formatSubmissionNo(item: TaskSubmissionSummary) {
  return item.submissionNo || '-'
}

function formatTask(item: TaskSubmissionSummary) {
  return item.taskTitle || item.taskNo || '-'
}

function formatCreated(item: TaskSubmissionSummary) {
  return item.createAt || '无'
}

async function loadSubmissions() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await fetchMySubmissions({ page: 1, size: 10 })
    submissions.value = res.records || []
  } catch (error) {
    errorMessage.value = (error as ApiError)?.message || '无法加载提交记录'
  } finally {
    loading.value = false
  }
}

onMounted(loadSubmissions)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>积分中心</h2>
      <span class="hint">查看余额与流水来源及收支。</span>
    </div>
    <div class="grid grid-3">
      <div class="card stat">
        <div class="label">余额</div>
        <div class="value">2,400 积分</div>
        <p class="muted">积分账户 >= 0</p>
      </div>
      <div class="card stat">
        <div class="label">最近变动</div>
        <div class="value">+120 积分</div>
        <p class="muted">来自提交 #1020</p>
      </div>
      <div class="card stat">
        <div class="label">待审核</div>
        <div class="value">2</div>
        <p class="muted">提交待审核</p>
      </div>
    </div>
    <div class="card">
      <div class="section-title">
        <h3>积分流水</h3>
        <span class="hint">按时间排序，显示变动值与来源。</span>
      </div>
      <div class="ledger">
        <div class="row" v-for="i in 4" :key="i">
          <div class="delta positive">+180</div>
          <div>
            <div class="muted">2025-01-02 18:00</div>
            <div>任务提交已通过</div>
          </div>
          <div class="muted">余额 2,400</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="section-title">
        <h3>我的提交</h3>
        <span class="hint">接口：/api/me/submissions</span>
      </div>
      <div v-if="loading" class="muted">提交加载中...</div>
      <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-else-if="!submissions.length" class="muted">暂无提交</div>
      <div v-else class="ledger submissions">
        <div class="row" v-for="item in submissions" :key="submissionKey(item)">
          <div :class="['delta', statusClass(item.status)]">{{ formatStatus(item.status) }}</div>
          <div>
            <div class="muted">{{ formatCreated(item) }}</div>
            <div>提交 {{ formatSubmissionNo(item) }} · {{ formatTask(item) }}</div>
            <div class="muted ellipsis">+{{ item.pointReward }} 积分</div>
          </div>
          <div class="muted">{{ item.taskNo }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stat .label {
  color: var(--color-text-muted);
  font-weight: 700;
}

.stat .value {
  font-size: 22px;
  font-weight: 800;
}

.ledger {
  display: grid;
  gap: 10px;
}

.row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.delta {
  font-weight: 800;
  padding: 6px 10px;
  border-radius: 10px;
  min-width: 70px;
  text-align: center;
}

.positive {
  background: #ecfdf3;
  color: #15803d;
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

.submissions .row {
  grid-template-columns: auto 1fr auto;
}

.error {
  color: #b91c1c;
  font-weight: 700;
}

.ellipsis {
  max-width: 360px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
