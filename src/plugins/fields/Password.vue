<template>
    <label for="text">{{ label }}</label>
    <input type="password" :placeholder id="text" v-model="model">
</template>

<script setup lang="ts">
const model = defineModel<string | null>()

defineProps<{
    label: string
    placeholder: string
}>()
</script>