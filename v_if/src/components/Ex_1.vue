<template>
  <div>
    <h2>v-if 란</h2>
    <!-- 조건 -->
    <p v-if="isLogin">✅로그인 했어요!</p>
    <p v-else>❌아직 로그인 안 했어요!</p>
    <!-- 버튼으로 값 변경 -->
     <!-- "isLogin = !isLogin" 반대(부정)가 담김(토글형) -->
     <button @click="isLogin = !isLogin">로그인 / 로그아웃</button>
  </div>
</template>
<script setup>
import { ref } from 'vue';
// ref(true참)=(로그인됐어요)가 나옴
// ref(false거짓)=v-else(로그인안됐어요)가 나옴
const isLogin = ref(true)
</script>
<style scoped></style>
