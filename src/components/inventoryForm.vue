<script setup lang="ts">
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    import type { PreIdProduct, Product } from '../domains/store.ts'

    const props = defineProps<{product?: Product}>()
    const router = useRouter()
    const emit = defineEmits<{
        (event: 'createProduct', product: PreIdProduct): void
        (event: 'editProduct', product: Product): void
    }>()
    
    const tempProduct = ref<PreIdProduct>({
        name: props.product?.name ?? '',
        actualAmount: props.product?.actualAmount ?? 0,
        minimumAmount: props.product?.minimumAmount ?? 0
    })

    const saveProduct = (): void =>{
        if(props.product){
            emit('editProduct', {id: props.product!.id, ...tempProduct.value})
        } else{
            emit('createProduct', {...tempProduct.value})
        }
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