<template>
  <div>
    <!-- localStorage 로컬스토리지 -->
    <div class="box">
      <h2>짐보관 예약</h2>
      <input v-model="name" type="text" placeholder="이름을 입력하세요" /> <br />
      <button @click="saveName">🎆저장하기</button>
      <button @click="loadName">🎫불러오기</button>
      <button @click="clearName">🗑지우기</button>
      <p>저장된 이름 : {{ savedName }}</p>
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";

const name = ref("");
// 저장된 이름 보여주기
const savedName = ref("");
// 저장하기 setItem(key, value)
const saveName = () => {
  localStorage.setItem("customerName", name.value);
  alert("이름이 저장되었다.");
  savedName.value = name.value; //저장후 화면 반영
};
// 불러오기(로컬에 저장된 이름없으면 이름 없다고 문구 뜸)
const loadName = () => {
  const getName = localStorage.getItem("customerName");
  console.log(getName);
  savedName.value = getName ? getName : "저장된 이름 없다";
};
// 지우기
const clearName = ()=>{
    localStorage.removeItem("customerName")
    savedName.value = ""    //빈문자열 만들어서 지워지게 만들어짐
    alert("저장된 이름 지워졌다.")
}
// 페이지 열릴때 자동으로 불러오기
onMounted(()=>{
    const getName = localStorage.getItem("customerName")
    // if(getName){
    //     savedName.value = getName
    // }else{
    //      savedName.value = "저장된 이름이 없어..."
    // }
    // 위의 if문 쓰거나 밑에 loadName() 호출하면 같은결과값(=로컬에 저장된값 자동으로 불러와짐)
    loadName()
})
</script>

<style scoped></style>
