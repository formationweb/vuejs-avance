import type { PiniaPluginContext } from "pinia";

interface PersistOptions {
    prefix?: string
    include?: string[]
    storage?: Storage
}

declare module "pinia" {
  interface PiniaCustomProperties {
    $clearPersistedState: () => void;
    $isPersisted: boolean
  }
}


export function piniaPersist(options: PersistOptions) {
    return function ({ store }: PiniaPluginContext) {
        const {
            prefix = 'pinia-',
            include = [],
            storage = localStorage
        } = options

        if (include.length > 0 && !include.includes(store.$id)) {
            return {
                 $isPersisted: false
            }
        }

        const storageKey = prefix + store.$id
        const persistedState = storage.getItem(storageKey)

        if (persistedState) {
            store.$patch(JSON.parse(persistedState))
        }

        store.$subscribe((_, state) => {
            storage.setItem(storageKey, JSON.stringify(state))
        })

        return {
            $clearPersistedState: () => {
                storage.removeItem(storageKey)
            },
            $isPersisted: true
        }
    }
}