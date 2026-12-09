import { createRouter, createWebHistory } from 'vue-router'
import Users from '../components/Users.vue'
import Login from '../pages/Login.vue'
import { useAuthStore } from '../store/auth.ts'
import Main from '../layouts/Main.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    component: Main,
    meta: {
      requiredAuth: true,
      transitionType: 'fade'
    },
    children: [
      {
        path: '',
        name: 'homePage',
        component: Users
      }
    ]
  }, {
    path: '/login',
    component: Login,
    name: 'loginPage'
  }, {
    path: '/articles',
    component: import('../pages/Articles.vue'),
    name: 'articlePage'
  }],
})

router.beforeEach((to, from) => {
   const authStore = useAuthStore()
   if (!authStore.isConnected && to.meta.requiredAuth) {
     return { name: 'loginPage' }
   }
})

export default router
