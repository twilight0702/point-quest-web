<script setup lang="ts">
import { RouterLink } from 'vue-router'

const quickLinks = [
  {
    title: '做任务',
    desc: '浏览进行中的任务，提交证明并赚取积分。',
    to: '/tasks',
  },
  { title: '奖池', desc: '查看精选奖池与排行。', to: '/pools' },
  { title: '商城', desc: '用积分兑换奖励并查看库存。', to: '/shop' },
  { title: '购物车', desc: '临时购物篮与 缓存/会话同步。', to: '/cart' },
]

const statusCards = [
  { label: '积分', value: '余额与流水', hint: '查看来源与收支变动。' },
  { label: '消息', value: '未读提醒', hint: '系统公告与审核结果。' },
  {
    label: '结算',
    value: '三步校验',
    hint: '提交前确认清单、地址与卡号后四位。',
  },
]
</script>

<template>
  <section class="hero card">
    <div>
      <p class="pill">积分探险奖励</p>
      <h1>做任务、赚积分、兑奖励。</h1>
      <p class="muted">
        任务、积分与商城的顺畅流程。登录后购物车与消息会同步，结算前会校验库存与余额。
      </p>
      <div class="hero__actions">
        <RouterLink class="btn btn-primary" to="/tasks">开始任务</RouterLink>
        <RouterLink class="btn btn-ghost" to="/shop">兑换奖励</RouterLink>
      </div>
    </div>
    <div class="hero__panel">
      <div class="panel__card">
        <div class="panel__title">快速检查</div>
        <ul>
          <li>任务提交会审核并发放积分。</li>
          <li>购物篮保存在 缓存/会话中，退出登录后清空。</li>
          <li>下单前会重新校验库存与余额。</li>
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
      <h2>快速入口</h2>
      <span class="hint">覆盖 7 个必需页面与后台入口</span>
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
