import { ref, computed } from "vue";
import type { ComputedRef } from "vue";

export interface PreIdProduct {
    id?: number,
    name: string,
    actualAmount: number,
    minimumAmount: number
}

export interface Product  {
    id: number,
    name: string,
    actualAmount: number,
    minimumAmount: number
}

const inventory = ref<Product[]>([
    {id: 0, name: 'steen', actualAmount: 50, minimumAmount: 20},
    {id: 1, name: 'vliegtuig', actualAmount: 9, minimumAmount: 2},
    {id: 2, name: 'fiets', actualAmount: 4, minimumAmount: 5},
    {id: 3, name: 'aansteker', actualAmount: 200, minimumAmount: 100},
    {id: 4, name: 'verlengsnoer', actualAmount: 3, minimumAmount: 25},
    {id: 5, name: 'glas', actualAmount: 35, minimumAmount: 30},
    {id: 6, name: 'dinkie', actualAmount: 9, minimumAmount: 2}
]);

export const getInventory = computed<Product[]>(() => inventory.value);

export const getProductById = (id: number): ComputedRef<Product | undefined> => {
    return computed(() =>
        inventory.value.find(product => product.id === id)
    )
}

export const addToInventory = (product: PreIdProduct): void => {
    const tempID = Math.max(...inventory.value.map(product => product.id), -1) + 1;
    inventory.value.push({...product, id: tempID});
}

export const editInventory = (product: Product): void => {
    const tempID = inventory.value.findIndex(item => item.id === product.id)
    inventory.value[tempID] = product
}

export const calcOrder = computed<Product[]>(() => {
    return inventory.value.filter(product => {
        return product.actualAmount < product.minimumAmount
    })
})