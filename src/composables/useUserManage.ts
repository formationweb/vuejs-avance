import { inject, ref } from "vue"
import type { User } from "../core/interfaces/user"
import type { UserService } from "../core/services/user"
import { USER_SERVICE_TOKEN } from "../token"
import { useUserStore } from "../store/user"
import { storeToRefs } from "pinia"

export function useUserManage() {
    const userStore = useUserStore()
    const { usersFiltered } = storeToRefs(userStore)
    const loading = ref(false)
    const error = ref<null | string>(null)
    const userService = inject<UserService>(USER_SERVICE_TOKEN)

    async function getAllUsers() {
        try {
            loading.value = true
            const users = await userService?.getAll() ?? []
            userStore.setUsers(users)
        }
        catch (err: any) {
            error.value = err.message
        }
        finally {
            loading.value = false
        }
    }

    return {
        users: usersFiltered,
        loading,
        error,
        getAllUsers
    }
}