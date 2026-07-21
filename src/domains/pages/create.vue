<script setup>
    import { addToInventory, getInventory } from '../store.js'
    import inventoryForm from '@/components/inventoryForm.vue';
    import { useRoute, useRouter } from 'vue-router';

    const route = useRoute()
    const router = useRouter()
    const producten = getInventory;

    const toevoegen = product => {
        addToInventory(product)
        router.push('/')
    }
</script>

<template>
    <inventoryForm @savedProduct="toevoegen" />
</template>