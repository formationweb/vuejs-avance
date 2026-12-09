<template>
    
    <Opacity color="black" :opacity="0.5" @change="console.log" />
    <div v-if="loading">
        Chargement
    </div>
    <div v-else>
        <div v-if="error">
            {{ error }}
        </div>
        <!-- <UserCard v-for="user in users" :user="user">
           
           <template #myFooter="{ active, user }">
                 <footer>
                    L'utilisateur {{ user.name }} est {{ active }}
                 </footer>
           </template>
        </UserCard> -->
        <Datatable :columns="[{
            key: 'name',
            label: 'Nom'
        }, {
            key: 'email',
            label: 'Email'
        }, {
            key: 'actions',
            label: 'Action'
        }]" :items="users">
            <template #email="{ item }">
                <strong>{{ item.email }}</strong>
            </template>
            <!-- Personnalisation de l'affichage des actions -->
            <template #actions="{ item, index }">
                <button>Edit</button>
                <button>Delete</button>
            </template>
        </Datatable>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useUserManage } from '../composables/useUserManage';
import UserCard from './UserCard.vue';
import Opacity from '../atomics/Opacity.vue';
import Datatable from './Datatable.vue';

const title = ref('Mon App')
const { getAllUsers, users, loading, error }  = useUserManage()

getAllUsers()
</script>