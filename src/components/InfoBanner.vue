<template>
  <section class="w-full py-10 sm:py-16 bg-slate-50 dark:bg-gray-950 font-nunito transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-[#FF5E00] text-xs font-black uppercase tracking-wider mb-3">
          <span>Panduan Pemesanan</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          5 Langkah Pesan Anti Ribet
        </h2>
        <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">
          Nikmati kemudahan pesan langsung dari perangkat Anda tanpa antrean panjang
        </p>
      </div>

      <!-- 5-Step Grid Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        <div
          v-for="(step, idx) in steps"
          :key="idx"
          class="relative bg-white dark:bg-gray-900 rounded-3xl p-5 sm:p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
        >
          <!-- Step Counter Badge -->
          <div class="flex items-center justify-between mb-4">
            <span class="text-xs font-black text-[#FF5E00] px-2.5 py-1 rounded-xl bg-orange-50 dark:bg-orange-950/60">
              Langkah 0{{ idx + 1 }}
            </span>
            <div class="w-12 h-12 flex items-center justify-center p-1 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <img
                :src="step.icon"
                :alt="'Icon ' + step.title"
                class="w-full h-full object-contain"
              />
            </div>
          </div>

          <div>
            <h3 class="text-base font-black text-gray-900 dark:text-white mb-2 leading-tight">
              {{ step.title }}
            </h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const steps = ref([
  {
    title: 'Pilih Cara Ordermu',
    description: 'Tentukan pilihanmu: Pick-up praktis, Dine-in langsung di meja, atau Take-away bawa pulang.',
    icon: '/background/asset (1).png',
  },
  {
    title: 'Pilih Menu & Level',
    description: 'Buka katalog menu lengkap, pilih tingkat kepedasan favoritmu (Level 0 - 8).',
    icon: '/background/asset (2).png',
  },
  {
    title: 'Bayar Cashless Instan',
    description: 'Bayar aman lewat QRIS, e-Wallet (GoPay, ShopeePay), atau langsung di kasir.',
    icon: '/background/asset (3).png',
  },
  {
    title: 'Pesanan Dipersiapkan',
    description: 'Dapur Pangsit Gusti Dumpling langsung menyiapkan pesanan secara higienis dan fresh.',
    icon: '/background/asset (4).png',
  },
  {
    title: 'Ambil & Nikmati!',
    description: 'Tunjukkan nomor pesanan di counter atau tunggu hidangan diantar ke mejamu.',
    icon: '/background/asset (5).png',
  },
]);
</script>
