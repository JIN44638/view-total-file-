<template>
    <div>
        <h2>href 링크 변경(url 주소변경)</h2>
        <a :href="linkUrl" target="_blank">네이버 이동</a>
        <button @click="changeLink">다음으로 이동</button>
    </div>
</template>
<script setup>
import { ref } from 'vue';
const linkUrl = ref("https://www.naver.com")
const changeLink = ()=>{
    linkUrl.value = "https://www.daum.net"
}
</script>
<style scoped></style>