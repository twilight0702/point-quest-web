<template>
  <section class="stack">
    <div class="section-title">
      <h2>Checkout</h2>
      <span class="hint"
        >Re-validates balance and stock via /api/checkout/preview then submit.</span
      >
    </div>
    <div class="grid grid-3">
      <div class="card step">
        <div class="step__title">1) Confirm order</div>
        <p class="muted">Basket snapshot with totals.</p>
      </div>
      <div class="card step">
        <div class="step__title">2) Address</div>
        <p class="muted">Name · Phone · Region · Street (front-end required).</p>
      </div>
      <div class="card step">
        <div class="step__title">3) Card</div>
        <p class="muted">Collect only last4. Must be 4 digits.</p>
      </div>
    </div>
    <div class="card">
      <div class="section-title">
        <h3>Submit</h3>
        <span class="hint">Show result states: insufficient points, stock issue, or success.</span>
      </div>
      <button class="btn btn-primary" type="button">Submit checkout</button>
    </div>
  </section>
</template>

<style scoped>
.step__title {
  font-weight: 800;
  font-size: 17px;
}
</style>
