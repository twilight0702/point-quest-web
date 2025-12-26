import { request } from '../http'
import type { CartSnapshot } from './cart'

export interface CheckoutPreview {
  cart: CartSnapshot
  totalPoints: number
}

export interface CheckoutPayload {
  address: {
    name: string
    phone: string
    region: string
    detail: string
  }
  card: { last4: string }
}

export function previewCheckout() {
  return request<CheckoutPreview>({ url: '/checkout/preview', method: 'GET' })
}

export function submitCheckout(data: CheckoutPayload) {
  return request<{ orderNo: string }>({ url: '/checkout/submit', method: 'POST', data })
}
