import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/login', name: 'login', component: () => import('../views/auth/LoginView.vue') },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('../views/auth/ForgotPasswordView.vue'),
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: () => import('../views/auth/ResetPasswordView.vue'),
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/auth/RegisterView.vue'),
  },
  { path: '/tasks', name: 'tasks', component: () => import('../views/TasksView.vue') },
  {
    path: '/task/:taskNo',
    name: 'task-detail',
    component: () => import('../views/TaskDetailView.vue'),
  },
  {
    path: '/submission/new',
    name: 'submission-new',
    component: () => import('../views/SubmissionCreateView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/points',
    name: 'points',
    component: () => import('../views/PointsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/UserProfileView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/profile/submissions',
    name: 'profile-submissions',
    component: () => import('../views/UserSubmissionsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/profile/submission/:submissionNo',
    name: 'submission-detail',
    component: () => import('../views/UserSubmissionDetailView.vue'),
    meta: { requiresAuth: true },
  },
  { path: '/pools', name: 'pools', component: () => import('../views/PoolsView.vue') },
  {
    path: '/pool/:poolNo',
    name: 'pool-detail',
    component: () => import('../views/PoolDetailView.vue'),
  },
  { path: '/shop', name: 'shop', component: () => import('../views/ShopView.vue') },
  { path: '/search', name: 'search', component: () => import('../views/ShopView.vue') },
  {
    path: '/reward/:rewardNo',
    name: 'reward-detail',
    component: () => import('../views/RewardDetailView.vue'),
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('../views/CartView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('../views/CheckoutView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/messages',
    name: 'messages',
    component: () => import('../views/MessagesView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/messages/:id',
    name: 'message-detail',
    component: () => import('../views/MessageDetailView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('../views/admin/AdminLoginView.vue'),
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('../views/admin/AdminDashboardView.vue'),
  },
  {
    path: '/admin/tasks',
    name: 'admin-tasks',
    component: () => import('../views/admin/AdminTasksView.vue'),
  },
  {
    path: '/admin/submissions',
    name: 'admin-submissions',
    component: () => import('../views/admin/AdminSubmissionsView.vue'),
  },
  {
    path: '/admin/rewards',
    name: 'admin-rewards',
    component: () => import('../views/admin/AdminRewardsView.vue'),
  },
  {
    path: '/admin/pools',
    name: 'admin-pools',
    component: () => import('../views/admin/AdminPoolsView.vue'),
  },
  {
    path: '/admin/messages/send',
    name: 'admin-messages',
    component: () => import('../views/admin/AdminMessagesView.vue'),
  },
  {
    path: '/admin/orders',
    name: 'admin-orders',
    component: () => import('../views/admin/AdminOrdersView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  if (!authStore.user && !authStore.loading) {
    await authStore.init()
  }
  if (to.meta.requiresAuth && !authStore.user) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  return true
})

export default router
