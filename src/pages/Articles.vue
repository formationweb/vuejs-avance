<template>
    <h1>Articles</h1>
    <img v-lazy="'https://picsum.photos/id/237/200/200'" />
    <div v-once>
        {{ content }}
    </div>
    <GoogleMap />
</template>

<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue';
import ErrorComponent from '../components/ErrorComponent.vue';

const GoogleMap = defineAsyncComponent({
    loader: () => import('../components/GoogleMap.vue'),
    errorComponent: ErrorComponent,
    onError(err, retry, fail, attempts) {
        console.log(err)
        if (attempts <= 3) {
            retry()
        }
        else {
            fail()
        }
    }
})

const content = ref('')
</script>
