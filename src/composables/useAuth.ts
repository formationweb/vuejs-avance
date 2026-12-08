import { inject, reactive, ref } from "vue";
import { AUTH_SERVICE_TOKEN } from "../token";
import type { AuthService } from "../core/services/auth";

export function useAuth() {
    const form = reactive({
        email: '',
        password: ''
    })
    const token = ref<null | string>('')
    const authService = inject<AuthService>(AUTH_SERVICE_TOKEN)

    async function login() {
        const res = await authService?.login({ ...form })
        token.value = res?.token ?? null
    }

    return {
        form,
        token,
        login
    }
}