# PointQuest Web

PointQuest Web 是一个面向“任务赚积分、积分换奖励”的前端项目，覆盖任务、奖池、商城、购物车、结算、站内消息与管理端等核心流程。

## 功能概览
- 用户端：任务浏览与提交、积分中心与流水、奖池与商城浏览/搜索、购物车与结算、站内消息
- 管理端：任务/奖品/奖池配置、提交审核、消息群发、订单查看
- 登录与权限：需要登录的路由自动跳转到登录页

## 技术栈
- Vue 3 + Vite + TypeScript
- Vue Router + Pinia
- Axios
- ESLint + Prettier

## 环境要求
- Node.js: `^20.19.0 || >=22.12.0`
- 包管理器：`pnpm`

## 快速开始
```sh
pnpm install
pnpm dev
```

## 构建与检查
```sh
pnpm build
pnpm preview
pnpm type-check
pnpm lint
pnpm format
```

## 环境变量
后端接口默认以 `/api` 为前缀，可通过 `VITE_API_BASE` 指定。
```sh
# .env.local
VITE_API_BASE=http://localhost:8080/api
```

## 路由入口
- 用户端：`/`, `/tasks`, `/pools`, `/shop`, `/cart`, `/checkout`, `/points`, `/messages`, `/profile`
- 管理端：`/admin/login`, `/admin`

## 文档
- 需求与流程说明：`docs/requirements.md`
- 接口与说明：`docs/apis.md`
- OpenAPI：`docs/*.openapi.json`
