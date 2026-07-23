<script setup lang="ts">
    import inventoryForm from '../../components/inventoryForm.vue';
    import { editInventory, getProductById } from '../store.ts';
    import { useRoute, useRouter } from 'vue-router'
    import type { Product } from '../store.ts'

    const route = useRoute()
    const router = useRouter()
    const product = getProductById(Number(route.params.id))

    const editProduct = (product: Product): void => {
        editInventory(product)
        router.push('/')
    }
</script>

<template>
    <inventoryForm :product="product" @savedProduct="editProduct" />
</template>