<template>
    <FormRenderer />
    <!-- <form @submit.prevent="login">
        <label>Email</label>
        <input type="text" v-model="form.email" test-input-email>

        <label>Mot de passe</label>
        <input type="password" v-model="form.password" test-input-password>

        <button>Se connecter</button>
    </form> -->
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAuth } from '../composables/useAuth';
import { useAuthStore } from '../store/auth';

const authStore = useAuthStore()
const { token } = storeToRefs(authStore)
const { form, login } = useAuth()
</script>