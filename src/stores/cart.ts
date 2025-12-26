import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  addCartItem,
  clearCart,
  fetchCart,
  removeCartItem,
  updateCartItem,
  type CartSnapshot,
} from '../api'

export const useCartStore = defineStore('cart', () => {
  const snapshot = ref<CartSnapshot | null>(null)
  const loading = ref(false)

  async function load() {
    loading.value = true
    try {
      snapshot.value = await fetchCart()
    } finally {
      loading.value = false
    }
  }

  async function add(item: { rewardId: number; quantity: number }) {
    snapshot.value = await addCartItem({ ...item })
  }

  async function update(rewardId: number, quantity: number) {
    snapshot.value = await updateCartItem(rewardId, quantity)
  }

  async function remove(rewardId: number) {
    snapshot.value = await removeCartItem(rewardId)
  }

  async function clear() {
    snapshot.value = await clearCart()
  }

  return { snapshot, loading, load, add, update, remove, clear }
})
