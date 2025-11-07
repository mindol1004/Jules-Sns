<script setup lang="ts">
const product = {
  name: 'Classic Linen Shirt',
  price: '$120.00',
  description: 'A timeless piece for effortless style and comfort. Made from 100% organic linen.',
  images: [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDPG8HMlTi71oTQGS8YElm7L_VOTb_WQF33iXN7yUylFJg_liNba2q1UCKxgE4vZgMyjhMRuj1KAxkd11WLV0DDOzsff8MX9ZynecSbdKfyoG8CLr4miyYER5TFvGcFull0guSbkzIy29XMoaT-WvOgghMfAw5qiBI_U9UMRX90tZhP3OKnSWsNfARMW8p0J8XNHqytdMXeaXJ389HX71jGNObzdGcJPmujtP_d0-khGJeOS0gs8q8ql8Ek67re5XJHcYwGZvKV4GIK',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBTteXYnnHtsiQikS2Ge0IKwDkSRAE_rHhLLfK-hM3HHcfazGMYy51Nk15hipVPcIUlbTQgiAjnGPaADnqsdkugTua50xJBoyBR6si-Rm4xnuiJ31Y2mvgswIZkpevlmseklZNeRd_v7HROM99e1iQiD8ABsU5bSNWAsjF2zIeXAJC7jsgAF25zD9WFUKPJ3Ax6D0eJMhzZrUwgNAS9HF9VNsFnkjX-8Ps2Kbz1BG-Uc_5o5imNBkrK2xx82VVOgVsQyTK6TMXklxu1',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBet_zS-tDq88uVaFtfKw3abVNwIzXwFQjGyTpQlRmW_ELi-QmCjzofaIyVyphYsLokQ7kQHNmQlySMj52fkBJld0SAzzV3zZpMU4bOLsPipkJHC33yHxmTph0ERlnsCYeiByxscemfq6X6h4Y3nEgdvnel-MAB8RsH1_9mb-I_yC6kkhRyMIWo3_9bmlw4FTgh-R2C1GdwcVY-WKvYK_3-D64WuLTUL0eedHwQ9Qj5OD5ffFVVgMGEy8bxqaeMnoieSPNM6LuI4Cpr',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBAMDn8hJO2oJj6v5vW8FpdPF1rVFjqCZa-pyCYukUMwglUThiRKtzqjzKraKZ6WQ0xmvpEaBPQJ_NforaomufafGDrILkSHVlefDEIuzUyW2uzKcPXpoJR0D_N1DCFKGl0U07XgwRQT_2JEeHOHrv7EGORH-T2AqUYsLJAWYEkE7YIYQtNfL9coAZTOy49Ea1QrFnjdG1M5Xqm-VEPGXoLWZUkHaSVUvnaQDGnJef87O77sduxperJ69BKBsAosTRqMrdZ5z9jnRlY'
  ]
}
</script>

<template>
  <main class="flex-1 px-4 sm:px-10 lg:px-20 xl:px-40 py-5">
    <div class="layout-content-container mx-auto flex w-full max-w-7xl flex-col flex-1">
      <!-- Breadcrumbs Component -->
      <div class="flex flex-wrap gap-2 p-4">
        <a class="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal" href="#">Home</a>
        <span class="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <a class="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal" href="#">Apparel</a>
        <span class="text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal">/</span>
        <span class="text-[#0d111b] dark:text-white text-sm font-medium leading-normal">{{ product.name }}</span>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-6">
        <!-- Left Column: Image Gallery -->
        <div class="flex flex-col gap-4">
          <!-- Images Component -->
          <div class="w-full h-auto aspect-[4/5] rounded-xl overflow-hidden">
            <div class="w-full h-full bg-center bg-no-repeat bg-cover" :style="{ backgroundImage: `url(${product.images[0]})` }"></div>
          </div>
          <div class="grid grid-cols-4 gap-4">
            <div v-for="(image, index) in product.images" :key="index" class="w-full cursor-pointer aspect-square rounded-lg overflow-hidden" :class="{ 'border-2 border-primary': index === 0 }">
              <div class="w-full h-full bg-center bg-no-repeat bg-cover" :style="{ backgroundImage: `url(${image})` }"></div>
            </div>
          </div>
        </div>
        <!-- Right Column: Product Information -->
        <div class="flex flex-col p-4">
          <!-- PageHeading Component -->
          <div class="flex flex-wrap justify-between gap-3">
            <div class="flex flex-col gap-3">
              <p class="text-[#0d111b] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">{{ product.name }}</p>
              <p class="text-gray-600 dark:text-gray-300 text-base font-normal leading-normal">{{ product.description }}</p>
            </div>
          </div>
          <!-- Rating -->
          <div class="flex items-center gap-2 mt-4">
            <div class="flex items-center text-yellow-500">
              <span class="material-symbols-outlined !text-lg" style="font-variation-settings: 'FILL' 1;">star</span>
              <span class="material-symbols-outlined !text-lg" style="font-variation-settings: 'FILL' 1;">star</span>
              <span class="material-symbols-outlined !text-lg" style="font-variation-settings: 'FILL' 1;">star</span>
              <span class="material-symbols-outlined !text-lg" style="font-variation-settings: 'FILL' 1;">star</span>
              <span class="material-symbols-outlined !text-lg">star</span>
            </div>
            <p class="text-sm text-gray-500 dark:text-gray-400">(121 reviews)</p>
          </div>
          <!-- TitleText (Price) Component -->
          <h1 class="text-[#0d111b] dark:text-white text-[28px] font-bold leading-tight tracking-[-0.015em] text-left pb-3 pt-5">{{ product.price }}</h1>
          <div class="border-t border-gray-200 dark:border-gray-800 my-6"></div>
          <!-- Variant Selectors -->
          <div class="flex flex-col gap-6">
            <div>
              <label class="text-sm font-medium text-[#0d111b] dark:text-white">Color</label>
              <div class="flex items-center gap-3 mt-2">
                <button class="size-8 rounded-full bg-white border-2 border-primary ring-2 ring-offset-2 ring-primary dark:ring-offset-background-dark"></button>
                <button class="size-8 rounded-full bg-black border-2 border-transparent"></button>
                <button class="size-8 rounded-full bg-blue-900 border-2 border-transparent"></button>
                <button class="size-8 rounded-full bg-gray-300 border-2 border-transparent"></button>
              </div>
            </div>
            <div>
              <label class="text-sm font-medium text-[#0d111b] dark:text-white">Size</label>
              <div class="flex items-center gap-3 mt-2">
                <button class="flex items-center justify-center px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-[#0d111b] dark:text-white text-sm">XS</button>
                <button class="flex items-center justify-center px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-[#0d111b] dark:text-white text-sm">S</button>
                <button class="flex items-center justify-center px-4 py-2 rounded-lg border border-primary bg-primary/20 text-primary text-sm font-bold">M</button>
                <button class="flex items-center justify-center px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-[#0d111b] dark:text-white text-sm">L</button>
                <button class="flex items-center justify-center px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-[#0d111b] dark:text-white text-sm">XL</button>
              </div>
            </div>
          </div>
          <div class="border-t border-gray-200 dark:border-gray-800 my-6"></div>
          <!-- Quantity & CTA -->
          <div class="flex items-center gap-4 mt-2">
            <div class="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg">
              <button class="px-3 py-2 text-gray-500 dark:text-gray-400"><span class="material-symbols-outlined">remove</span></button>
              <span class="px-4 text-lg font-semibold">1</span>
              <button class="px-3 py-2 text-gray-500 dark:text-gray-400"><span class="material-symbols-outlined">add</span></button>
            </div>
            <button class="flex-1 flex items-center justify-center h-12 px-6 bg-primary text-white rounded-lg text-base font-bold shadow-sm hover:bg-primary/90 transition-colors">
              Add to Cart
            </button>
            <button class="flex items-center justify-center size-12 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span class="material-symbols-outlined">favorite</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
