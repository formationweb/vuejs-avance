import type { PiniaPluginContext } from "pinia";
import { ref, type Ref } from "vue";

interface History {
  type: string;
  storeId: string;
  date: Date;
}

declare module "pinia" {
  interface PiniaCustomProperties {
    $history: Ref<History[]>;
    $clearHistory: () => void;
  }
}

export function piniaLogger(options: { max: number }) {
    return function({ store }: PiniaPluginContext) {
        const history: Ref<History[]> = ref([])
        
        store.$subscribe(({ type, storeId }, state) => {
            history.value.push({
                type,
                storeId,
                date: new Date()
            })
            if (history.value.length > options.max) {
                history.value.shift()
            }
            console.log(`${type}: ${storeId}`)
            console.log({ ...state })
        })

        store.$onAction(({ name, args, store, after, onError }) => {
           const startTime = Date.now()
           console.log(`${store.$id}: ${name} action started`, args)

           after((result) => {
             const deltaTime = Date.now() - startTime
             console.log(`${store.$id}: ${name} action completed in ${deltaTime}ms`, result)
           })

           onError((err) => {
             console.log(`${store.$id}: ${name} failed`, err)
           })
        })

        return {
            $history: history,
            $clearHistory: () => {
                history.value.length = 0
                console.log(`${store.$id} history cleared`)
            }
        }
    }
}