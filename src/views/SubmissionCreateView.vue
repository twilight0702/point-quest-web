<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const form = ref({
  taskId: route.query.taskId ?? '',
  description: '',
  proofUrl: '',
})
</script>

<template>
  <section class="card stack">
    <div class="section-title">
      <h2>Submit proof</h2>
      <span class="hint">Creates submission = SUBMITTED/PENDING. Admin review grants points.</span>
    </div>
    <form class="stack" @submit.prevent>
      <label class="field">
        <span>Task ID</span>
        <input v-model="form.taskId" required placeholder="Link to task" />
      </label>
      <label class="field">
        <span>Description</span>
        <textarea
          v-model="form.description"
          rows="4"
          required
          placeholder="What you delivered"
        ></textarea>
      </label>
      <label class="field">
        <span>Proof URL</span>
        <input v-model="form.proofUrl" type="url" required placeholder="https://..." />
      </label>
      <button class="btn btn-primary" type="submit">Submit</button>
    </form>
  </section>
</template>

<style scoped>
.field {
  display: grid;
  gap: 6px;
  font-weight: 600;
}

input,
textarea {
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  font: inherit;
}
</style>
