<template>
  <!-- 다크모드 연결 tailwind에서 코드 가져와서 main.css 연결 먼저 할것  -->
  <button
    @click="toggleTheme"
    class="w-10 h-10 rounded-full flex items-center justify-center transition-colors bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">
    <span class="text-xl">{{ isDarkMode ? "🌙" : "☀️" }}</span>
  </button>
</template>
<script setup>
import { onMounted, ref } from "vue";

const isDarkMode = ref(false);
// 다크모드 상태 동기화 함수
const updateDarkModeState = () => {
  isDarkMode.value = document.documentElement.classList.contains("dark");
};

// 버튼 클릭시 다크모드 토글
const toggleTheme = () => {
  if (document.documentElement.classList.contains("dark")) {
    document.documentElement.classList.remove("dark");
    localStorage.theme = "light";
  } else {
    document.documentElement.classList.add("dark");
    localStorage.theme = "dark";
  }
  updateDarkModeState();
};
// 초기 테마 설정 (localStorage 읽기)
onMounted(() => {
  // 로컬에 저장된 테마를 읽어 초기에 적용 시킴
  const savedTheme = localStorage.theme;
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
  }
  updateDarkModeState();
});
</script>
