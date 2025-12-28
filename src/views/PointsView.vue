<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchMySubmissions, type ApiError, type TaskStatus, type TaskSubmission } from '../api'

const submissions = ref<TaskSubmission[]>([])
const loading = ref(false)
const errorMessage = ref('')

function formatStatus(status: TaskStatus) {
  if (!status) return 'Unknown'
  if (typeof status === 'string') return status
  return (status.label || status.name || status.code || 'Unknown').toString()
}

function statusClass(status: TaskStatus) {
  const safe = formatStatus(status).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `status-${safe || 'unknown'}`
}

function submissionKey(item: TaskSubmission) {
  return item.submission_no || item.submissionNo || item.id
}

function formatSubmissionNo(item: TaskSubmission) {
  return item.submission_no || item.submissionNo || item.id || '-'
}

function formatTaskId(item: TaskSubmission) {
  return item.taskId ?? item.task_id ?? '-'
}

function formatCreated(item: TaskSubmission) {
  return item.createdAt || item.created_at || item.updatedAt || item.updated_at || 'Just now'
}

function formatEvidence(item: TaskSubmission) {
  return item.evidenceText || item.evidence_text || item.evidenceUrl || item.evidence_url || 'N/A'
}

async function loadSubmissions() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await fetchMySubmissions({ page: 1, size: 10 })
    submissions.value = res.records || []
  } catch (error) {
    errorMessage.value = (error as ApiError)?.message || 'Unable to load submissions'
  } finally {
    loading.value = false
  }
}

onMounted(loadSubmissions)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Points Center</h2>
      <span class="hint">Balance and ledger with source/inflow/outflow.</span>
    </div>
    <div class="grid grid-3">
      <div class="card stat">
        <div class="label">Balance</div>
        <div class="value">2,400 pts</div>
        <p class="muted">PointAccount >= 0</p>
      </div>
      <div class="card stat">
        <div class="label">Last change</div>
        <div class="value">+120 pts</div>
        <p class="muted">From submission #1020</p>
      </div>
      <div class="card stat">
        <div class="label">Pending reviews</div>
        <div class="value">2</div>
        <p class="muted">Submissions awaiting approval</p>
      </div>
    </div>
    <div class="card">
      <div class="section-title">
        <h3>Ledger</h3>
        <span class="hint">Time ordered, delta +/- with source labels.</span>
      </div>
      <div class="ledger">
        <div class="row" v-for="i in 4" :key="i">
          <div class="delta positive">+180</div>
          <div>
            <div class="muted">2025-01-02 18:00</div>
            <div>Task submission approved</div>
          </div>
          <div class="muted">Balance 2,400</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="section-title">
        <h3>My submissions</h3>
        <span class="hint">GET /api/me/submissions</span>
      </div>
      <div v-if="loading" class="muted">Loading submissions...</div>
      <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-else-if="!submissions.length" class="muted">No submissions yet</div>
      <div v-else class="ledger submissions">
        <div class="row" v-for="item in submissions" :key="submissionKey(item)">
          <div :class="['delta', statusClass(item.status)]">{{ formatStatus(item.status) }}</div>
          <div>
            <div class="muted">{{ formatCreated(item) }}</div>
            <div>Submission {{ formatSubmissionNo(item) }} - Task {{ formatTaskId(item) }}</div>
            <div class="muted ellipsis">Evidence: {{ formatEvidence(item) }}</div>
          </div>
          <div class="muted">ID {{ item.id }}</div>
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
