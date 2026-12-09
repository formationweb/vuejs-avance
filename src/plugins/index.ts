import type { App } from "vue";
import FormRenderer from "./FormRenderer.vue";

export const FormSchemaPlugin = {
    install(app: App) {
        app.component('FormRenderer', FormRenderer)
    }
}