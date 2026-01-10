<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const { snapshot, loading } = storeToRefs(cartStore)
const items = computed(() => snapshot.value?.items ?? [])
const error = ref<string | null>(null)

async function loadCart() {
  error.value = null
  try {
    await cartStore.load()
  } catch (err) {
    error.value = (err as { message?: string })?.message || '加载购物车失败'
  }
}

onMounted(() => {
  if (!snapshot.value) {
    loadCart()
  }
})

async function updateQuantity(rewardId: number, value: number) {
  const qty = Math.min(99, Math.max(1, Math.floor(value)))
  error.value = null
  try {
    await cartStore.update(rewardId, qty)
  } catch (err) {
    error.value = (err as { message?: string })?.message || '更新购物车失败'
  }
}

async function onQuantityInput(rewardId: number, event: Event) {
  const raw = Number((event.target as HTMLInputElement).value)
  if (Number.isNaN(raw)) return
  await updateQuantity(rewardId, raw)
}

async function removeItem(rewardId: number) {
  error.value = null
  try {
    await cartStore.remove(rewardId)
  } catch (err) {
    error.value = (err as { message?: string })?.message || '移除商品失败'
  }
}

async function clearCart() {
  error.value = null
  try {
    await cartStore.clear()
  } catch (err) {
    error.value = (err as { message?: string })?.message || '清空购物车失败'
  }
}
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>购物车</h2>
      <span class="hint">/api/cart 快照包含条目、总积分、总数量。</span>
    </div>
    <div class="card">
      <div v-if="error" class="error">{{ error }}</div>
      <div v-if="loading">购物车加载中...</div>
      <div v-else-if="!items.length">购物车为空。</div>
      <template v-else>
        <div class="cart-row head">
          <span>商品</span>
          <span>积分</span>
          <span>数量 (1-99)</span>
          <span>小计</span>
        </div>
        <div class="cart-row" v-for="item in items" :key="item.rewardId">
          <div>
            <div class="muted">#{{ item.rewardNo }}</div>
            <div>{{ item.name }}</div>
          </div>
          <div>{{ item.pointCost }}</div>
          <div class="qty">
            <input
              type="number"
              min="1"
              max="99"
              :value="item.quantity"
              @change="onQuantityInput(item.rewardId, $event)"
            />
            <button class="btn btn-ghost" type="button" @click="removeItem(item.rewardId)">
              移除
            </button>
          </div>
          <div>{{ item.linePoints }}</div>
        </div>
        <div class="cart-footer">
          <div>合计积分</div>
          <div class="value">{{ snapshot?.totalPoints ?? 0 }}</div>
        </div>
        <div class="cart-footer muted">
          <div>总数量</div>
          <div class="value">{{ snapshot?.totalQuantity ?? 0 }}</div>
        </div>
        <div class="cart-actions">
          <button class="btn btn-ghost" type="button" @click="clearCart">清空购物车</button>
          <router-link class="btn btn-primary" to="/checkout">去结算</router-link>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.cart-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1.5fr 1fr;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);
}

.head {
  font-weight: 800;
}

.qty {
  display: flex;
  gap: 8px;
  align-items: center;
}

input {
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  width: 70px;
}

.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  font-weight: 800;
}

.value {
  font-size: 20px;
}

.cart-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  align-items: center;
}

.error {
  color: #b42318;
  font-weight: 700;
}
</style>
