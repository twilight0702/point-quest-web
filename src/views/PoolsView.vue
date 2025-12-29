<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchPools, type Pool } from '../api'

const pools = ref<Pool[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

async function loadPools() {
  loading.value = true
  error.value = null
  try {
    const res = await fetchPools({ page: 1, size: 6 })
    pools.value = res.records ?? []
  } catch (err) {
    error.value = (err as { message?: string })?.message || 'Failed to load pools.'
  } finally {
    loading.value = false
  }
}

onMounted(loadPools)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Reward Pools</h2>
      <span class="hint">Fetched from /api/pools (paginated, includes items for each pool).</span>
    </div>
    <div v-if="loading" class="card">Loading pools...</div>
    <div v-else-if="error" class="card error">{{ error }}</div>
    <div v-else-if="!pools.length" class="card">No pools available.</div>
    <div v-else class="grid grid-3">
      <router-link
        v-for="pool in pools"
        :key="pool.poolNo"
        :to="`/pool/${pool.poolNo}`"
        class="card pool"
      >
        <div class="muted">Pool #{{ pool.poolNo }}</div>
        <div class="pool__title">{{ pool.title || 'Untitled pool' }}</div>
        <p class="muted">{{ pool.description || 'No description provided.' }}</p>
        <div class="pool__meta">
          <span>{{ pool.pointCost }} pts</span>
          <span>Status: {{ pool.status }}</span>
        </div>
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.pool {
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.pool:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
}

.pool__title {
  font-weight: 800;
  font-size: 18px;
}

.pool__meta {
  display: flex;
  gap: 10px;
  color: var(--color-text-muted);
  font-weight: 700;
}

.error {
  color: #b42318;
  border-color: #f5c2c0;
}
</style>
