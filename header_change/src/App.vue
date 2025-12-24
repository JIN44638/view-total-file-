<template>
  <div>
    <!-- 헤더 -->
       <!-- isDarkHeader- 리뷰,예약페이지에서 헤더 변경하기위해 설정 -->
    <Header_w :isDark="isDarkHeader"  />
    <!-- 페이지 내용 -->
    <router-view></router-view>
    <QuickTop />
  </div>
</template>
<script setup>
import { computed } from "vue";
import Header_w from "./components/Header_w.vue";
import QuickTop from "./components/QuickTop.vue";
import { useRoute } from "vue-router";
// index.js에서 name 값으로 있는지 보겠다
const route = useRoute();
const isDarkHeader = computed(() => ["ReserVue", "ReviewVue"].includes(route.name));
// useRouter는 페이지 이동할때 사용함
</script>

<style lang="scss" scoped></style>
