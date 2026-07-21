<script setup>
  import { RouterView } from 'vue-router';
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink><br>
    <RouterLink to="/create">Voeg toe</RouterLink><br>
    <RouterLink to="/order">Bestel</RouterLink><br>
  </nav>
  <RouterView />
</template>