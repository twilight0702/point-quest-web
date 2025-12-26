<template>
  <section class="stack">
    <div class="section-title">
      <h2>Admin · Messages</h2>
      <span class="hint">Broadcast or targeted messages.</span>
    </div>
    <div class="card stack">
      <label class="field">
        <span>Title</span>
        <input placeholder="System notice" />
      </label>
      <label class="field">
        <span>Content</span>
        <textarea rows="4" placeholder="Message body"></textarea>
      </label>
      <label class="field">
        <span>Receiver</span>
        <input placeholder="all or username" />
      </label>
      <button class="btn btn-primary" type="button">Send</button>
    </div>
  </section>
</template>

<style scoped>
.field {
  display: grid;
  gap: 6px;
}

input,
textarea {
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  font: inherit;
}
</style>
