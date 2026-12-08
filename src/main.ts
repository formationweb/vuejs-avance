import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { UserService } from './core/services/user.ts'
import { AUTH_SERVICE_TOKEN, USER_SERVICE_TOKEN } from './token.ts'
import { AuthService } from './core/services/auth.ts'
import { createPinia } from 'pinia'
import './interceptor.ts'

const app = createApp(App)

app.use(router)
app.use(createPinia())
app.provide(USER_SERVICE_TOKEN, new UserService())
app.provide(AUTH_SERVICE_TOKEN, new AuthService())

app.mount('#app')
