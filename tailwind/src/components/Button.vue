<template>
  <div>
    <section>
    <h2 class="text-3xl font-bold text-indigo-700 mb-6">Tailwind 버튼 효과 💡</h2>
     <div class="bg-linear-to-b from-indigo-100 to-blue-400 flex flex-col sm:flex-row gap-4 justify-center">
        <button class="bg-pink-300 px-6 py-3 rounded-lg text-center hover:bg-pink-400 transition cursor-pointer">기본버튼</button>
        <button class="px-6 py-3 rounded-full bg-pink-300 hover:shadow-2xl hover:scale-110 transition cursor-progress">둥근버튼</button>
        <button class="cursor-not-allowed border-2 border-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-400 hover:text-white transition">테두리버튼</button>
     </div>
    </section>
  </div>
</template>
<script setup></script>

<style scoped></style>
