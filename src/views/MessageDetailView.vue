<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <h2>Message {{ route.params.id }}</h2>
      <span class="hint">Mark as read via /api/messages/{id}/read</span>
    </div>
    <p class="muted">Content body goes here. Display read/unread status and timestamp.</p>
    <button class="btn btn-primary" type="button">Mark as read</button>
  </section>
</template>
