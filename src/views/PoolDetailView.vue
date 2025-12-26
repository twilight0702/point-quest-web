<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Pool {{ route.params.id }}</h2>
      <span class="hint">Rewards sorted by pool configuration.</span>
    </div>
    <div class="grid grid-3">
      <div v-for="i in 6" :key="i" class="card reward">
        <div class="muted">Reward #{{ i }}</div>
        <div class="reward__title">Reward item {{ i }}</div>
        <div class="muted">Stock: 20 · Points: 320</div>
        <div class="reward__actions">
          <router-link class="btn btn-ghost" :to="`/reward/${i}`">Detail</router-link>
          <button class="btn btn-primary" type="button">Add to cart</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reward {
  display: grid;
  gap: 10px;
}

.reward__title {
  font-weight: 800;
  font-size: 18px;
}

.reward__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
