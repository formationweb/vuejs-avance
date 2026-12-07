import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { UserService } from './core/services/user.ts'
import { USER_SERVICE_TOKEN } from './token.ts'

const app = createApp(App)

app.use(router)
app.provide(USER_SERVICE_TOKEN, new UserService())

app.mount('#app')
