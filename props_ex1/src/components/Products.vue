<template>
  <div class="card">
   <p>연락처 : {{ tel }}</p>
   <p>주소 : {{ address }}</p>
  </div>
</template>
<script setup>
const props = defineProps(["address" , "tel"])
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 16px;
  margin: 10px auto;
  width: 200px;
  text-align: center;
  background: #f9f9f9;
}
.card:hover {
  background: #e8f0fe;
}
</style>
