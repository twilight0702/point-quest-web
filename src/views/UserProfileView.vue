<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import {
  fetchMyOrders,
  fetchMyPoints,
  fetchOrderDetail,
  fetchPointLedger,
  fetchPoolDraws,
  type ApiError,
  type MyPoints,
  type OrderDetail,
  type OrderSummary,
  type PointLedgerEntry,
  type PoolDrawRecord,
} from '../api'

const router = useRouter()
const authStore = useAuthStore()
const user = computed(() => authStore.user)

const points = ref<MyPoints | null>(null)
const pointsLoading = ref(false)
const pointsError = ref('')

const ledgerRecords = ref<PointLedgerEntry[]>([])
const ledgerTotal = ref(0)
const ledgerPage = ref(1)
const ledgerSize = ref(5)
const ledgerLoading = ref(false)
const ledgerError = ref('')

const drawRecords = ref<PoolDrawRecord[]>([])
const drawTotal = ref(0)
const drawPage = ref(1)
const drawSize = ref(5)
const drawLoading = ref(false)
const drawError = ref('')

const orders = ref<OrderSummary[]>([])
const orderTotal = ref(0)
const orderPage = ref(1)
const orderSize = ref(5)
const ordersLoading = ref(false)
const ordersError = ref('')

const activeOrder = ref<OrderDetail | null>(null)
const orderDetailLoading = ref(false)
const orderDetailError = ref('')

const latestLedger = computed(() => ledgerRecords.value[0])
const latestDraw = computed(() => drawRecords.value[0])

const ledgerTotalPages = computed(() =>
  ledgerSize.value > 0 ? Math.max(1, Math.ceil(ledgerTotal.value / ledgerSize.value)) : 1,
)
const drawTotalPages = computed(() =>
  drawSize.value > 0 ? Math.max(1, Math.ceil(drawTotal.value / drawSize.value)) : 1,
)
const ordersTotalPages = computed(() =>
  orderSize.value > 0 ? Math.max(1, Math.ceil(orderTotal.value / orderSize.value)) : 1,
)

function goToSubmissions() {
  router.push({ name: 'profile-submissions' })
}

function formatDate(value?: string) {
  if (!value) return 'N/A'
  return value.replace('T', ' ').split('.')[0]
}

function formatDelta(delta?: number) {
  if (typeof delta !== 'number') return '0'
  return delta > 0 ? `+${delta}` : delta.toString()
}

function ledgerDeltaClass(delta?: number) {
  if (typeof delta !== 'number') return 'delta'
  return delta >= 0 ? 'delta positive' : 'delta negative'
}

function formatStatus(status?: string) {
  if (!status) return 'Unknown'
  return status.toString()
}

function statusClass(status?: string) {
  const safe = formatStatus(status).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `status-${safe || 'unknown'}`
}

async function loadPoints() {
  pointsLoading.value = true
  pointsError.value = ''
  try {
    points.value = await fetchMyPoints()
  } catch (error) {
    pointsError.value = (error as ApiError)?.message || 'Unable to load balance'
  } finally {
    pointsLoading.value = false
  }
}

async function loadLedger() {
  ledgerLoading.value = true
  ledgerError.value = ''
  try {
    const res = await fetchPointLedger({ page: ledgerPage.value, size: ledgerSize.value })
    ledgerRecords.value = res.records || []
    ledgerTotal.value = res.total ?? ledgerRecords.value.length
  } catch (error) {
    ledgerError.value = (error as ApiError)?.message || 'Unable to load ledger'
  } finally {
    ledgerLoading.value = false
  }
}

async function loadDraws() {
  drawLoading.value = true
  drawError.value = ''
  try {
    const res = await fetchPoolDraws({ page: drawPage.value, size: drawSize.value })
    drawRecords.value = res.records || []
    drawTotal.value = res.total ?? drawRecords.value.length
  } catch (error) {
    drawError.value = (error as ApiError)?.message || 'Unable to load draw history'
  } finally {
    drawLoading.value = false
  }
}

async function loadOrders() {
  ordersLoading.value = true
  ordersError.value = ''
  try {
    const res = await fetchMyOrders({ page: orderPage.value, size: orderSize.value })
    orders.value = res.records || []
    orderTotal.value = res.total ?? orders.value.length
  } catch (error) {
    ordersError.value = (error as ApiError)?.message || 'Unable to load orders'
  } finally {
    ordersLoading.value = false
  }
}

function changeLedgerPage(step: number) {
  const next = Math.min(Math.max(1, ledgerPage.value + step), ledgerTotalPages.value)
  if (next === ledgerPage.value) return
  ledgerPage.value = next
  loadLedger()
}

function changeDrawPage(step: number) {
  const next = Math.min(Math.max(1, drawPage.value + step), drawTotalPages.value)
  if (next === drawPage.value) return
  drawPage.value = next
  loadDraws()
}

function changeOrdersPage(step: number) {
  const next = Math.min(Math.max(1, orderPage.value + step), ordersTotalPages.value)
  if (next === orderPage.value) return
  orderPage.value = next
  loadOrders()
}

async function viewOrder(order: OrderSummary) {
  const orderNo = order.orderNo
  if (!orderNo) return
  activeOrder.value = null
  orderDetailError.value = ''
  orderDetailLoading.value = true
  try {
    activeOrder.value = await fetchOrderDetail(orderNo)
  } catch (error) {
    orderDetailError.value = (error as ApiError)?.message || 'Failed to load order detail'
  } finally {
    orderDetailLoading.value = false
  }
}

onMounted(() => {
  loadPoints()
  loadLedger()
  loadDraws()
  loadOrders()
})
</script>

<template>
  <section class="stack profile">
    <div class="section-title">
      <div>
        <p class="pill">Profile</p>
        <h2>{{ user?.username || user?.email || 'My profile' }}</h2>
        <div class="muted">Points, pool draws, and orders powered by the personal APIs.</div>
      </div>
      <button class="btn btn-primary" type="button" @click="goToSubmissions">View submissions</button>
    </div>

    <div class="grid grid-3 stats">
      <div class="card stat">
        <div class="label">Points balance</div>
        <div class="value">
          <span v-if="pointsLoading">Loading...</span>
          <span v-else>{{ points?.balance ?? '--' }} pts</span>
        </div>
        <p class="muted">
          {{ points?.updatedAt ? `Updated ${formatDate(points.updatedAt)}` : pointsError || 'No updates yet' }}
        </p>
      </div>
      <div class="card stat">
        <div class="label">Latest ledger</div>
        <div class="value">{{ formatDelta(latestLedger?.delta) }}</div>
        <p class="muted">
          {{ latestLedger?.remark || latestLedger?.refType || 'No ledger entries yet' }}
        </p>
      </div>
      <div class="card stat">
        <div class="label">Draws & orders</div>
        <div class="value">{{ drawTotal }} draws / {{ orderTotal }} orders</div>
        <p class="muted">
          {{ latestDraw?.rewardName ? `Last draw: ${latestDraw.rewardName}` : 'No draw history yet' }}
        </p>
      </div>
    </div>

    <div class="card stack">
      <div class="section-title">
        <h3>Points & ledger</h3>
        <span class="hint">/api/me/points · /api/me/point-ledger</span>
      </div>
      <div v-if="pointsError" class="error">{{ pointsError }}</div>
      <div v-if="ledgerLoading" class="muted">Loading ledger...</div>
      <div v-else-if="ledgerError" class="error">{{ ledgerError }}</div>
      <div v-else-if="!ledgerRecords.length" class="muted">No ledger entries</div>
      <div v-else class="ledger">
        <div
          v-for="(entry, index) in ledgerRecords"
          :key="`${entry.createdAt || 'row'}-${entry.refId ?? index}`"
          class="row"
        >
          <div :class="ledgerDeltaClass(entry.delta)">{{ formatDelta(entry.delta) }}</div>
          <div>
            <div class="muted">{{ formatDate(entry.createdAt) }}</div>
            <div>{{ entry.remark || entry.refType || 'Point change' }}</div>
          </div>
          <div class="muted">Ref {{ entry.refId || '-' }}</div>
        </div>
      </div>
      <div class="pagination" v-if="ledgerRecords.length && ledgerTotal > ledgerSize">
        <button class="btn btn-ghost" type="button" :disabled="ledgerPage === 1" @click="changeLedgerPage(-1)">
          Prev
        </button>
        <span class="muted">Page {{ ledgerPage }} / {{ ledgerTotalPages }}</span>
        <button
          class="btn btn-ghost"
          type="button"
          :disabled="ledgerPage === ledgerTotalPages"
          @click="changeLedgerPage(1)"
        >
          Next
        </button>
        <span class="muted">Total {{ ledgerTotal }}</span>
      </div>
    </div>

    <div class="card stack">
      <div class="section-title">
        <h3>Pool draw history</h3>
        <span class="hint">/api/me/pool-draws</span>
      </div>
      <div v-if="drawLoading" class="muted">Loading pool draws...</div>
      <div v-else-if="drawError" class="error">{{ drawError }}</div>
      <div v-else-if="!drawRecords.length" class="muted">No draw history</div>
      <div v-else class="list">
        <div
          v-for="(record, index) in drawRecords"
          :key="record.rewardNo || `${record.poolNo}-${index}`"
          class="row draw"
        >
          <div>
            <div class="muted">{{ formatDate(record.createdAt) }}</div>
            <div class="title">{{ record.rewardName || 'Reward' }}</div>
            <div class="muted">Pool {{ record.poolNo }}</div>
          </div>
          <div class="muted">-{{ record.pointCost }} pts</div>
        </div>
      </div>
      <div class="pagination" v-if="drawRecords.length && drawTotal > drawSize">
        <button class="btn btn-ghost" type="button" :disabled="drawPage === 1" @click="changeDrawPage(-1)">
          Prev
        </button>
        <span class="muted">Page {{ drawPage }} / {{ drawTotalPages }}</span>
        <button class="btn btn-ghost" type="button" :disabled="drawPage === drawTotalPages" @click="changeDrawPage(1)">
          Next
        </button>
        <span class="muted">Total {{ drawTotal }}</span>
      </div>
    </div>

    <div class="card stack">
      <div class="section-title">
        <h3>My orders</h3>
        <span class="hint">/api/orders · /api/orders/{orderNo}</span>
      </div>
      <div v-if="ordersLoading" class="muted">Loading orders...</div>
      <div v-else-if="ordersError" class="error">{{ ordersError }}</div>
      <div v-else-if="!orders.length" class="muted">No orders yet</div>
      <div v-else class="order-list">
        <div class="order-row" v-for="order in orders" :key="order.orderNo">
          <div>
            <div class="muted">#{{ order.orderNo }}</div>
            <div class="title">{{ order.itemCount }} item(s) · {{ order.totalPoints }} pts</div>
            <div class="muted">{{ formatDate(order.createdAt) }}</div>
          </div>
          <div class="order-actions">
            <span class="pill" :class="statusClass(order.status)">{{ formatStatus(order.status) }}</span>
            <button class="btn btn-ghost" type="button" @click="viewOrder(order)">View detail</button>
          </div>
        </div>
      </div>
      <div class="pagination" v-if="orders.length && orderTotal > orderSize">
        <button class="btn btn-ghost" type="button" :disabled="orderPage === 1" @click="changeOrdersPage(-1)">
          Prev
        </button>
        <span class="muted">Page {{ orderPage }} / {{ ordersTotalPages }}</span>
        <button
          class="btn btn-ghost"
          type="button"
          :disabled="orderPage === ordersTotalPages"
          @click="changeOrdersPage(1)"
        >
          Next
        </button>
        <span class="muted">Total {{ orderTotal }}</span>
      </div>

      <div v-if="orderDetailLoading" class="muted card order-detail">Loading order detail...</div>
      <div v-else-if="orderDetailError" class="error">{{ orderDetailError }}</div>
      <div v-else-if="activeOrder" class="card order-detail">
        <div class="section-title small">
          <div>
            <h4>Order {{ activeOrder.orderNo }}</h4>
            <span class="hint">{{ formatStatus(activeOrder.status) }} · {{ formatDate(activeOrder.createdAt) }}</span>
          </div>
          <div class="muted">Total {{ activeOrder.totalPoints }} pts</div>
        </div>
        <div class="muted">Address: {{ activeOrder.address || 'N/A' }}</div>
        <div class="items">
          <div class="item" v-for="item in activeOrder.items" :key="`${item.rewardId}-${item.rewardName}`">
            <div class="title">{{ item.rewardName || 'Reward' }}</div>
            <div class="muted">x{{ item.quantity }}</div>
            <div class="muted">{{ item.pointCost }} pts</div>
          </div>
        </div>
      </div>
    </div>

    <div class="card stack">
      <div class="section-title">
        <h3>Quick links</h3>
        <span class="hint">Jump to my submissions, tasks, or points</span>
      </div>
      <div class="quick-links">
        <router-link class="btn btn-ghost" :to="{ name: 'profile-submissions' }">
          My submissions
        </router-link>
        <router-link class="btn btn-ghost" to="/tasks">Tasks</router-link>
        <router-link class="btn btn-ghost" to="/points">Points</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stat .label {
  color: var(--color-text-muted);
  font-weight: 700;
}

.stat .value {
  font-size: 22px;
  font-weight: 800;
}

.ledger,
.list,
.order-list {
  display: grid;
  gap: 10px;
}

.row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.delta {
  font-weight: 800;
  padding: 6px 10px;
  border-radius: 10px;
  min-width: 70px;
  text-align: center;
  background: #f3f4f6;
  color: #111827;
}

.delta.positive {
  background: #ecfdf3;
  color: #15803d;
}

.delta.negative {
  background: #fef2f2;
  color: #b91c1c;
}

.order-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.order-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.order-detail {
  margin-top: 12px;
}

.order-detail .items {
  display: grid;
  gap: 8px;
  margin-top: 8px;
}

.order-detail .item {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
}

.pagination {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  flex-wrap: wrap;
}

.error {
  color: #b91c1c;
  font-weight: 700;
}

.quick-links {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
