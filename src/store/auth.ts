import { defineStore } from "pinia";
import { computed, ref } from "vue";

const AUTH_KEY = 'vuejs'

export const useAuthStore = defineStore('auth', () => {
    const token = ref<null | string>(localStorage.getItem(AUTH_KEY)) // state

    const isConnected = computed(() => !!token.value)

    function setToken(value: string) { // action
        token.value = value // mutate
        localStorage.setItem(AUTH_KEY, token.value)
    }

    return {
        token,
        isConnected,
        setToken
    }
})