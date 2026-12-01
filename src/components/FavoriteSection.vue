<template>
  <section class="w-full py-8 sm:py-12 bg-white dark:bg-gray-900 font-nunito transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/60 text-[#FF5E00] text-xs font-black uppercase tracking-wider mb-2">
            <span>Paling Dicari</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Menu Favorit Pangsit Gusti
          </h2>
          <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Paling digemari dan selalu jadi pilihan utama pelanggan setiap hari
          </p>
        </div>

        <router-link
          to="/order"
          class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-[#FF5E00] hover:text-[#EA580C] transition-colors group"
        >
          <span>Lihat Semua Menu</span>
          <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </router-link>
      </div>

      <!-- Favorites Responsive Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        <div
          v-for="(item, idx) in favorites"
          :key="idx"
          @click="goToOrder(item)"
          class="bg-gray-50 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800 rounded-3xl p-4 sm:p-5 border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col items-center text-center hover:-translate-y-1.5"
        >
          <!-- Product Image Container -->
          <div class="relative w-28 h-28 sm:w-32 sm:h-32 mb-3 flex items-center justify-center">
            <div class="absolute inset-0 rounded-full bg-gradient-to-br from-[#FF5E00]/10 to-[#F59E0B]/20 dark:from-white/5 dark:to-white/10 group-hover:scale-105 transition-transform duration-300"></div>
            <img
              :src="item.image"
              :alt="item.name"
              :style="{ transform: item.scale ? `scale(${item.scale})` : 'scale(1)' }"
              class="w-full h-full object-contain filter drop-shadow-md group-hover:animate-wobble transition-transform"
            />
          </div>

          <!-- Product Details -->
          <div class="w-full flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-black text-sm sm:text-base text-gray-900 dark:text-white leading-tight mb-1 group-hover:text-[#FF5E00] transition-colors">
                {{ item.name }}
              </h3>
              <p class="text-[11px] text-gray-400 dark:text-gray-400 mb-3">
                {{ item.category }}
              </p>
            </div>

            <div class="w-full pt-3 border-t border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between">
              <span class="text-xs font-black text-[#EA580C] dark:text-orange-400">
                {{ item.price }}
              </span>
              <span class="w-7 h-7 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-[#FF5E00] flex items-center justify-center group-hover:bg-[#FF5E00] group-hover:text-white transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const goToOrder = () => {
  router.push('/order');
};

const favorites = ref([
  {
    image: '/background/gacoan.png',
    name: 'Pangsit Spesial Gusti',
    category: 'Pangsit Goreng & Rebus',
    price: 'Rp 10.500',
    scale: 1.25,
  },
  {
    image: '/background/hompimpa.png',
    name: 'Mie Hompimpa',
    category: 'Mie Pedas Gurih',
    price: 'Rp 10.500',
    scale: 1.25,
  },
  {
    image: '/background/udangrambutan.png',
    name: 'Udang Rambutan',
    category: 'Dimsum Krispi',
    price: 'Rp 10.000',
    scale: 1.15,
  },
  {
    image: '/background/gobaksodor.png',
    name: 'Es Gobak Sodor',
    category: 'Minuman Buah Segar',
    price: 'Rp 9.500',
    scale: 1.1,
  },
  {
    image: '/background/hazelnutchoco.png',
    name: 'Hazelnut Choco',
    category: 'Minuman Cokelat',
    price: 'Rp 8.500',
    scale: 0.95,
  },
]);
</script>
