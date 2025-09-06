import Vue from 'vue'
import VueRouter from 'vue-router'
import Login from '../views/Login.vue'
import Home from '../views/Home.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 路由守卫 - 检查登录状态
router.beforeEach((to, from, next) => {
  // 导入认证服务检查登录状态
  import('@/services').then(({ authService }) => {
    const isAuthenticated = authService.isLoggedIn();
    
    if (to.meta.requiresAuth && !isAuthenticated) {
      // 需要认证但未登录，重定向到登录页
      next('/')
    } else if (to.path === '/' && isAuthenticated) {
      // 已登录用户访问登录页，重定向到首页
      next('/home')
    } else {
      next()
    }
  }).catch(() => {
    // 如果导入失败，使用默认行为
    next()
  });
})

export default router 