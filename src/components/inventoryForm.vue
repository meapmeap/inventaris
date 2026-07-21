<script setup>
    import { ref, computed} from 'vue';
    import { useRoute, useRouter } from 'vue-router';

    const route = useRoute()
    const router = useRouter()

    const emit = defineEmits(['savedProduct'])
    const props = defineProps({ product: Object })
    const tempProduct = ref({...props.product})

    const saveProduct = () =>{
        emit('savedProduct', { ...tempProduct.value })
    }

    const cancelEdit = () =>{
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