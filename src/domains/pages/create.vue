<script setup lang="ts">
    import { addToInventory } from '../store.ts'
    import inventoryForm from '@/components/inventoryForm.vue';
    import { useRouter } from 'vue-router';
    import type { Product } from '../store.ts'

    const router = useRouter()

    const toevoegen = (product: Product): void => {
        addToInventory(product)
        router.push('/')
    }
</script>

<template>
    <inventoryForm @savedProduct="toevoegen" />
</template>