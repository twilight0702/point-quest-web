<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fetchMySubmissions, type ApiError, type TaskStatus, type TaskSubmission } from '../api'

const router = useRouter()

const submissions = ref<TaskSubmission[]>([])
const total = ref(0)
const page = ref(1)
const size = ref(10)
const loading = ref(false)
const errorMessage = ref('')

const pageSizeOptions = [5, 10, 20]
const totalPages = computed(() => (size.value > 0 ? Math.max(1, Math.ceil(total.value / size.value)) : 1))

function formatStatus(status: TaskStatus) {
  if (!status) return 'Unknown'
  if (typeof status === 'string') return status
  return (status.label || status.name || status.code || 'Unknown').toString()
}

function statusClass(status: TaskStatus) {
  const safe = formatStatus(status).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `status-${safe || 'unknown'}`
}

function getSubmissionNo(submission: TaskSubmission) {
  return submission.submission_no || submission.submissionNo
}

function getTaskId(submission: TaskSubmission) {
  return submission.taskId ?? submission.task_id ?? '-'
}

function getCreated(submission: TaskSubmission) {
  return submission.createdAt || submission.created_at || 'N/A'
}

function viewDetail(submission: TaskSubmission) {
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
    errorMessage.value = (error as ApiError)?.message || 'Unable to load my submissions'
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
      <h2>My Submissions</h2>
      <span class="hint">Personal center - paginated submissions</span>
    </div>

    <div class="card toolbar">
      <div class="muted">Showing page {{ page }} of {{ totalPages }}</div>
      <label class="inline">
        <span>Page size</span>
        <select :value="size" @change="changeSize(Number(($event.target as HTMLSelectElement).value))">
          <option v-for="opt in pageSizeOptions" :key="opt" :value="opt">{{ opt }}</option>
        </select>
      </label>
    </div>

    <div class="card">
      <div v-if="loading" class="muted">Loading submissions...</div>
      <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
      <div v-else-if="!submissions.length" class="muted">No submissions yet</div>
      <div v-else class="list">
        <article v-for="item in submissions" :key="getSubmissionNo(item) || item.id" class="submission card">
          <header class="submission__header">
            <div>
              <div class="muted">#{{ getSubmissionNo(item) || item.id }}</div>
              <div class="title">Task {{ getTaskId(item) }}</div>
            </div>
            <div :class="['pill', statusClass(item.status)]">{{ formatStatus(item.status) }}</div>
          </header>
          <p class="muted ellipsis">
            Evidence: {{ item.evidenceText || item.evidence_text || item.evidenceUrl || item.evidence_url || 'N/A' }}
          </p>
          <footer class="submission__footer">
            <span class="muted">Created: {{ getCreated(item) }}</span>
            <button class="btn btn-ghost" type="button" @click="viewDetail(item)">View detail</button>
          </footer>
        </article>
      </div>
    </div>

    <div class="pagination card" v-if="submissions.length">
      <button class="btn btn-ghost" type="button" :disabled="page === 1" @click="changePage(page - 1)">
        Prev
      </button>
      <span class="muted">Page {{ page }} / {{ totalPages }}</span>
      <button
        class="btn btn-ghost"
        type="button"
        :disabled="page === totalPages"
        @click="changePage(page + 1)"
      >
        Next
      </button>
      <span class="muted">Total: {{ total }}</span>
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
