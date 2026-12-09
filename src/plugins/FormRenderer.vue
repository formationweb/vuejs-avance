<template>
    <form @submit.prevent="submit">
        <div v-for="field in schema.fields" :key="field.name">
            <component :is="fieldRegistry[field.type]" v-bind="field" v-model="form[field.name]" />
        </div>
        <button>Soumettre</button>
    </form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import Text from './fields/Text.vue';
import { fieldRegistry } from './fields/registry.ts';

const props = defineProps<{
    schema: any
}>()


const form = reactive<any>({
    email: '',
    password: ''
})

function submit() {
    console.log({ ...form })
}
</script>