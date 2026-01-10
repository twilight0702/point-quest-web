<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchRewardDetail, type Reward } from '../api'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const cartStore = useCartStore()
const rewardNo = computed(() => String(route.params.rewardNo || ''))
const reward = ref<Reward | null>(null)
const quantity = ref(1)
const loading = ref(false)
const error = ref<string | null>(null)
const activeImageIndex = ref(0)

const adjust = (delta: number) => {
  const next = quantity.value + delta
  if (next >= 1 && next <= 99) {
    quantity.value = next
  }
}

const imageList = computed(() => {
  const urls = reward.value?.imageUrls?.filter(Boolean) ?? []
  if (!urls.length && reward.value?.imageUrl) {
    return [reward.value.imageUrl]
  }
  return urls
})

const currentImage = computed(() => imageList.value[activeImageIndex.value] || '')
const canNavigate = computed(() => imageList.value.length > 1)

async function loadReward() {
  if (!rewardNo.value) return
  loading.value = true
  error.value = null
  try {
    reward.value = await fetchRewardDetail(rewardNo.value)
    activeImageIndex.value = 0
  } catch (err) {
    error.value = (err as { message?: string })?.message || 'Failed to load reward.'
    reward.value = null
  } finally {
    loading.value = false
  }
}

function prevImage() {
  if (!imageList.value.length) return
  activeImageIndex.value =
    (activeImageIndex.value - 1 + imageList.value.length) % imageList.value.length
}

function nextImage() {
  if (!imageList.value.length) return
  activeImageIndex.value = (activeImageIndex.value + 1) % imageList.value.length
}

async function addToCart() {
  if (!reward.value) return
  error.value = null
  try {
    await cartStore.add({ rewardId: reward.value.id, quantity: quantity.value })
    window.alert('已加入购物车')
  } catch (err) {
    error.value = (err as { message?: string })?.message || 'Failed to add to cart.'
  }
}

onMounted(loadReward)
watch(rewardNo, loadReward)
watch(
  () => imageList.value.length,
  () => {
    if (activeImageIndex.value >= imageList.value.length) {
      activeImageIndex.value = 0
    }
  },
)
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <div>
        <p class="pill">#{{ reward?.rewardNo || rewardNo }}</p>
        <h2>{{ reward?.name || 'Reward detail' }}</h2>
      </div>
      <div class="hint">Data from /api/rewards/{{ rewardNo }}</div>
    </div>
    <div v-if="loading">Loading reward...</div>
    <div v-else>
      <div v-if="error" class="error">{{ error }}</div>
      <div v-if="reward" class="stack">
        <div class="gallery" :class="{ 'gallery--empty': !imageList.length }">
          <button class="btn btn-ghost gallery__nav" type="button" :disabled="!canNavigate" @click="prevImage">
            ‹
          </button>
          <div class="gallery__frame">
            <img v-if="currentImage" :src="currentImage" :alt="reward.name" />
            <span v-else class="muted">No images</span>
            <div v-if="imageList.length > 1" class="gallery__dots">
              <span
                v-for="(url, idx) in imageList"
                :key="url + idx"
                class="dot"
                :class="{ active: idx === activeImageIndex }"
              />
            </div>
          </div>
          <button class="btn btn-ghost gallery__nav" type="button" :disabled="!canNavigate" @click="nextImage">
            ›
          </button>
        </div>
        <div class="grid grid-3">
          <div class="stat">
            <div class="label">Points required</div>
            <div class="value">{{ reward.pointCost }} pts</div>
          </div>
          <div class="stat">
            <div class="label">Stock</div>
            <div class="value">{{ reward.stock }}</div>
          </div>
          <div class="stat">
            <div class="label">Status</div>
            <div class="value">{{ reward.status }}</div>
          </div>
        </div>
        <p class="muted">{{ reward.description || 'No description provided.' }}</p>
        <div class="quantity">
          <span>Quantity</span>
          <div class="quantity__controls">
            <button class="btn btn-ghost" type="button" @click="adjust(-1)">-</button>
            <input v-model.number="quantity" type="number" min="1" max="99" />
            <button class="btn btn-ghost" type="button" @click="adjust(1)">+</button>
          </div>
          <button
            class="btn btn-primary"
            type="button"
            :disabled="reward.stock <= 0"
            @click="addToCart"
          >
            Add to cart
          </button>
        </div>
      </div>
      <div v-else>Reward not found.</div>
    </div>
  </section>
</template>

<style scoped>
.stat .label {
  color: var(--color-text-muted);
  font-weight: 700;
}

.stat .value {
  font-size: 20px;
  font-weight: 800;
}

.gallery {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 8px;
}

.gallery__frame {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border);
  min-height: 260px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #f4f6fb, #eef2ff);
}

.gallery__frame img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #fff;
}

.gallery__nav {
  font-size: 22px;
  padding: 10px 14px;
}

.gallery--empty .gallery__nav {
  opacity: 0.5;
}

.gallery__dots {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.2);
}

.dot.active {
  background: rgba(0, 0, 0, 0.65);
}

.quantity {
  display: grid;
  gap: 10px;
  align-items: center;
  max-width: 400px;
}

.quantity__controls {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

input[type='number'] {
  width: 80px;
  padding: 10px;
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.error {
  color: #b42318;
}
</style>
