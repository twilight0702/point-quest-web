<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { fetchTaskDetail, submitTaskProof, type ApiError, type Task, type TaskStatus } from '../api'

const route = useRoute()

const form = ref({
  taskNo: (route.query.taskNo as string) || '',
  evidenceText: '',
  evidenceUrl: '',
})
const submitting = ref(false)
const submitMessage = ref('')
const submitError = ref('')

const taskPreview = ref<Task | null>(null)
const loadingPreview = ref(false)

function formatStatus(status: TaskStatus) {
  if (!status) return 'Unknown'
  if (typeof status === 'string') return status
  return (status.label || status.name || status.code || 'Unknown').toString()
}

function formatDate(value?: string) {
  if (!value) return ''
  return value.replace('T', ' ').split('.')[0]
}

async function loadTaskPreview() {
  if (!form.value.taskNo) return
  loadingPreview.value = true
  submitError.value = ''
  try {
    taskPreview.value = await fetchTaskDetail(String(form.value.taskNo))
  } catch (error) {
    submitError.value = (error as ApiError)?.message || 'Unable to load task info'
  } finally {
    loadingPreview.value = false
  }
}

async function submit() {
  if (!form.value.taskNo) {
    submitError.value = 'Please enter a task number'
    return
  }
  submitting.value = true
  submitMessage.value = ''
  submitError.value = ''
  try {
    await submitTaskProof(String(form.value.taskNo), {
      evidenceUrl: form.value.evidenceUrl,
      evidenceText: form.value.evidenceText,
    })
    submitMessage.value = 'Submitted, awaiting review'
  } catch (error) {
    submitError.value = (error as ApiError)?.message || 'Submit failed'
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  if (form.value.taskNo) {
    loadTaskPreview()
  }
})
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <h2>Submit proof</h2>
      <span class="hint">POST /api/tasks/{taskNo}/submissions</span>
    </div>
    <form class="stack" @submit.prevent="submit">
      <label class="field">
        <span>Task No</span>
        <div class="inline">
          <input v-model="form.taskNo" required placeholder="e.g. T-1001" />
          <button class="btn btn-ghost" type="button" :disabled="loadingPreview" @click="loadTaskPreview">
            {{ loadingPreview ? 'Loading...' : 'Load task' }}
          </button>
        </div>
      </label>
      <label class="field">
        <span>Evidence description</span>
        <textarea
          v-model="form.evidenceText"
          rows="4"
          required
          placeholder="Describe what you delivered, links or notes"
        ></textarea>
      </label>
      <label class="field">
        <span>Evidence URL</span>
        <input v-model="form.evidenceUrl" type="url" maxlength="512" placeholder="https://..." />
      </label>
      <div class="messages">
        <p v-if="submitMessage" class="success">{{ submitMessage }}</p>
        <p v-if="submitError" class="error">{{ submitError }}</p>
      </div>
      <button class="btn btn-primary" type="submit" :disabled="submitting">
        {{ submitting ? 'Submitting...' : 'Submit' }}
      </button>
    </form>

    <div v-if="taskPreview" class="preview card">
      <div class="preview__title">
        <div>
          <p class="pill small">#{{ taskPreview.taskNo }}</p>
          <div class="title">{{ taskPreview.title }}</div>
        </div>
        <span class="badge">+{{ taskPreview.pointReward }} pts</span>
      </div>
      <p class="muted">{{ taskPreview.description }}</p>
      <div class="muted">
        Deadline: {{ formatDate(taskPreview.deadline) || 'N/A' }} | Status: {{ formatStatus(taskPreview.status) }}
      </div>
    </div>
  </section>
</template>

<style scoped>
.field {
  display: grid;
  gap: 6px;
  font-weight: 600;
}

.inline {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
}

input,
textarea {
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  font: inherit;
}

.messages {
  min-height: 20px;
}

.error {
  color: #b91c1c;
  font-weight: 700;
}

.success {
  color: #15803d;
  font-weight: 700;
}

.preview {
  margin-top: 10px;
}

.preview__title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.title {
  font-size: 18px;
  font-weight: 800;
}

.pill.small {
  padding: 4px 8px;
}
</style>
