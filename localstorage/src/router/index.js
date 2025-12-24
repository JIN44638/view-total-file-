import Comfirm from "@/views/Comfirm.vue";
import Home from "@/views/Home.vue";
import Login from "@/views/Login.vue";
import Reserve from "@/views/Reserve.vue";
import Review from "@/views/Review.vue";
import Signup from "@/views/Signup.vue";
import { createRouter, createWebHistory } from "vue-router";
const routes = [
    { path: "/", component: Home },
    { path: "/login", component: Login },
    { path: "/signup", component: Signup },
    { path: "/reserve", component: Reserve },
    { path: "/comfirm", component: Comfirm },
    { path: "/review", component: Review },
];
export default createRouter({
  history: createWebHistory(),
  routes,
});