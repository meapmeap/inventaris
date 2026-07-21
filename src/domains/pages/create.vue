<script setup>
    import { addToInventory } from '../store.js'
    import inventoryForm from '@/components/inventoryForm.vue';
    import { useRouter } from 'vue-router';

    const router = useRouter()

    const toevoegen = product => {
        addToInventory(product)
        router.push('/')
    }
</script>

<template>
    <inventoryForm @savedProduct="toevoegen" />
</template>