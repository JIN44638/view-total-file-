
<template>
  <div class="wrap">
 <!-- ref() -->
  <h2>ref() - 반응형 변수</h2>
  <Ref_ex/>
  <hr>
   <h2>reactive() - 반응형 객체</h2>
   <Reactive_ex/>
  </div>
</template>
<script setup>
import Reactive_ex from './components/Reactive_ex.vue';
import Ref_ex from './components/Ref_ex.vue';

</script>

<style scoped></style>
