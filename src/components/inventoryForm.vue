<script setup lang="ts">
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    import type { Product } from '../domains/store.ts'

    const props = defineProps<{product?: Product}>()
    const router = useRouter()
    const emit = defineEmits<{(emitEvent: 'savedProduct', product: Product): void}>()
    
    const tempProduct = ref<Product>({
        id: props.product?.id ?? 0,
        name: props.product?.name ?? '',
        actualAmount: props.product?.actualAmount ?? 0,
        minimumAmount: props.product?.minimumAmount ?? 0
    })

    const saveProduct = (): void =>{
        emit('savedProduct', { ...tempProduct.value })
    }

    const cancelEdit = (): void =>{
        router.push('/')
    }
</script>

<template>
    <input v-model="tempProduct.name" placeholder="naam van het product" /><br>
    <input type="number" v-model.number="tempProduct.actualAmount" placeholder="hoeveelheid in inventaris" /><br>
    <input type="number" v-model.number="tempProduct.minimumAmount" placeholder="vereiste hoeveelheid"/><br>
    <button @click="saveProduct">Apply</button><br>
    <button @click="cancelEdit">Cancel</button>
</template>