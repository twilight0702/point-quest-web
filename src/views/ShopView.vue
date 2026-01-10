<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchRewards, searchRewards, type Reward } from '../api'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const filters = ref({
  keyword: '',
  categoryId: '',
  onlyInStock: true,
})
const rewards = ref<Reward[]>([])
const loading = ref(false)
const total = ref(0)
const page = ref(1)
const size = ref(9)
const error = ref<string | null>(null)

function buildParams() {
  return {
    page: page.value,
    size: size.value,
    keyword: filters.value.keyword || undefined,
    categoryId: filters.value.categoryId ? Number(filters.value.categoryId) : undefined,
    onlyInStock: filters.value.onlyInStock,
  }
}

function firstImage(reward: Reward) {
  return reward.imageUrls?.[0] || reward.imageUrl
}

async function loadRewards() {
  loading.value = true
  error.value = null
  try {
    const res = await searchRewards(buildParams())
    rewards.value = res.records ?? []
    total.value = res.total ?? 0
  } catch (err) {
    // fallback to /rewards if search endpoint is not available
    try {
      const res = await fetchRewards(buildParams())
      rewards.value = res.records ?? []
      total.value = res.total ?? 0
    } catch (fallbackErr) {
      rewards.value = []
      total.value = 0
      error.value =
        (fallbackErr as { message?: string })?.message ||
        (err as { message?: string })?.message ||
        'Failed to load rewards.'
    }
  } finally {
    loading.value = false
  }
}

function triggerSearch() {
  page.value = 1
  loadRewards()
}

async function addToCart(reward: Reward) {
  error.value = null
  try {
    await cartStore.add({ rewardId: reward.id, quantity: 1 })
    window.alert('已加入购物车')
  } catch (err) {
    error.value = (err as { message?: string })?.message || 'Failed to add to cart.'
  }
}

onMounted(loadRewards)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Shop / Search</h2>
      <span class="hint">Backed by /api/rewards and /api/rewards/search (page, size, keyword, categoryId, onlyInStock).</span>
    </div>
    <div class="card search">
      <div class="search__controls">
        <input v-model="filters.keyword" placeholder="Search reward name or number" />
        <input
          v-model="filters.categoryId"
          type="number"
          min="0"
          step="1"
          placeholder="Category ID (optional)"
        />
        <label class="checkbox">
          <input v-model="filters.onlyInStock" type="checkbox" />
          Only in stock
        </label>
        <button class="btn btn-primary" type="button" @click="triggerSearch">Search</button>
      </div>
      <div v-if="loading">Loading rewards...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else-if="!rewards.length" class="muted">No rewards found.</div>
      <div v-else class="grid grid-3">
        <div v-for="reward in rewards" :key="reward.rewardNo" class="card item">
          <div class="item__thumb" :class="{ 'item__thumb--empty': !firstImage(reward) }">
            <img v-if="firstImage(reward)" :src="firstImage(reward)" :alt="reward.name" />
            <span v-else class="muted">No image</span>
          </div>
          <div class="muted">#{{ reward.rewardNo }}</div>
          <div class="item__title">{{ reward.name }}</div>
          <div class="muted">Points: {{ reward.pointCost }} | Stock: {{ reward.stock }}</div>
          <div class="item__actions">
            <router-link class="btn btn-ghost" :to="`/reward/${reward.rewardNo}`">Detail</router-link>
            <button
              class="btn btn-primary"
              type="button"
              :disabled="reward.stock <= 0"
              @click="addToCart(reward)"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
      <div class="muted">Total: {{ total }}</div>
    </div>
  </section>
</template>

<style scoped>
.search__controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}

input,
select {
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font: inherit;
}

.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: var(--color-text-muted);
}

.item {
  display: grid;
  gap: 8px;
}

.item__thumb {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: linear-gradient(135deg, #f4f6fb, #eef2ff);
  display: grid;
  place-items: center;
  border: 1px solid var(--color-border);
}

.item__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item__thumb--empty {
  color: var(--color-text-muted);
  font-weight: 700;
  font-size: 14px;
}

.item__title {
  font-weight: 800;
  font-size: 18px;
}

.item__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.error {
  color: #b42318;
  font-weight: 700;
}
</style>
