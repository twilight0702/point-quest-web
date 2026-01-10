<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <h2>消息 {{ route.params.id }}</h2>
      <span class="hint">通过 /api/messages/{id}/read 标记已读</span>
    </div>
    <p class="muted">这里展示消息正文、已读状态与时间戳。</p>
    <button class="btn btn-primary" type="button">标记已读</button>
  </section>
</template>
