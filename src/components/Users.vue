<template>
    <h1>{{ title }}</h1>
    <div v-if="loading">
        Chargement
    </div>
    <div v-else>
        <div v-if="error">
            {{ error }}
        </div>
        <UserCard v-for="user in users" :user="user" />
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useUserManage } from '../composables/useUserManage';
import UserCard from './UserCard.vue';

const title = ref('Mon App')
const { getAllUsers, users, loading, error }  = useUserManage()

getAllUsers()
</script>