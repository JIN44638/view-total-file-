<template>
  <div>
    <!-- 상품 카드 -->
    <h2>상품카드</h2>
    <!-- 자식 컴포넌트 호출(받아오는것) -->
    <div class="wrap">
      <ProductCard name="노트북" :price="15000" />
      <ProductCard name="휴대폰" :price="10000" />
      <ProductCard name="테블릿" :price="12000" />
    </div>
    <div class="wrap">
      <Products address="중구" :tel="123456" />
      <Products address="남구" :tel="542976" />
      <Products address="수성구" :tel="123456" />
    </div>
    <!-- 버튼 -->
    <h2>버튼</h2>
    <div class="wrap">
      <BottonBox label="로그인" color="#4caf50" />
      <BottonBox label="취소" color="#f44336" />
      <BottonBox label="회원가입" color="#2196f3" />
    </div>
    <!--카드 상품 이미지 -->
    <h2>상품 카드 이미지</h2>
    <div class="wrap">
      <ProductCardImg img="/public/images/img-1.png" name="이어폰1" desc="성능1 좋아요." />
      <ProductCardImg img="/public/images/img-2.png" name="이어폰2" desc="성능2 좋아요." />
      <ProductCardImg img="/public/images/img-3.png" name="이어폰3" desc="성능3 좋아요." />
      <ProductCardImg img="/public/images/img-4.png" name="이어폰4" desc="성능4 좋아요." />
    </div>
    <!-- 배너 -->
    <div>
      <Banner title="여기는 배너" bg="/public/images/business01.png" /> <br />
      <Banner title="여기는 배너2" bg="/public/images/business02.png" /> <br />
      <Banner title="여기는 배너3" bg="/public/images/business03.png" />
    </div>
    <!-- 상품 리스트 -->
    <h2>상품 리스트</h2>
    <div class="wrap">
      <ProductList :products="items" />
    </div>
    <!-- 상품리스트 emit -->
    <h2>상품 리스트 emit</h2>
    <div class="wrap">
      <Product_emit
        v-for="item in items1"
        :key="item.id"
        :img="item.img"
        :alt="item.name"
        :name="item.name"
        :price="item.price"
        @selected="handleSelected"
      />
    </div>
    <p>선택한 상품 : {{selectedProduct.name}}</p>
    <p>선택한 상품 가격 : {{selectedProduct.price.toLocaleString()}}</p>
  </div>
</template>
<script setup>
import ProductCard from "@/components/ProductCard.vue";
import Products from "@/components/Products.vue";
import BottonBox from "@/components/BottonBox.vue";
import ProductCardImg from "@/components/ProductCardImg.vue";
import Banner from "@/components/Banner.vue";
import ProductList from "@/components/ProductList.vue";
import Product_emit from "@/components/Product_emit.vue";
import { ref } from "vue";
// 상품 리스트 더미 데이터
const items = [
  {
    id: 1,
    name: "노트북",
    price: 1500000,
    img: "/public/images/product1.png",
  },
  {
    id: 2,
    name: "헤드폰",
    price: 200000,
    img: "/public/images/product2.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/public/images/product3.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/public/images/product4.png",
  },
];
const items1 = [
  {
    id: 1,
    name: "노트북",
    price: 1500000,
    img: "/public/images/product1.png",
  },
  {
    id: 2,
    name: "헤드폰",
    price: 200000,
    img: "/public/images/product2.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/public/images/product3.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/public/images/product4.png",
  },
];
const selectedProduct = ref("")
const handleSelected = (product) => {
//   console.log(name);
selectedProduct.value = product
};
</script>

<style scoped>
.wrap {
  display: flex;
  margin: 20px auto;
  background-color: antiquewhite;
}
.wrap div {
  flex: 1;
}
</style>
