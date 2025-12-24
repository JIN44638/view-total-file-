<template>
  <div>
    <h2>나이 선택</h2>
    <br />
    <label>
      <select v-model="age">
        <!-- disabled선택 안되게한다 -->
        <option value="0" disabled>나이를 선택하세요 ---</option>
        <option value="5">5살</option>
        <option value="10">10살</option>
        <option value="15">15살</option>
        <option value="18">18살</option>
        <option value="20">20살</option>
        <option value="25">25살</option>
      </select>
    </label>
    <!-- 조건에 따라 나이 표시 -->
    <p v-if="age >= 20">🍺성인입니다.</p>
    <p v-else-if="age >= 13">🍟청소년 입니다.</p>
    <p v-else>🍼어린이 입니다.</p>
  </div>
</template>
<script setup>
import { ref } from "vue";
//  ref(5)=5를 하면 select 박스에 숫자 맞는 5살이 처음에 나온다
const age = ref(0);
</script>
<style scoped></style>
