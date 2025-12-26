<template>
  <section class="stack">
    <div class="section-title">
      <h2>Cart</h2>
      <span class="hint"
        >Temporary basket stored in Redis/session. Clears on logout or after checkout.</span
      >
    </div>
    <div class="card">
      <div class="cart-row head">
        <span>Item</span>
        <span>Points</span>
        <span>Qty (1..99)</span>
        <span>Subtotal</span>
      </div>
      <div class="cart-row" v-for="i in 3" :key="i">
        <div>Reward {{ i }}</div>
        <div>260</div>
        <div class="qty">
          <input type="number" min="1" max="99" value="1" />
          <button class="btn btn-ghost" type="button">Remove</button>
        </div>
        <div>260</div>
      </div>
      <div class="cart-footer">
        <div>Total points</div>
        <div class="value">780</div>
      </div>
      <router-link class="btn btn-primary" to="/checkout">Go to checkout</router-link>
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
</style>
