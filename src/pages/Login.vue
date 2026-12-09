<template>
    <FormRenderer :schema="loginFormSchema" @submitSuccess="login">
         <button>Se connecter</button>
    </FormRenderer>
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

const loginFormSchema = {
    fields: [
        { name: "email", type: "text", label: "Adresse email", placeholder: "...", rules: "required|email" },
        { name: "password", type: "password", label: "Mot de passe", placeholder: "...", rules: "required|min:2" }
    ]
}

const authStore = useAuthStore()
const { token } = storeToRefs(authStore)
const { login } = useAuth()
</script>