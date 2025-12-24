// 페이지 가져오기
import { createRouter, createWebHistory } from "vue-router";
// 페이지 가져오기
import Home from "@/views/Home.vue";
import About from "@/views/About.vue";
import Login from "@/views/Login.vue";
// 페이지 주소와 연결
const routes = [
  {
    path: "/",
    component: Home,
  },
  { path: "/about", component: About },
  {
    path: "/login" , component:Login
  }
];

// 라우터 생성
// createWebHistory = 주소 기억할수 있는 공간
const router = createRouter({
  history: createWebHistory(),
  routes,
});
// 라우터 생성한거를 밖으로 보내라
export default router