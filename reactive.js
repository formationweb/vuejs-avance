

function reactive(defaultObj) {
    return new Proxy(defaultObj, {
        get(obj, prop) {
            return obj[prop]
        },
        set(obj, prop, value) {
            obj[prop] = value
            return true
        }
    })
}

const user = reactive({
    name: 'ana',
    age: 12
})

user.name = 'ben'