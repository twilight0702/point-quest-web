<script setup lang="ts">
import { ref } from 'vue'

const filters = ref({
  keyword: '',
  category: 'all',
  onlyAvailable: true,
})
</script>

<template>
  <section class="stack">
    <div class="section-title">
      <h2>Shop / Search</h2>
      <span class="hint">Keyword search, category filter, only-show-in-stock.</span>
    </div>
    <div class="card search">
      <div class="search__controls">
        <input v-model="filters.keyword" placeholder="Search reward name/code/category" />
        <select v-model="filters.category">
          <option value="all">All categories</option>
          <option value="tech">Tech</option>
          <option value="gift">Gift</option>
        </select>
        <label class="checkbox">
          <input v-model="filters.onlyAvailable" type="checkbox" />
          Only available
        </label>
        <button class="btn btn-primary" type="button">Search</button>
      </div>
      <div class="grid grid-3">
        <div v-for="i in 6" :key="i" class="card item">
          <div class="muted">Reward #{{ i }}</div>
          <div class="item__title">Reward name {{ i }}</div>
          <div class="muted">Points: 260 · Stock: 8</div>
          <div class="item__actions">
            <router-link class="btn btn-ghost" :to="`/reward/${i}`">Detail</router-link>
            <button class="btn btn-primary" type="button">Add to cart</button>
          </div>
        </div>
      </div>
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

.item {
  display: grid;
  gap: 8px;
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
</style>
