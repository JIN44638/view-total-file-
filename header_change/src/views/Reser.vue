<template>
  <div class="home">
    <h1>🏠 예약페이지</h1>
    <router-link to="/review" class="btn">리뷰 보러가기</router-link>
    <div class="section">
       <!-- 예약폼 연결 -->
      <ReserForm v-if="step === 'form'" @next="goToPayment" />
      <!-- 예약하기 버튼 누르면 Payment로 넘어가고, confirm으로 넘어가기 -->
      <Payment v-if="step === 'payment'" :reservation="reservation" @next="goToConfirm" />
      <ReserComfirm v-if="step === 'confirm'" :reservation="reservation" @reset="reserReser" />
    </div>
  </div>
</template>
<script setup>
import ReserForm from "@/components/reservation/ReserForm.vue";
import Payment from "@/components/reservation/Payment.vue";
import { ref } from "vue";
import ReserComfirm from "@/components/reservation/ReserComfirm.vue";
// 처음에 form 이 보임
const step = ref("form");
const reservation = ref({});
// payment로 넘어가기
const goToPayment = (data) => {
  console.log(data);
  reservation.value = data;
  step.value = "payment";
};
const goToConfirm = (data) => {
  reservation.value = data;
  step.value = "confirm";
};
// 예약 초기화
const reserReser = () => {
  reservation.value = {};
  step.value = "form";
};
</script>
<style lang="scss" scoped>
.home {
  padding-top: 100px;
  text-align: center;

  .btn {
    display: inline-block;
    margin-top: 20px;
    padding: 10px 20px;
    background: rgb(30, 30, 30);
    color: #fff;
    border-radius: 10px;
    text-decoration: none;
  }
}
</style>
