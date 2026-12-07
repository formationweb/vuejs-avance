import { inject, ref } from "vue";
import { AUTH_SERVICE_TOKEN } from "../token";
import type { AuthService } from "../core/services/auth";

export function useAuth() {
    const email = ref('')
    const password = ref('')
    const token = ref<null | string>('')
    const authService = inject<AuthService>(AUTH_SERVICE_TOKEN)

    async function login() {
        const res = await authService?.login({
            email: email.value,
            password: password.value
        })
        token.value = res?.token ?? null
    }

    return {
        email, 
        password,
        token,
        login
    }
}