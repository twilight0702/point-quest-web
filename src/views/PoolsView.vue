<template>
  <section class="stack">
    <div class="section-title">
      <h2>Reward Pools</h2>
      <span class="hint">Current and historical pools with ranking.</span>
    </div>
    <div class="grid grid-3">
      <router-link v-for="i in 4" :key="i" :to="`/pool/${i}`" class="card pool">
        <div class="muted">Pool #{{ i }}</div>
        <div class="pool__title">Seasonal picks {{ i }}</div>
        <p class="muted">Curated rewards with sort priority.</p>
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.pool {
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.pool:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
}

.pool__title {
  font-weight: 800;
  font-size: 18px;
}
</style>
