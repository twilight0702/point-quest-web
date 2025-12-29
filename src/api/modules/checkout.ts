import { request } from '../http'

export interface CheckoutPayload {
  address: string
}

export interface CheckoutResult {
  orderNo: string
  totalPoints: number
}

export function submitCheckout(data: CheckoutPayload) {
  return request<CheckoutResult>({ url: '/checkout/submit', method: 'POST', data })
}
