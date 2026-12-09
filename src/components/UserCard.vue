<template>
    <article  :key="user.id">
        <slot name="myHeader"></slot>
        <h2>{{ user.name }}</h2>
        <p>{{ user.email }}</p>
        <button>Supprimer</button>
        <slot name="myFooter" :active="isActive" :user="user"></slot>
        <input type="checkbox" v-model="isActive">
        <hr />
    </article>
</template>

<script setup lang="ts">
import { ref, type Ref } from 'vue';
import type { User } from '../core/interfaces/user';

defineProps<{
    user: User
}>()

const slots = defineSlots<{
    myFooter: (props: { active: boolean, user: User }) => void
    myHeader: () => void
}>()

const isActive = ref(false)
</script>