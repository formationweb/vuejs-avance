import { defineStore } from "pinia";
import type { User } from "../core/interfaces/user";
import { ref } from "vue";

export const useUserStore = defineStore('user', () => {
     const users = ref<User[]>([])

     function setUsers(value: User[]) {
        users.value = value
     }
     
     return {
        users,
        setUsers
     }
})