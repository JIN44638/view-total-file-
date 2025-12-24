<template>
    <p>이름 : {{user.name}} , 나이 : {{ user.age }} 살   </p>
    <button @click="user.age++">나이증가</button>
    <button @click="changeName">이름변경</button>
</template>
<script setup>
// reactive함수 없어서 import 해야함 연결됨
import { reactive } from 'vue';
const user = reactive({
    name : "홍길동",
    age : 20,
})
console.log(user.name);
function changeName(){
    if(user.name === "홍길동"){
        user.name = "park"
    }else{
        user.name = "홍길동"
    }
}
</script>
<style scoped></style>