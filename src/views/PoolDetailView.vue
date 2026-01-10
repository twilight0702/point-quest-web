<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { drawFromPool, fetchPoolDetail, type Pool, type PoolDrawResult } from '../api'

const route = useRoute()
const pool = ref<Pool | null>(null)
const loading = ref(false)
const error = ref<string | null>(null)
const drawError = ref<string | null>(null)
const drawing = ref(false)
const drawResult = ref<PoolDrawResult | null>(null)

const poolNo = computed(() => String(route.params.poolNo || ''))

async function loadPool() {
  if (!poolNo.value) return
  loading.value = true
  error.value = null
  try {
    pool.value = await fetchPoolDetail(poolNo.value)
  } catch (err) {
    error.value = (err as { message?: string })?.message || '加载奖池失败'
    pool.value = null
  } finally {
    loading.value = false
  }
}

const items = computed(() =>
  (pool.value?.items ?? []).slice().sort((a, b) => a.sortNo - b.sortNo),
)

async function draw() {
  drawError.value = null
  drawResult.value = null
  drawing.value = true
  try {
    drawResult.value = await drawFromPool(poolNo.value)
  } catch (err) {
    drawError.value = (err as { message?: string })?.message || '抽卡失败'
  } finally {
    drawing.value = false
  }
}

onMounted(loadPool)
watch(poolNo, loadPool)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>{{ pool?.title || `奖池 ${poolNo}` }}</h2>
      <span class="hint">奖池编号：{{ poolNo }}</span>
    </div>
    <div v-if="loading" class="card">奖池加载中...</div>
    <div v-else>
      <div v-if="error" class="card error">{{ error }}</div>
      <div v-if="pool" class="card stack">
        <div class="pool-meta">
            <span>状态：{{ pool.status }}</span>
            <span>类型：{{ pool.type }}</span>
            <span>消耗：{{ pool.pointCost }} 积分</span>
            <span>开始：{{ pool.startAt || '-' }}</span>
            <span>结束：{{ pool.endAt || '-' }}</span>
          </div>
        <p class="muted">{{ pool.description || '暂无描述' }}</p>

        <div class="draw-box card">
          <div class="draw-row">
            <div>
              <strong>抽卡</strong>
              <div class="muted">接口：/api/pools/{{ poolNo }}/draw</div>
            </div>
            <button class="btn btn-primary" type="button" :disabled="drawing" @click="draw">
              {{ drawing ? '抽卡中...' : '抽一次' }}
            </button>
          </div>
          <div v-if="drawError" class="error">{{ drawError }}</div>
          <div v-if="drawResult" class="draw-result">
            <div>奖池：{{ drawResult.poolNo }}</div>
            <div>奖励：{{ drawResult.rewardName }}（#{{ drawResult.rewardNo }}）</div>
            <div>消耗积分：{{ drawResult.pointCost }}</div>
            <div>剩余积分：{{ drawResult.remainingPoints }}</div>
          </div>
        </div>

        <div class="grid grid-3">
          <div v-for="item in items" :key="item.rewardId" class="card reward">
            <div class="muted">#{{ item.rewardNo }}</div>
            <div class="reward__title">{{ item.rewardName }}</div>
            <div class="muted">
              积分：{{ item.pointCost }} | 状态：{{ item.rewardStatus }}
            </div>
            <div class="reward__actions">
              <router-link class="btn btn-ghost" :to="`/reward/${item.rewardNo}`">
                详情
              </router-link>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="card">未找到奖池</div>
    </div>
  </section>
</template>

<style scoped>
.reward {
  display: grid;
  gap: 10px;
}

.reward__title {
  font-weight: 800;
  font-size: 18px;
}

.reward__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pool-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.error {
  color: #b42318;
  border-color: #f5c2c0;
}

.draw-box {
  display: grid;
  gap: 8px;
}

.draw-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.draw-result {
  display: grid;
  gap: 4px;
  font-weight: 700;
}
</style>
