import { inject, reactive, ref } from "vue";
import { AUTH_SERVICE_TOKEN } from "../token";
import type { AuthService } from "../core/services/auth";
import { useAuthStore } from "../store/auth";

export function useAuth() {
    const authStore = useAuthStore()

    const form = reactive({
        email: '',
        password: ''
    })
    
    const authService = inject<AuthService>(AUTH_SERVICE_TOKEN)

    async function login() {
        const res = await authService?.login({ ...form })
        if (res) authStore.setToken(res.token)
    }

    return {
        form,
        login
    }
}