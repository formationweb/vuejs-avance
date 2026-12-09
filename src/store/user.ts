import { defineStore } from "pinia";
import type { User } from "../core/interfaces/user";
import { computed, ref, shallowRef } from "vue";

export const useUserStore = defineStore('user', () => {
     const users = shallowRef<User[]>([])
     const nameSearch = ref('')

     const usersFiltered = computed(() => {
      return users.value.filter(user => user.name.includes(nameSearch.value))
     })

     function setUsers(value: User[]) {
         users.value = value
     }

     function setNameSearch(value: string) {
         nameSearch.value = value
     }
     
     return {
        users,
        usersFiltered,
        nameSearch,
        setUsers,
        setNameSearch
     }
})