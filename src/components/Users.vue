<template>
    <h1>{{ title }}</h1>
    <div v-if="loading">
        Chargement
    </div>
    <article test-user v-else>
        <div v-if="error">
            {{ error }}
        </div>
        <div v-for="user in users" :key="user.id">
            <h2>{{ user.name }}</h2>
            <p>{{ user.email }}</p>
        </div>
    </article>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useUserManage } from '../composables/useUserManage';

const title = ref('Mon App')
const { getAllUsers, users, loading, error }  = useUserManage()

getAllUsers()
</script>