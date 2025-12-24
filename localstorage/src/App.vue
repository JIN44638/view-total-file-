<template>
  <div>
    <Header_w/>
    <RouterView/>
  </div>
</template>
<script setup>
import { RouterView } from 'vue-router';
import Header_w from './components/Header_w.vue';

</script>

<style scoped></style>
