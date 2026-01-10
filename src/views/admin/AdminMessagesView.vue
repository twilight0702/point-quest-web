<template>
  <section class="stack">
    <div class="section-title">
      <h2>后台消息</h2>
      <span class="hint">支持广播或指定用户。</span>
    </div>
    <div class="card stack">
      <label class="field">
        <span>标题</span>
        <input placeholder="系统通知" />
      </label>
      <label class="field">
        <span>内容</span>
        <textarea rows="4" placeholder="消息内容"></textarea>
      </label>
      <label class="field">
        <span>接收人</span>
        <input placeholder="all 或用户名" />
      </label>
      <button class="btn btn-primary" type="button">发送</button>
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
