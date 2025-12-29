import { request } from '../http'

export interface CartItem {
  rewardId: number
  rewardNo: string
  name: string
  pointCost: number
  quantity: number
  stock: number
  status: string
  available: boolean
  linePoints: number
}

export interface CartSnapshot {
  items: CartItem[]
  totalPoints: number
  totalQuantity: number
}

export function fetchCart() {
  return request<CartSnapshot>({ url: '/cart', method: 'GET' })
}

export function addCartItem(data: { rewardId: number; quantity: number }) {
  return request<CartSnapshot>({ url: '/cart/items', method: 'POST', data })
}

export function updateCartItem(rewardId: number | string, quantity: number) {
  return request<CartSnapshot>({
    url: `/cart/items/${rewardId}`,
    method: 'PUT',
    data: { quantity },
  })
}

export function removeCartItem(rewardId: number | string) {
  return request<CartSnapshot>({ url: `/cart/items/${rewardId}`, method: 'DELETE' })
}

export function clearCart() {
  return request<CartSnapshot>({ url: '/cart', method: 'DELETE' })
}
