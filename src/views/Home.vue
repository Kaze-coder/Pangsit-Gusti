<template>
  <div class="font-nunito bg-[#FFFDF9] min-h-screen flex flex-col text-gray-900">
    <!-- Main Application View -->
    <div class="flex flex-col min-h-screen w-full transition-opacity duration-500">
      <!-- Top Unified Navbar -->
      <Navbar
        :show-navbar="showNavbar"
        :is-scrolled="isScrolled"
      />

      <!-- Main Body Container (Full-Width Responsive) -->
      <main class="flex-grow w-full">
        <!-- Hero Banner Carousel -->
        <HeroSection />

        <!-- Quick 3-Mode Order CTA Cards -->
        <Suspense>
          <template #default>
            <CtaSection
              :is-scrolled="isScrolled"
              @toggle-navbar="showNavbar = $event"
            />
          </template>
          <template #fallback>
            <div class="max-w-7xl mx-auto px-4 py-8 flex items-center justify-center">
              <div class="flex items-center gap-3 bg-white dark:bg-gray-800 px-6 py-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                <div class="w-6 h-6 border-3 border-[#FF5E00]/30 border-t-[#FF5E00] rounded-full animate-spin"></div>
                <span class="text-xs font-bold text-gray-600 dark:text-gray-300">Menyiapkan opsi pemesanan...</span>
              </div>
            </div>
          </template>
        </Suspense>

        <!-- Favorite Menu Section -->
        <FavoriteSection />

        <!-- 5 Steps Ordering Guide -->
        <InfoBanner />
      </main>

      <!-- Full-Width Footer -->
      <Footer />
    </div>

    <!-- Floating Complaint Button ("Ada Keluhan?") -->
    <transition name="fade-bounce">
      <a
        v-if="showComplaintButton"
        href="mailto:halo@pangsitgusti.id"
        target="_blank"
        rel="noopener noreferrer"
        class="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 bg-[#FF5E00] hover:bg-[#EA580C] text-white rounded-2xl p-3 sm:px-4 sm:py-3 shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5 select-none decoration-none backdrop-blur-sm cursor-pointer border-2 border-white/20 shadow-orange-500/30"
        title="Layanan Bantuan & Keluhan Pelanggan"
      >
        <div class="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center">
          <img src="/background/iconkeluhan.png" alt="Icon Keluhan" class="w-full h-full object-contain" />
        </div>
        <div class="hidden sm:flex flex-col text-left leading-tight pr-1">
          <span class="text-[10px] font-black uppercase text-orange-200">Bantuan</span>
          <span class="text-xs font-black text-white">Ada Pertanyaan?</span>
        </div>
      </a>
    </transition>

    <!-- PWA / Native APK Install Prompt Banner -->
    <transition name="fade-slide">
      <div
        v-if="showInstallBanner"
        class="fixed bottom-4 left-4 right-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl z-[9999] p-5 rounded-3xl border border-[#FF5E00]/20 dark:border-orange-900/40 md:bottom-8 md:right-8 md:left-auto md:w-[420px] transition-colors duration-300"
      >
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 bg-gradient-to-br from-[#FF5E00] to-[#EA580C] rounded-2xl flex items-center justify-center shadow-md shadow-orange-500/25 flex-shrink-0 text-white">
            <Icons name="takeaway" class-name="w-6 h-6 text-white" />
          </div>
          <div class="flex-grow">
            <h3 class="font-black text-gray-900 dark:text-white text-base leading-tight">
              Aplikasi Pangsit Gusti
            </h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Pasang di layar utama untuk akses instan lebih cepat
            </p>
          </div>
          <button
            @click="dismissInstallBanner"
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1"
            aria-label="Tutup Banner"
          >
            <Icons name="close" class-name="w-5 h-5" />
          </button>
        </div>
        <div class="flex gap-2.5 mt-4">
          <BaseButton
            variant="white"
            custom-class="flex-1 !shadow-none bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white rounded-xl text-xs py-2.5"
            @click="dismissInstallBanner"
          >
            Nanti Saja
          </BaseButton>
          <BaseButton
            variant="primary"
            custom-class="flex-1 rounded-xl !bg-gradient-to-r !from-[#FF5E00] !to-[#EA580C] text-xs py-2.5 shadow-md shadow-orange-500/25"
            @click="downloadApk"
          >
            Pasang Sekarang
          </BaseButton>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Navbar from '../components/Navbar.vue';
import HeroSection from '../components/HeroSection.vue';
import CtaSection from '../components/CtaSection.vue';
import FavoriteSection from '../components/FavoriteSection.vue';
import InfoBanner from '../components/InfoBanner.vue';
import Footer from '../components/Footer.vue';
import Icons from '../components/Icons.vue';
import BaseButton from '../components/BaseButton.vue';

const installPromptEvent = ref(null);
const showNavbar = ref(true);
const showInstallBanner = ref(false);
const showComplaintButton = ref(false);
const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
  showComplaintButton.value = window.scrollY > 100;
};

const checkMobileUserAgent = () => {
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    setTimeout(() => {
      showInstallBanner.value = true;
    }, 1000);
  }
};

const downloadApk = () => {
  showInstallBanner.value = false;
  const link = document.createElement('a');
  link.href = '/Gacoan.apk';
  link.download = 'PangsitGusti.apk';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const dismissInstallBanner = () => {
  showInstallBanner.value = false;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPromptEvent.value = e;
    checkMobileUserAgent();
  });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
