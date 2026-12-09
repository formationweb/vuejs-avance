<template>
    <h1>Articles</h1>
    <GoogleMap />
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue';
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
</script>
