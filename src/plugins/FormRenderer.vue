<template>
    <form @submit.prevent="handleSubmit">
        <div v-for="field in schema.fields" :key="field.name">
            <component :is="fieldRegistry[field.type]" v-bind="field" v-model="form[field.name]" />
            <div v-show="errors[field.name]">
                {{ errors[field.name] }}
            </div>
        </div>
        <slot>
            <button>Soumettre</button>
        </slot>
    </form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import Text from './fields/Text.vue';
import { fieldRegistry } from './fields/registry.ts';
import { useSchemaForm, type FieldSchema, type Schema } from './useSchemaForm.ts';

const props = defineProps<{
    schema: Schema<readonly FieldSchema[]>
}>()

const emits = defineEmits<{
    submitSuccess: [any]
}>()

const { form, submit, errors } = useSchemaForm(props.schema)

const handleSubmit = () => {
    submit((values: any) => {
        emits('submitSuccess', values)
    })
}
</script>