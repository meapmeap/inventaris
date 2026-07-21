<script setup>
    import { getInventory } from '../store';
    import InventoryTable from '../../components/inventoryTable.vue'

    const producten = getInventory;
</script>

<template>
    <inventoryTable :producten="producten" />
</template>