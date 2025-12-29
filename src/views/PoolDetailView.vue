<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchPoolDetail, type Pool } from '../api'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const cartStore = useCartStore()
const pool = ref<Pool | null>(null)
const loading = ref(false)
const error = ref<string | null>(null)

const poolNo = computed(() => String(route.params.poolNo || ''))

async function loadPool() {
  if (!poolNo.value) return
  loading.value = true
  error.value = null
  try {
    pool.value = await fetchPoolDetail(poolNo.value)
  } catch (err) {
    error.value = (err as { message?: string })?.message || 'Failed to load pool.'
    pool.value = null
  } finally {
    loading.value = false
  }
}

const items = computed(() =>
  (pool.value?.items ?? []).slice().sort((a, b) => a.sortNo - b.sortNo),
)

async function addToCart(rewardId: number) {
  error.value = null
  try {
    await cartStore.add({ rewardId, quantity: 1 })
    window.alert('已加入购物车')
  } catch (err) {
    error.value = (err as { message?: string })?.message || 'Failed to add to cart.'
  }
}

onMounted(loadPool)
watch(poolNo, loadPool)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>{{ pool?.title || `Pool ${poolNo}` }}</h2>
      <span class="hint">Pool number: {{ poolNo }}</span>
    </div>
    <div v-if="loading" class="card">Loading pool...</div>
    <div v-else>
      <div v-if="error" class="card error">{{ error }}</div>
      <div v-if="pool" class="card stack">
        <div class="pool-meta">
          <span>Status: {{ pool.status }}</span>
          <span>Type: {{ pool.type }}</span>
          <span>Cost: {{ pool.pointCost }} pts</span>
          <span>Start: {{ pool.startAt || '-' }}</span>
          <span>End: {{ pool.endAt || '-' }}</span>
        </div>
        <p class="muted">{{ pool.description || 'No description.' }}</p>
        <div class="grid grid-3">
          <div v-for="item in items" :key="item.rewardId" class="card reward">
            <div class="muted">#{{ item.rewardNo }}</div>
            <div class="reward__title">{{ item.rewardName }}</div>
            <div class="muted">
              Points: {{ item.pointCost }} | Status: {{ item.rewardStatus }}
            </div>
            <div class="reward__actions">
              <router-link class="btn btn-ghost" :to="`/reward/${item.rewardNo}`">
                Detail
              </router-link>
              <button class="btn btn-primary" type="button" @click="addToCart(item.rewardId)">
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="card">Pool not found.</div>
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
</style>
