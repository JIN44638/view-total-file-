<template>
  <div>
    <h2>버튼 색상 바꾸기</h2>
    <!-- v-bind=style 변경하기 -->
    <button :style="{ backgroundColor: btnColor, color: btnColor_W, padding: '10px' }" 
    @click="changeColor">
      {{ btnText }}
    </button>
  </div>
</template>
<script setup>
import { ref } from "vue";

// 버튼 변수
const btnColor = ref("blue");
const btnColor_W = ref("white");
const btnText = ref("클릭하세요");
// 버튼 클릭시 색 변경 함수 만들기
const changeColor = () => {
    // console.log("click");
    const colors = ["red", "green", "orange", "purple", "pink"]
    // colors가 배열이라[]로 해야 색상 넣을수 있음 colors[0]하면 첫번째 red 변경됨
    // btnColor.value = colors[0]
    // 배열[]안 색상 랜덤으로 넣어야함(콘솔에서 랜덤되는거 확인)
    // console.log(colors[Math.floor(Math.random() *colors.length)]);
    btnColor.value = colors[Math.floor(Math.random() *colors.length)]
    
};
</script>
<style scoped></style>
