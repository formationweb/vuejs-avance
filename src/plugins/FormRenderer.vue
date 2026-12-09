<template>
    <form @submit.prevent="submit">
        <Text v-bind="textAttrs" v-model="textValue" />
    </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Text from './fields/Text.vue';

const textAttrs = {
    label: 'email',
    placeholder: 'mettez votre email'
}

const textValue = ref('')

function submit() {
    
}
</script>