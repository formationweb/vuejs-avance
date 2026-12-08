<template>
    <h1>Navbar</h1>
    <input type="text">
    <button>Rechercher un utilisateur</button>
    <button @click="router.push({ name: 'loginPage' })">Connexion</button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter()
</script>