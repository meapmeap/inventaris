import { ref, computed } from "vue";

const inventory = ref([
    {id: 0, aantal: 0},
    {id: 1, aantal: 0},
    {id: 2, aantal: 0},
    {id: 3, aantal: 0}
]);

export const getInventory = computed(() => inventory.value);
//export other functions here