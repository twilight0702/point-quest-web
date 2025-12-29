<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { submitCheckout, type CheckoutResult } from '../api'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const { snapshot, loading: cartLoading } = storeToRefs(cartStore)

const address = ref('')
const submitting = ref(false)
const error = ref<string | null>(null)
const result = ref<CheckoutResult | null>(null)

const canSubmit = computed(() => address.value.trim().length > 0 && !!snapshot.value?.items?.length)
const totalPoints = computed(() => snapshot.value?.totalPoints ?? 0)

async function loadCartIfNeeded() {
  if (!snapshot.value) {
    await cartStore.load()
  }
}

async function submit() {
  if (!canSubmit.value) return
  submitting.value = true
  error.value = null
  try {
    const res = await submitCheckout({ address: address.value.trim() })
    result.value = res
    await cartStore.clear()
    await cartStore.load()
  } catch (err) {
    error.value = (err as { message?: string })?.message || '提交失败'
  } finally {
    submitting.value = false
  }
}

onMounted(loadCartIfNeeded)
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Checkout</h2>
      <span class="hint">接口：POST /api/checkout/submit，body = { address: string }</span>
    </div>

    <div class="card stack">
      <div class="section-title">
        <h3>订单信息</h3>
        <span class="hint">购物车快照 + 总积分</span>
      </div>
      <div v-if="cartLoading">正在加载购物车...</div>
      <div v-else-if="!snapshot?.items?.length" class="muted">购物车为空。</div>
      <div v-else class="stack">
        <div class="cart-row head">
          <span>商品</span>
          <span>单价</span>
          <span>数量</span>
          <span>小计</span>
        </div>
        <div class="cart-row" v-for="item in snapshot.items" :key="item.rewardId">
          <div>
            <div class="muted">#{{ item.rewardNo }}</div>
            <div>{{ item.name }}</div>
          </div>
          <div>{{ item.pointCost }}</div>
          <div>{{ item.quantity }}</div>
          <div>{{ item.linePoints }}</div>
        </div>
        <div class="cart-footer">
          <div>合计积分</div>
          <div class="value">{{ totalPoints }}</div>
        </div>
      </div>
    </div>

    <div class="card stack">
      <div class="section-title">
        <h3>收货信息</h3>
        <span class="hint">地址内容将原样提交存储</span>
      </div>
      <textarea
        v-model="address"
        rows="4"
        placeholder="请输入收货地址（例如：姓名 / 电话 / 省市区 / 街道）"
      />
    </div>

    <div class="card stack">
      <div class="section-title">
        <h3>提交</h3>
        <span class="hint">响应：orderNo, totalPoints</span>
      </div>
      <div v-if="error" class="error">{{ error }}</div>
      <div v-if="result" class="success">
        提交成功，订单号 {{ result.orderNo }}，总积分 {{ result.totalPoints }}
      </div>
      <button class="btn btn-primary" type="button" :disabled="!canSubmit || submitting" @click="submit">
        {{ submitting ? '提交中...' : '提交订单' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.cart-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);
}

.head {
  font-weight: 800;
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

textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font: inherit;
  resize: vertical;
}

.error {
  color: #b42318;
  font-weight: 700;
}

.success {
  color: #0f7b3f;
  font-weight: 700;
}
</style>
