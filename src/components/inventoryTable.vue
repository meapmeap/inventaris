<script setup lang="ts">
    import { getInventory } from '../domains/store.ts';
    import { useRouter } from 'vue-router';

    const router = useRouter()
    const inventory = getInventory

    const editCurrent = (id: number): void => {router.push(`/edit/${id}`)}
</script>

<template>
    <table>
        <thead>
            <tr>
                <th>product</th>
                <th>aantal aanwezig</th>
                <th>vereiste aantal</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="product in inventory" :key="product.id">
                <td>{{ product.name }}</td>
                <td><input type="number" v-model.number="product.actualAmount" /></td>
                <td>{{ product.minimumAmount }}</td>
                <td><button @click="editCurrent(product.id)">edit</button></td>
            </tr>
        </tbody>
    </table>
</template>