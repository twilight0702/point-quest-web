<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { fetchMySubmissionDetail, type ApiError, type TaskStatus, type TaskSubmission } from '../api'

const route = useRoute()

const submissionNo = route.params.submissionNo as string
const submission = ref<TaskSubmission | null>(null)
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

function formatTaskId(submission: TaskSubmission | null) {
  if (!submission) return '-'
  return submission.taskId ?? submission.task_id ?? '-'
}

function formatEvidenceText(submission: TaskSubmission | null) {
  if (!submission) return 'N/A'
  return submission.evidenceText || submission.evidence_text || 'N/A'
}

function formatEvidenceUrl(submission: TaskSubmission | null) {
  if (!submission) return ''
  return submission.evidenceUrl || submission.evidence_url || ''
}

function formatCreated(submission: TaskSubmission | null) {
  if (!submission) return 'N/A'
  return submission.createdAt || submission.created_at || 'N/A'
}

function formatUpdated(submission: TaskSubmission | null) {
  if (!submission) return 'N/A'
  return submission.updatedAt || submission.updated_at || 'N/A'
}

async function loadData() {
  if (!submissionNo) return
  loading.value = true
  errorMessage.value = ''
  try {
    submission.value = await fetchMySubmissionDetail(submissionNo)
  } catch (error) {
    errorMessage.value = (error as ApiError)?.message || 'Unable to load submission'
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <div>
        <p class="pill">Submission {{ submissionNo }}</p>
        <h2>Submission detail</h2>
      </div>
      <RouterLink class="btn btn-ghost" to="/profile">Back to profile</RouterLink>
    </div>

    <div class="card">
      <div v-if="loading" class="muted">Loading...</div>
      <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-else-if="submission" class="stack">
        <div class="row">
          <span class="label">Status</span>
          <span :class="['pill', statusClass(submission.status)]">{{ formatStatus(submission.status) }}</span>
        </div>
        <div class="row">
          <span class="label">Task</span>
          <span>Task {{ formatTaskId(submission) }}</span>
        </div>
        <div class="row">
          <span class="label">Evidence text</span>
          <span class="muted">{{ formatEvidenceText(submission) }}</span>
        </div>
        <div class="row">
          <span class="label">Evidence URL</span>
          <a v-if="formatEvidenceUrl(submission)" :href="formatEvidenceUrl(submission)" target="_blank" rel="noreferrer">
            {{ formatEvidenceUrl(submission) }}
          </a>
          <span v-else class="muted">N/A</span>
        </div>
        <div class="row">
          <span class="label">Created</span>
          <span class="muted">{{ formatCreated(submission) }}</span>
        </div>
        <div class="row">
          <span class="label">Updated</span>
          <span class="muted">{{ formatUpdated(submission) }}</span>
        </div>
        <div class="row">
          <span class="label">ID</span>
          <span class="muted">{{ submission.id }}</span>
        </div>
      </div>
      <div v-else class="muted">Submission not found</div>
    </div>
  </section>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border);
}

.row:last-child {
  border-bottom: none;
}

.label {
  font-weight: 700;
  color: var(--color-text-muted);
}

.pill {
  padding: 6px 10px;
  border-radius: 12px;
  font-weight: 700;
  text-transform: capitalize;
  width: fit-content;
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

.error {
  color: #b91c1c;
  font-weight: 700;
}
</style>
