<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  fetchMySubmissionDetail,
  fetchTaskDetail,
  type ApiError,
  type Task,
  type TaskStatus,
  type TaskSubmissionDetail,
} from '../api'

const route = useRoute()

const submissionNo = route.params.submissionNo as string
const submission = ref<TaskSubmissionDetail | null>(null)
const loading = ref(false)
const errorMessage = ref('')
const task = ref<Task | null>(null)
const loadingTask = ref(false)
const taskError = ref('')
const imageErrors = ref<Record<string, boolean>>({})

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

function filename(url: string) {
  const parts = url.split('/')
  return parts[parts.length - 1] || url
}

function shouldPreviewAsImage(url: string) {
  const lower = url.split('?')[0].toLowerCase()
  const nonImage = /\.(pdf|md|txt)$/i.test(lower)
  return !imageErrors.value[url] && !nonImage
}

function markImgError(url: string) {
  imageErrors.value = { ...imageErrors.value, [url]: true }
}

async function loadData() {
  if (!submissionNo) return
  loading.value = true
  errorMessage.value = ''
  try {
    submission.value = await fetchMySubmissionDetail(submissionNo)
    if (submission.value?.taskNo) {
      loadTask(submission.value.taskNo)
    }
  } catch (error) {
    errorMessage.value = (error as ApiError)?.message || '无法加载提交详情'
  } finally {
    loading.value = false
  }
}

async function loadTask(taskNo: string) {
  loadingTask.value = true
  taskError.value = ''
  try {
    task.value = await fetchTaskDetail(taskNo)
  } catch (error) {
    taskError.value = (error as ApiError)?.message || '无法加载任务详情'
  } finally {
    loadingTask.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <div>
        <p class="pill">提交 {{ submissionNo }}</p>
        <h2>提交详情</h2>
      </div>
      <RouterLink class="btn btn-ghost" to="/profile/submissions">返回提交列表</RouterLink>
    </div>

    <div class="grid detail-grid">
      <div class="card stack">
        <div class="section-title">
          <h3>提交信息</h3>
          <span v-if="submission?.taskNo" class="muted">任务 {{ submission.taskNo }}</span>
        </div>
        <div v-if="loading" class="muted">提交加载中...</div>
        <div v-else-if="errorMessage" class="error">{{ errorMessage }}</div>
        <div v-else-if="submission" class="stack">
          <div class="row">
            <span class="label">状态</span>
            <span :class="['pill', statusClass(submission.status)]">{{ formatStatus(submission.status) }}</span>
          </div>
          <div class="row">
            <span class="label">提交编号</span>
            <span class="muted">{{ submission.submissionNo }}</span>
          </div>
          <div class="row" v-if="submission.evidenceText">
            <span class="label">文字说明</span>
            <span class="muted">{{ submission.evidenceText }}</span>
          </div>
          <div class="row">
            <span class="label">任务</span>
            <RouterLink class="link" :to="`/task/${submission.taskNo}`">查看任务 {{ submission.taskNo }}</RouterLink>
          </div>
          <div class="row attachments">
            <span class="label">证明材料</span>
            <div class="stack">
              <p v-if="!submission.evidencePreviewUrls?.length" class="muted">暂无文件</p>
              <div v-else class="attachments__list">
                <a
                  v-for="url in submission.evidencePreviewUrls"
                  :key="url"
                  class="attachment"
                  :href="url"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div v-if="shouldPreviewAsImage(url)" class="attachment__thumb">
                    <img :src="url" :alt="filename(url)" @error="markImgError(url)" />
                  </div>
                  <div v-else class="attachment__file">
                    {{ filename(url) }}
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="muted">未找到提交</div>
      </div>

      <div class="card stack">
        <div class="section-title">
          <h3>任务详情</h3>
          <span class="hint">来自 /api/tasks/{taskNo}</span>
        </div>
        <div v-if="loadingTask" class="muted">任务加载中...</div>
        <div v-else-if="taskError" class="error">{{ taskError }}</div>
        <div v-else-if="task" class="stack">
          <div class="row">
            <span class="label">标题</span>
            <span class="value">{{ task.title }}</span>
          </div>
          <div class="row">
            <span class="label">奖励</span>
            <span class="value">+{{ task.pointReward }} 积分</span>
          </div>
          <div class="row">
            <span class="label">截止时间</span>
            <span class="muted">{{ task.deadline }}</span>
          </div>
          <div class="row">
            <span class="label">状态</span>
            <span>{{ formatStatus(task.status) }}</span>
          </div>
          <div class="row description">
            <span class="label">描述</span>
            <p class="muted">{{ task.description || '暂无描述' }}</p>
          </div>
        </div>
        <div v-else class="muted">未找到任务</div>
      </div>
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
  align-items: start;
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

.detail-grid {
  gap: 16px;
}

.attachments__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 10px;
}

.attachment {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: block;
  background: #f8fafc;
}

.attachment__thumb {
  height: 120px;
  overflow: hidden;
}

.attachment__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.attachment__file {
  padding: 12px;
  font-weight: 700;
  text-align: center;
}

.attachments .label {
  margin-top: 4px;
}

.description p {
  margin: 0;
}
</style>
