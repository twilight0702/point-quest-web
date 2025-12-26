<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const quantity = ref(1)

const adjust = (delta: number) => {
  const next = quantity.value + delta
  if (next >= 1 && next <= 99) {
    quantity.value = next
  }
}
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <div>
        <p class="pill">Reward {{ route.params.id }}</p>
        <h2>Reward detail</h2>
      </div>
      <div class="hint">Stock check + required points + limit notice</div>
    </div>
    <div class="grid grid-3">
      <div class="stat">
        <div class="label">Points required</div>
        <div class="value">320 pts</div>
      </div>
      <div class="stat">
        <div class="label">Stock</div>
        <div class="value">8 left</div>
      </div>
      <div class="stat">
        <div class="label">Limit</div>
        <div class="value">Max 2 per order</div>
      </div>
    </div>
    <p class="muted">Describe the reward, constraints, and delivery expectations.</p>
    <div class="quantity">
      <span>Quantity</span>
      <div class="quantity__controls">
        <button class="btn btn-ghost" type="button" @click="adjust(-1)">-</button>
        <input v-model.number="quantity" type="number" min="1" max="99" />
        <button class="btn btn-ghost" type="button" @click="adjust(1)">+</button>
      </div>
      <button class="btn btn-primary" type="button">Add to cart</button>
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
</style>
