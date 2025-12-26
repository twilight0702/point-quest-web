<template>
  <footer class="footer">
    <div class="footer__inner">
      <div>
        <div class="footer__title">PointQuest</div>
        <p class="footer__text">
          Do tasks, earn points, redeem rewards. Stay on track with a unified flow.
        </p>
      </div>
      <div class="footer__links">
        <router-link to="/tasks">Tasks</router-link>
        <router-link to="/shop">Shop</router-link>
        <router-link to="/cart">Cart</router-link>
        <router-link to="/messages">Messages</router-link>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid #e5e7eb;
  padding: 16px 18px 26px;
  background: #f8fafc;
}

.footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #4b5563;
}

.footer__title {
  font-weight: 800;
  color: #111827;
}

.footer__text {
  margin: 4px 0 0;
}

.footer__links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.footer__links a {
  color: #4b5563;
  text-decoration: none;
  font-weight: 600;
}

.footer__links a:hover {
  color: #2563eb;
}

@media (max-width: 768px) {
  .footer__inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
