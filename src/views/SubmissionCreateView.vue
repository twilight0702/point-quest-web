<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  fetchTaskDetail,
  submitTaskProof,
  uploadSubmissionFiles,
  type ApiError,
  type Task,
  type TaskStatus,
} from '../api'

const route = useRoute()

const form = ref({
  taskNo: (route.query.taskNo as string) || '',
  evidenceText: '',
})
const submitting = ref(false)
const submitMessage = ref('')
const submitError = ref('')
const submissionNo = ref('')

const taskPreview = ref<Task | null>(null)
const loadingPreview = ref(false)

const selectedFiles = ref<File[]>([])
const filePreviews = ref<{ name: string; type: string; url?: string; isImage: boolean }[]>([])
const uploadMessage = ref('')
const uploadError = ref('')

const allowedMimes = ['image/jpeg', 'image/png', 'application/pdf', 'text/markdown', 'text/plain']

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
  if (!form.value.evidenceText?.trim()) {
    submitError.value = 'Please describe your delivery'
    return
  }
  submitting.value = true
  submitMessage.value = ''
  submitError.value = ''
  uploadMessage.value = ''
  uploadError.value = ''
  try {
    const res = await submitTaskProof(String(form.value.taskNo), {
      evidenceText: form.value.evidenceText,
    })
    submissionNo.value = res.submissionNo
    if (selectedFiles.value.length) {
      await uploadSubmissionFiles(res.submissionNo, selectedFiles.value)
      uploadMessage.value = 'Files uploaded successfully'
    }
    submitMessage.value = `Submitted (#${res.submissionNo}), awaiting review`
    selectedFiles.value = []
    cleanupPreviews()
  } catch (error) {
    submitError.value = (error as ApiError)?.message || 'Submit failed'
  } finally {
    submitting.value = false
  }
}

function cleanupPreviews() {
  filePreviews.value.forEach((item) => {
    if (item.url) URL.revokeObjectURL(item.url)
  })
  filePreviews.value = []
}

function fileAllowed(file: File) {
  const extOk = /\.(png|jpe?g|pdf|md)$/i.test(file.name)
  const mimeOk = allowedMimes.includes(file.type) || file.type.startsWith('image/')
  return extOk || mimeOk
}

function handleFiles(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files || [])
  cleanupPreviews()
  uploadError.value = ''
  selectedFiles.value = []
  const filtered = files.filter((file) => {
    if (!fileAllowed(file)) {
      uploadError.value = 'Only jpg, png, pdf, md files are allowed'
      return false
    }
    return true
  })
  selectedFiles.value = filtered
  filePreviews.value = filtered.map((file) => {
    const isImage = file.type.startsWith('image/')
    return {
      name: file.name,
      type: file.type || 'file',
      isImage,
      url: isImage ? URL.createObjectURL(file) : undefined,
    }
  })
}

function removeFile(index: number) {
  const removed = filePreviews.value[index]
  if (removed?.url) URL.revokeObjectURL(removed.url)
  filePreviews.value.splice(index, 1)
  selectedFiles.value.splice(index, 1)
}

onMounted(() => {
  if (form.value.taskNo) {
    loadTaskPreview()
  }
})

onBeforeUnmount(() => {
  cleanupPreviews()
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
      <div class="stack">
        <div class="field">
          <span>Evidence files (jpg, png, pdf, md)</span>
          <label class="upload-box">
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf,.md,image/jpeg,image/png,application/pdf,text/markdown"
              multiple
              @change="handleFiles"
            />
            <div>Choose files</div>
            <p class="muted">Images preview here; others show filename</p>
          </label>
        </div>
        <div class="previews" v-if="filePreviews.length">
          <div v-for="(item, idx) in filePreviews" :key="item.name + idx" class="preview-item">
            <div class="thumb" v-if="item.isImage && item.url">
              <img :src="item.url" :alt="item.name" />
            </div>
            <div class="thumb file" v-else>
              <span>{{ item.name }}</span>
            </div>
            <button class="btn btn-ghost small" type="button" @click="removeFile(idx)">Remove</button>
          </div>
        </div>
        <div class="messages">
          <p v-if="uploadMessage" class="success">{{ uploadMessage }}</p>
          <p v-if="uploadError" class="error">{{ uploadError }}</p>
        </div>
      </div>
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
  resize: none;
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

.upload-box {
  border: 1px dashed var(--color-border);
  padding: 16px;
  border-radius: var(--radius-md);
  display: grid;
  gap: 6px;
  align-items: center;
  justify-items: start;
}

.upload-box input[type='file'] {
  cursor: pointer;
}

.previews {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 10px;
}

.preview-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 10px;
  display: grid;
  gap: 8px;
}

.thumb {
  width: 100%;
  height: 120px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumb.file {
  font-weight: 700;
  text-align: center;
  padding: 8px;
}

.btn.small {
  padding: 6px 10px;
  justify-self: start;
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
