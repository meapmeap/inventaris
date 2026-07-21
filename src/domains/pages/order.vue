<script setup>
    import { calcOrder } from '../store.js'

    const order = calcOrder
</script>

<template>
    <h2>Deze producten moeten worden besteld</h2><br>
    <table>
        <thead>
            <tr>
                <th>product</th>
                <th>aantal aanwezig</th>
                <th>vereiste aantal</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="product in order" :key="product.id">
                <td>{{ product.name }}</td>
                <td>{{ product.actualAmount }}</td>
                <td>{{ product.minimumAmount }}</td>
            </tr>
        </tbody>
    </table>
</template>