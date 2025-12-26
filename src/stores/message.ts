import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchMessages, markMessageRead, type Message } from '../api'

export const useMessageStore = defineStore('message', () => {
  const unread = ref(0)
  const list = ref<Message[]>([])

  async function load() {
    const res = await fetchMessages({ page: 1, pageSize: 10 })
    list.value = res.list
    unread.value = res.list.filter((m) => !m.read).length
  }

  async function markRead(id: number | string) {
    await markMessageRead(id)
    list.value = list.value.map((item) => (item.id === Number(id) ? { ...item, read: true } : item))
    unread.value = Math.max(0, unread.value - 1)
  }

  return { unread, list, load, markRead }
})
