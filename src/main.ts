import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { UserService } from './core/services/user.ts'
import { AUTH_SERVICE_TOKEN, USER_SERVICE_TOKEN } from './token.ts'
import { AuthService } from './core/services/auth.ts'
import { createPinia } from 'pinia'
import './interceptor.ts'
import { piniaLogger } from './store/plugins/logger.ts'
import { piniaPersist } from './store/plugins/persist.ts'
import { FormSchemaPlugin } from './plugins/index.ts'
import { lazyDirective } from './directives/lazy.ts'

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaLogger({
    max: 10
}))
pinia.use(piniaPersist({
    include: ['user']
}))

app.use(router)
app.use(pinia)
app.use(FormSchemaPlugin)
app.provide(USER_SERVICE_TOKEN, new UserService())
app.provide(AUTH_SERVICE_TOKEN, new AuthService())
app.directive('lazy', lazyDirective)

app.mount('#app')
