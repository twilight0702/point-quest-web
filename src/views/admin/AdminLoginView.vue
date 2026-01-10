<template>
  <section class="card stack" style="max-width: 520px; margin: 0 auto">
    <div class="section-title">
      <h2>管理员登录</h2>
      <span class="hint">访问 /admin/** 接口需管理员角色。</span>
    </div>
    <label class="field">
      <span>用户名</span>
      <input placeholder="管理员账号" />
    </label>
    <label class="field">
      <span>密码</span>
      <input type="password" placeholder="请输入密码" />
    </label>
    <button class="btn btn-primary" type="button">登录</button>
  </section>
</template>

<style scoped>
.field {
  display: grid;
  gap: 6px;
}

input {
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  font: inherit;
}
</style>
