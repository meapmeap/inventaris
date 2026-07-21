<script setup>
    import { getInventory } from '../store';
    import InventoryTable from '../../components/inventoryTable.vue'
</script>

<template>
    <inventoryTable :producten="getInventory" />
</template>