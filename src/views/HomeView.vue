<script setup lang="ts">
import { RouterLink } from 'vue-router'

const quickLinks = [
  {
    title: 'Do tasks',
    desc: 'Browse active missions, submit proofs, and earn points.',
    to: '/tasks',
  },
  { title: 'Pools', desc: 'See curated reward pools and rankings.', to: '/pools' },
  { title: 'Shop', desc: 'Redeem rewards with your points and check stock.', to: '/shop' },
  { title: 'Cart', desc: 'Keep a temporary basket synced to Redis/session.', to: '/cart' },
]

const statusCards = [
  { label: 'Points', value: 'Balance & ledger', hint: 'Track inflow/outflow with sources.' },
  { label: 'Messages', value: 'Unread alerts', hint: 'System announcements and audit results.' },
  {
    label: 'Checkout',
    value: '3-step guardrail',
    hint: 'Preview, address, card last4 before submit.',
  },
]
</script>

<template>
  <section class="hero card">
    <div>
      <p class="pill">PointQuest Rewards</p>
      <h1>Do tasks, earn points, and redeem rewards.</h1>
      <p class="muted">
        A streamlined flow for missions, points, and the shop. Login keeps your cart and messages in
        sync, while checkout defends against low stock or balance issues.
      </p>
      <div class="hero__actions">
        <RouterLink class="btn btn-primary" to="/tasks">Start a task</RouterLink>
        <RouterLink class="btn btn-ghost" to="/shop">Redeem rewards</RouterLink>
      </div>
    </div>
    <div class="hero__panel">
      <div class="panel__card">
        <div class="panel__title">Quick checks</div>
        <ul>
          <li>Task submissions are reviewed and grant points.</li>
          <li>Basket lives in Redis/session and clears on logout.</li>
          <li>Checkout revalidates stock and balance before creating orders.</li>
        </ul>
      </div>
      <div class="panel__grid">
        <div v-for="item in statusCards" :key="item.label" class="mini-card">
          <div class="mini-label">{{ item.label }}</div>
          <div class="mini-value">{{ item.value }}</div>
          <div class="mini-hint">{{ item.hint }}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="stack" style="margin-top: 18px">
    <div class="section-title">
      <h2>Navigate fast</h2>
      <span class="hint">Covers the 7 required pages plus admin entry</span>
    </div>
    <div class="grid grid-3">
      <RouterLink
        v-for="item in quickLinks"
        :key="item.title"
        class="card quick-card"
        :to="item.to"
      >
        <div class="quick-title">{{ item.title }}</div>
        <p class="muted">{{ item.desc }}</p>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  padding: 22px;
}

.hero h1 {
  font-size: 32px;
  letter-spacing: -0.5px;
  margin: 10px 0 8px;
}

.hero__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 14px;
}

.hero__panel {
  display: grid;
  gap: 12px;
}

.panel__card {
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-lg);
  padding: 14px;
  background: #f8fafc;
}

.panel__title {
  font-weight: 700;
  margin-bottom: 6px;
}

.panel__card ul {
  padding-left: 18px;
  margin: 0;
  color: var(--color-text-muted);
}

.panel__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 10px;
}

.mini-card {
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-md);
  padding: 12px;
  background: #fff;
}

.mini-label {
  font-weight: 700;
  color: #2563eb;
}

.mini-value {
  font-size: 16px;
  font-weight: 700;
}

.mini-hint {
  color: var(--color-text-muted);
}

.quick-card {
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.quick-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
}

.quick-title {
  font-weight: 700;
  margin-bottom: 4px;
}
</style>
