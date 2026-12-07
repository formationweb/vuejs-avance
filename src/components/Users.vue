<template>
    <div v-if="loading">
        Chargement
    </div>
    <div v-else>
        <div v-if="error">
            {{ error }}
        </div>
        <div v-for="user in users" :key="user.id">
            <h2>{{ user.name }}</h2>
            <p>{{ user.email }}</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useUserManage } from '../composables/useUserManage';

const { getAllUsers, users, loading, error }  = useUserManage()

getAllUsers()
</script>