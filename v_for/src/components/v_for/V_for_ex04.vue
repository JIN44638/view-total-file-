<template>
  <div>
    <h2>⭐ 반복</h2>
    <!-- 별 5개 출력이라 숫자로 5 변수n 사용 -->
    <span v-for="n in 5" :key="n">⭐</span>
    <div class="stars">
      <h3>⭐별 반쪽 예제</h3>
      <!-- 1.꽉 찬 별 4개 만들기  -->
      <span v-for="n in 4" :key="n" class="star full">★</span>
      <!-- 2. 빈별 1개 추가-->
      <span class="star half">★</span>
    </div>
  </div>
</template>
<script setup></script>

<style scoped>
.star {
  font-size: 24px;
  color: lightgray;
}
.full {
  color: gold;
}

.half {
  position: relative;
  display: inline-block;
  color: lightgray;
}
.half::before {
  content: "★";
  position: absolute;
  left: 0;
  /* 절반만 색깔 나오게 칠하기 */
  width: 50%;
  overflow: hidden;
  color: gold;
}
</style>
