<template>
    <h1>Navbar</h1>
    <input type="text" v-model="firstName">
    <button @click="search">Rechercher un utilisateur</button>
    <button @click="router.push({ name: 'loginPage' })">Connexion</button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useUserStore } from '../store/user';
import { getCurrentInstance, ref, watchEffect } from 'vue';

const router = useRouter()
const userStore = useUserStore()
const firstName = ref('')
const instance = getCurrentInstance()

function search() {
    userStore.setNameSearch(firstName.value)
}
</script>