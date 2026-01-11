<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { fetchRewardCategories, fetchRewards, searchRewards, type Category, type Reward } from '../api'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const filters = ref({
  keyword: '',
  categoryIds: [] as number[],
  onlyInStock: true,
})
const categories = ref<Category[]>([])
const categoriesLoading = ref(false)
const rewards = ref<Reward[]>([])
const loading = ref(false)
const total = ref(0)
const page = ref(1)
const size = ref(9)
const error = ref<string | null>(null)
const categoryDropdownOpen = ref(false)
const categoryDropdownRef = ref<HTMLElement | null>(null)

const categoryLabel = computed(() => {
  if (categoriesLoading.value) return '加载中...'
  if (!filters.value.categoryIds.length) return '选择商品类型'
  const selectedNames = categories.value
    .filter((category) => filters.value.categoryIds.includes(category.id))
    .map((category) => category.name)
  return selectedNames.length ? selectedNames.join('、') : '选择商品类型'
})

function buildParams() {
  const selectedCategoryIds = filters.value.categoryIds
    .map((id) => Number(id))
    .filter((id) => Number.isFinite(id))
  return {
    page: page.value,
    size: size.value,
    keyword: filters.value.keyword || undefined,
    categoryIds: selectedCategoryIds.length ? selectedCategoryIds : undefined,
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
        '加载奖励失败'
    }
  } finally {
    loading.value = false
  }
}

async function loadCategories() {
  categoriesLoading.value = true
  try {
    const res = await fetchRewardCategories()
    categories.value = res.categories ?? []
  } catch (err) {
    categories.value = []
  } finally {
    categoriesLoading.value = false
  }
}

function triggerSearch() {
  page.value = 1
  loadRewards()
}

function toggleCategoryDropdown() {
  if (categoriesLoading.value) return
  categoryDropdownOpen.value = !categoryDropdownOpen.value
}

function clearCategories() {
  filters.value.categoryIds = []
}

function handleClickOutside(event: MouseEvent) {
  const target = event.target as Node | null
  if (!target || !categoryDropdownRef.value) return
  if (!categoryDropdownRef.value.contains(target)) {
    categoryDropdownOpen.value = false
  }
}

async function addToCart(reward: Reward) {
  error.value = null
  try {
    await cartStore.add({ rewardId: reward.id, quantity: 1 })
    window.alert('已加入购物车')
  } catch (err) {
    error.value = (err as { message?: string })?.message || '加入购物车失败'
  }
}

onMounted(() => {
  loadCategories()
  loadRewards()
  window.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>商城 / 搜索</h2>
    </div>
    <div class="card search">
      <div class="search__controls">
        <input v-model="filters.keyword" placeholder="搜索奖励名称" />
        <div ref="categoryDropdownRef" class="dropdown">
          <button
            class="dropdown__trigger"
            type="button"
            :disabled="categoriesLoading"
            @click="toggleCategoryDropdown"
          >
            <span class="dropdown__label">{{ categoryLabel }}</span>
            <span class="dropdown__icon" :class="{ 'dropdown__icon--open': categoryDropdownOpen }">
              ▾
            </span>
          </button>
          <div v-if="categoryDropdownOpen" class="dropdown__panel">
            <div class="dropdown__header">
              <span>商品类型</span>
              <button class="btn btn-ghost dropdown__clear" type="button" @click="clearCategories">
                清空
              </button>
            </div>
            <div v-if="!categories.length" class="dropdown__empty">暂无类型</div>
            <label v-for="category in categories" :key="category.id" class="dropdown__option">
              <input v-model="filters.categoryIds" type="checkbox" :value="category.id" />
              <span>{{ category.name }}</span>
            </label>
          </div>
        </div>
        <label class="checkbox">
          <input v-model="filters.onlyInStock" type="checkbox" />
          仅显示有库存
        </label>
        <button class="btn btn-primary" type="button" @click="triggerSearch">搜索</button>
      </div>
      <div v-if="loading">奖励加载中...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else-if="!rewards.length" class="muted">未找到奖励</div>
      <div v-else class="grid grid-3">
        <div v-for="reward in rewards" :key="reward.rewardNo" class="card item">
          <div class="item__thumb" :class="{ 'item__thumb--empty': !firstImage(reward) }">
            <img v-if="firstImage(reward)" :src="firstImage(reward)" :alt="reward.name" />
            <span v-else class="muted">无图片</span>
          </div>
          <div class="item__title">{{ reward.name }}</div>
          <div class="muted">积分：{{ reward.pointCost }} | 库存：{{ reward.stock }}</div>
          <div class="item__actions">
            <router-link class="btn btn-ghost" :to="`/reward/${reward.rewardNo}`">详情</router-link>
            <button
              class="btn btn-primary"
              type="button"
              :disabled="reward.stock <= 0"
              @click="addToCart(reward)"
            >
              加入购物车
            </button>
          </div>
        </div>
      </div>
      <div class="muted">总数：{{ total }}</div>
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

.dropdown {
  position: relative;
  min-width: 180px;
}

.dropdown__trigger {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: #fff;
  font: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
}

.dropdown__trigger:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.dropdown__label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dropdown__icon {
  transition: transform 0.15s ease;
}

.dropdown__icon--open {
  transform: rotate(180deg);
}

.dropdown__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
  padding: 10px;
  z-index: 10;
  display: grid;
  gap: 6px;
}

.dropdown__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
  color: var(--color-text-muted);
}

.dropdown__clear {
  padding: 6px 10px;
}

.dropdown__option {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 10px;
  cursor: pointer;
}

.dropdown__option:hover {
  background: #f3f4f6;
}

.dropdown__empty {
  font-size: 14px;
  color: var(--color-text-muted);
  padding: 6px 8px;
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
