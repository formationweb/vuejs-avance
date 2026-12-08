import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore('auth', () => {
    const token = ref<null | string>('') // state

    function setToken(value: string) { // action
        token.value = value // mutate
    }

    return {
        token,
        setToken
    }
})