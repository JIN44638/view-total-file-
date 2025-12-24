<template>
  <!-- <p>{{ count }}</p> -->
  <p>{{ message }}</p>

  <button @click="changeMessage">글자 바꾸기</button>

  <!-- 버튼 눌러서 숫자 더해지게 -->
  <!-- @=이벤트 역할 /count++ 변수 count 를 ++더해라/ --빼라 -->
  <!-- <button @click="count++">눌러봐+ {{ count }} </button> -->
  <!-- 위 아래 같은값 -->
  <button @click="increase">눌러봐+ {{ count }}</button>

  <!-- <button @click="count1--">눌러봐- {{ count1 }}</button> -->
  <!-- 위 아래 같은값 -->
  <button @click="increase1">눌러봐- {{ count1 }}</button>
  <hr>
    <p>{{ message1 }}</p>
      <button @click="changeMessage1">이름변경</button>
</template>
<script setup>
// vue로 ref 끌어오겠다 불러오는것 있어야 적용됨
import { ref } from "vue";
// ref() - 반응형 변수
// ref(0) = vue가 값(0)을 기억하고 그값이 바뀌면 화면도 자동으로 바뀜
const count = ref(0);
const count1 = ref(0);
const message = ref("안녕 반가워");
const message1 = ref("Hello");
// 더하기기능 함수
function increase() {
  // count만 쓰면 안됨.값을 적용해야해서 value넣어야 실행됨
  count.value++;
}
// 빼기 기능 함수
function increase1() {
  count1.value--;
}
// 글자 바꾸기 함수
function changeMessage() {
  // message.value = "만나서 반가워!😘"
  // 토글사용시
  if (message.value === "안녕 반가워") {
    message.value = "만나서 반가워!😘";
  } else {
    message.value = "안녕 반가워";
  }
}
// 이름변경
function changeMessage1(){
    // message1.value = "Goodbye"
      if (message1.value === "Hello") {
    message1.value = "Goodbye";
  } else {
    message1.value = "Hello";
  }
}
</script>

<style scoped></style>
