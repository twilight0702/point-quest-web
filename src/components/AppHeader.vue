<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const isNavOpen = ref(false)
const authStore = useAuthStore()

const links = computed(() => [
  { label: 'Home', to: '/' },
  { label: 'Tasks', to: '/tasks' },
  { label: 'Pools', to: '/pools' },
  { label: 'Shop', to: '/shop' },
  { label: 'Cart', to: '/cart' },
  { label: 'Messages', to: '/messages' },
  { label: 'Points', to: '/points' },
  { label: 'Profile', to: '/profile' },
])

const isActive = (path: string) => route.path.startsWith(path)
const displayName = computed(() => authStore.user?.username || authStore.user?.email || '')
</script>

<template>
  <header class="header">
    <div class="header__bar">
      <div class="brand">
        <span class="brand__dot" />
        <router-link to="/" class="brand__name">PointQuest</router-link>
      </div>

      <button
        class="nav-toggle"
        type="button"
        aria-label="toggle navigation"
        @click="isNavOpen = !isNavOpen"
      >
        ☰
      </button>

      <nav class="nav" :class="{ 'nav--open': isNavOpen }">
        <router-link
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          class="nav__link"
          :class="{ 'nav__link--active': isActive(item.to) }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="header__actions">
        <template v-if="displayName">
          <span class="user-pill">{{ displayName }}</span>
        </template>
        <template v-else>
          <router-link to="/login" class="text-link">Login</router-link>
          <router-link to="/register" class="primary-btn">Register</router-link>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.9);
  border-bottom: 1px solid #e5e7eb;
}

.header__bar {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  max-width: 1200px;
  margin: 0 auto;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  color: #111827;
}

.brand__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb, #0ea5e9);
  box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.12);
}

.brand__name {
  text-decoration: none;
  color: inherit;
}

.nav {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
}

.nav__link {
  padding: 8px 10px;
  border-radius: 12px;
  color: #4b5563;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s ease;
}

.nav__link:hover {
  color: #111827;
  background: #f1f5f9;
}

.nav__link--active {
  color: #1d4ed8;
  background: #e0e7ff;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-pill {
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
  background: #f1f5f9;
  border-radius: 999px;
  font-weight: 700;
  color: #111827;
}

.text-link {
  color: #111827;
  font-weight: 600;
  text-decoration: none;
}

.primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 14px;
  background: linear-gradient(120deg, #2563eb, #0ea5e9);
  color: #fff;
  border-radius: 12px;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.2);
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.primary-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(37, 99, 235, 0.25);
}

.nav-toggle {
  display: none;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
  padding: 8px 10px;
  font-size: 16px;
  cursor: pointer;
}

@media (max-width: 900px) {
  .header__bar {
    grid-template-columns: auto auto auto;
  }

  .nav {
    display: none;
    grid-column: 1 / -1;
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  .nav--open {
    display: flex;
  }

  .nav-toggle {
    display: inline-flex;
    justify-self: end;
  }

  .header__actions {
    display: none;
  }
}
</style>
