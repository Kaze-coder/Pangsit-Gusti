<template>
  <div class="w-full">
    <!-- Skeleton loader while loading -->
    <section
      v-show="isLoading"
      class="max-w-7xl mx-auto relative w-full min-h-[220px] sm:min-h-[340px] md:min-h-[440px] px-4 sm:px-6 lg:px-8 pt-4 pb-6"
    >
      <div class="w-full aspect-[21/9] sm:aspect-[16/7] bg-gray-200 dark:bg-gray-800 animate-pulse rounded-3xl shadow-sm"></div>
    </section>

    <!-- Carousel section -->
    <section
      v-show="!isLoading"
      class="max-w-7xl mx-auto relative w-full px-4 sm:px-6 lg:px-8 pt-4 pb-6 overflow-hidden transition-colors duration-300 group"
    >
      <div class="relative w-full flex items-center justify-center overflow-hidden rounded-3xl shadow-lg border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div
          class="flex h-auto items-center py-2 sm:py-3"
          :class="{ 'transition-transform duration-700 ease-in-out': transitionEnabled }"
          :style="{
            transform: sliderMetrics.transform,
            gap: sliderMetrics.gap,
            width: '100%',
          }"
        >
          <div
            v-for="(imgSrc, idx) in extendedSlides"
            :key="idx"
            class="relative h-auto flex-shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-md transition-all duration-500"
            :style="{
              width: sliderMetrics.itemWidth,
              transform: currentIndex === idx ? 'scale(1)' : 'scale(0.96)',
              opacity: currentIndex === idx ? '1' : '0.5',
            }"
          >
            <img
              :src="imgSrc"
              class="w-full h-auto object-cover pointer-events-none rounded-2xl sm:rounded-3xl"
              alt="Pangsit Gusti Dumpling Promo Banner"
            />
          </div>
        </div>

        <!-- Left / Right Carousel Controls (Desktop) -->
        <button
          @click="prevSlide"
          class="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 shadow-lg border border-white/10"
          aria-label="Previous Slide"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          @click="nextSlide"
          class="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 shadow-lg border border-white/10"
          aria-label="Next Slide"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <!-- Indicators -->
      <div class="mt-4 flex justify-center gap-2">
        <button
          v-for="(_, dotIdx) in banners"
          :key="dotIdx"
          @click="goToSlide(dotIdx)"
          class="h-2.5 rounded-full transition-all duration-300"
          :class="[
            activeDotIndex === dotIdx
              ? 'w-10 bg-gradient-to-r from-[#FF5E00] to-[#EA580C] shadow-sm shadow-orange-500/30'
              : 'w-4 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400'
          ]"
          :aria-label="'Go to slide ' + (dotIdx + 1)"
        ></button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const banners = [
  '/brand/banner1.png',
  '/brand/banner2.png',
  '/brand/banner3.png',
];

const isLoading = ref(true);
const currentIndex = ref(1);
const transitionEnabled = ref(true);
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1200);
let timer = null;

const extendedSlides = computed(() => {
  if (banners.length === 0) return [];
  return [banners[banners.length - 1], ...banners, banners[0]];
});

const activeDotIndex = computed(() => {
  if (currentIndex.value === 0) return banners.length - 1;
  if (currentIndex.value === extendedSlides.value.length - 1) return 0;
  return currentIndex.value - 1;
});

const sliderMetrics = computed(() => {
  const containerW = Math.min(windowWidth.value - 32, 1200);
  let itemW = containerW * 0.95;
  let gap = 16;

  if (windowWidth.value >= 1024) {
    gap = 24;
    itemW = containerW * 0.88;
  } else if (windowWidth.value >= 768) {
    gap = 20;
    itemW = containerW * 0.92;
  }

  const offset = (containerW - itemW) / 2 - currentIndex.value * (itemW + gap);
  return {
    itemWidth: `${itemW}px`,
    gap: `${gap}px`,
    transform: `translateX(${offset}px)`,
  };
});

const nextSlide = () => {
  if (!transitionEnabled.value) return;
  currentIndex.value++;

  if (currentIndex.value === extendedSlides.value.length - 1) {
    setTimeout(() => {
      transitionEnabled.value = false;
      currentIndex.value = 1;
      setTimeout(() => {
        transitionEnabled.value = true;
      }, 50);
    }, 700);
  }
};

const prevSlide = () => {
  if (!transitionEnabled.value) return;
  currentIndex.value--;

  if (currentIndex.value === 0) {
    setTimeout(() => {
      transitionEnabled.value = false;
      currentIndex.value = extendedSlides.value.length - 2;
      setTimeout(() => {
        transitionEnabled.value = true;
      }, 50);
    }, 700);
  }
};

const goToSlide = (index) => {
  currentIndex.value = index + 1;
};

const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
  handleResize();

  let loadedCount = 0;
  banners.forEach((src) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      loadedCount++;
      if (loadedCount === banners.length) {
        isLoading.value = false;
      }
    };
    img.onerror = () => {
      loadedCount++;
      if (loadedCount === banners.length) {
        isLoading.value = false;
      }
    };
  });

  timer = setInterval(nextSlide, 5000);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (timer) clearInterval(timer);
});
</script>
