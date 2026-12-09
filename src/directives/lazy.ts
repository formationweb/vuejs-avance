import type { Directive } from "vue";

const observers = new Map()

export const lazyDirective: Directive<HTMLImageElement, string> = {
    mounted(el, binding) {
        const observer = new IntersectionObserver(([ entry ]) => {
            if (entry?.isIntersecting) {
                el.src = binding.value
                observer.disconnect()
            }
        })
        observer.observe(el)
        observers.set(el, observer)
    },
    updated(el, binding) {
        el.src = binding.value
    },
    unmounted(el) {
        observers.get(el)?.disconnect()
        observers.delete(el)
    }
}