<script setup>
    import inventoryForm from '../../components/inventoryForm.vue';
    import { editInventory, getProductById } from '../store';
    import { useRoute, useRouter } from 'vue-router'

    const route = useRoute()
    const router = useRouter()

    const product = getProductById(route.params.id)

    const editProduct = product => {
        editInventory(product)
        router.push('/')
    }
</script>

<template>
    <inventoryForm :product="product" @savedProduct="editProduct" />
</template>