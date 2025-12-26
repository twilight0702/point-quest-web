<template>
  <section class="stack">
    <div class="section-title">
      <h2>Points Center</h2>
      <span class="hint">Balance and ledger with source/inflow/outflow.</span>
    </div>
    <div class="grid grid-3">
      <div class="card stat">
        <div class="label">Balance</div>
        <div class="value">2,400 pts</div>
        <p class="muted">PointAccount &gt;= 0</p>
      </div>
      <div class="card stat">
        <div class="label">Last change</div>
        <div class="value">+120 pts</div>
        <p class="muted">From submission #1020</p>
      </div>
      <div class="card stat">
        <div class="label">Pending reviews</div>
        <div class="value">2</div>
        <p class="muted">Submissions awaiting approval</p>
      </div>
    </div>
    <div class="card">
      <div class="section-title">
        <h3>Ledger</h3>
        <span class="hint">Time ordered, delta +/- with source labels.</span>
      </div>
      <div class="ledger">
        <div class="row" v-for="i in 4" :key="i">
          <div class="delta positive">+180</div>
          <div>
            <div class="muted">2025-01-02 18:00</div>
            <div>Task submission approved</div>
          </div>
          <div class="muted">Balance 2,400</div>
        </div>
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

.ledger {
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
}

.positive {
  background: #ecfdf3;
  color: #15803d;
}
</style>
