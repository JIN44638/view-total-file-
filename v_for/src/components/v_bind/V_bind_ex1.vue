<template>
  <div>
    <h2>v-bind 시작</h2>
    <!-- v-bind린? html속성의 변수(or 데이터)를 연결해주는도구(=묶어준다) -->
    <!-- <img src="" alt=""> -->
    <img :src="img" alt="이미지" />
    <img :src="img1" alt="이미지1" />
  </div>
</template>
<script setup>
import { ref } from "vue";
// 이미지 주소를 변수에 저장해놓고 쓰겠다
const img = ref("https://picsum.photos/id/1020/200/150");
const img1 = ref("https://picsum.photos/id/1021/200/150")
</script>
<style scoped></style>
