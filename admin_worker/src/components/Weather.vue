<template>
  <div class="text-center">
    <!-- 오류 발생시 -->
    <div v-if="error" class="text-red-600">{{ error }}</div>
    <div v-else-if="weather" class="flex flex-col items-center">
        <!-- 날씨 이미지 불러오기 -->
         <img :src="`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`"
          :alt="weather.weather[0].description"
          class="w-12 h-12">
         <!-- 현재온도 불러오기 toFixed(1)-소숫점 한자리 반올림  -->
      <p>{{weather.main.temp.toFixed(1)}}°C</p>
      <!-- 콘솔에 불러와지는 날씨의 description 불러오기(현재 구름 조금이면 구름조금 텍스트 불러와짐) -->
      <!-- <p>{{ weather.weather[0].description }}</p> -->
    </div>
    <!-- 로딩 표시 -->
     <div v-else>날씨 불러오는 중 ............</div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
const error = ref("");
const city = "Daegu";
// env 파일 생성한거에 내key값 넣어둔거 가져오는것
const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
const weather = ref(null);
const getWeather = async () => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=kr`
    // await fetch() = 기다렸다가 연결해라
    const res = await fetch(url)
    // res가 OK(okay)가 뜨면
   if (!res.ok) {
      throw new Error(data.message || "날씨 데이터를 가져올 수 없습니다.");
    }
    const data = await res.json();
    weather.value = data;
    console.log(weather.value);
    
  } catch (err) {
    error.value = `오류 : ${err.message}`;
  }
};
onMounted(() => {
  getWeather();
});
</script>
