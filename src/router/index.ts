import { createRouter, createWebHistory } from 'vue-router'
import Users from '../components/Users.vue'
import Login from '../pages/Login.vue'
import { useAuthStore } from '../store/auth.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '',
    component: Users,
    meta: {
      requiredAuth: true
    },
    name: 'homePage'
  }, {
    path: '/login',
    component: Login,
    name: 'loginPage'
  }],
})

router.beforeEach((to, from) => {
   const authStore = useAuthStore()
   if (!authStore.isConnected && to.meta.requiredAuth) {
     return { name: 'loginPage' }
   }
})

export default router
