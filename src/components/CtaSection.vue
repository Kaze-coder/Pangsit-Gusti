<template>
  <div class="w-full">
    <!-- Main 3-Action Responsive Order Cards Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 font-nunito transition-colors duration-300">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <!-- Card 1: Pick Up -->
        <div
          @click="handleAction('pickup')"
          class="relative bg-white dark:bg-gray-800 rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700/60 transition-all duration-300 cursor-pointer group flex flex-col justify-between overflow-hidden hover:-translate-y-1"
        >
          <div class="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 dark:bg-orange-500/10 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
          
          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF5E00] to-[#EA580C] text-white flex items-center justify-center shadow-md shadow-orange-500/25 group-hover:scale-110 transition-transform">
              <svg width="34" height="26" viewBox="0 0 64 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M58.1327 24.2738H5.60163C3.5391 24.2738 1.86719 22.6019 1.86719 20.5394C1.86719 18.4768 3.5391 16.8049 5.60163 16.8049H58.1327C60.1953 16.8049 61.8672 18.4768 61.8672 20.5394C61.8672 22.6019 60.1953 24.2738 58.1327 24.2738Z" stroke="white" stroke-width="3.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M5.60254 24.2737L9.84113 35.5767C10.6611 37.763 12.7511 39.2114 15.0861 39.2114H48.65C50.9851 39.2114 53.0751 37.763 53.8951 35.5767L58.1337 24.2737" stroke="white" stroke-width="3.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M58.1337 16.8049L53.8951 5.50192C53.0751 3.31565 50.9851 1.86719 48.65 1.86719H15.0861C12.7511 1.86719 10.6611 3.31565 9.84113 5.50192L5.60254 16.8049" stroke="white" stroke-width="3.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M20.6641 35.4771V39.2115" stroke="white" stroke-width="3.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M31.8672 35.4771V39.2115" stroke="white" stroke-width="3.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M43.0713 35.4771V39.2115" stroke="white" stroke-width="3.8" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </div>
            <span class="text-[11px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-950/60 text-[#FF5E00]">
              Anti Ribet
            </span>
          </div>

          <div>
            <h3 class="text-xl font-black text-gray-900 dark:text-white tracking-tight mb-1 group-hover:text-[#FF5E00] transition-colors">
              Pick Up
            </h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-5">
              Pesan lebih awal dari mana saja, ambil langsung di outlet tanpa perlu antre di kasir.
            </p>
          </div>

          <div class="pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
            <span class="text-xs font-black text-[#FF5E00] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Pesan Sekarang
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </span>
            <span class="text-[11px] font-bold text-gray-400">Siap dlm 20 mnt</span>
          </div>
        </div>

        <!-- Card 2: Dine In -->
        <div
          @click="handleAction('dinein')"
          :class="[
            'relative bg-white dark:bg-gray-800 rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700/60 transition-all duration-300 flex flex-col justify-between overflow-hidden',
            isFarAway ? 'opacity-80 cursor-not-allowed' : 'cursor-pointer group hover:-translate-y-1'
          ]"
        >
          <div class="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 dark:bg-orange-500/10 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>

          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF7A00] to-[#EA580C] text-white flex items-center justify-center shadow-md shadow-orange-500/25 group-hover:scale-110 transition-transform">
              <svg width="34" height="28" viewBox="0 0 66 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M63.582 35.8208H62.7524C62.295 28.5126 59.2325 21.705 54.0089 16.4814C50.0283 12.5008 45.1275 9.77602 39.7867 8.50131V7.03624C39.7867 3.15646 36.6303 0 32.7505 0C28.8707 0 25.7143 3.15646 25.7143 7.03624V8.50131C20.3735 9.77615 15.4727 12.5008 11.4921 16.4814C6.26852 21.705 3.20609 28.5126 2.74861 35.8208H1.91897C0.859189 35.8208 0 36.68 0 37.7398C0 44.4413 5.45206 49.8933 12.1535 49.8933H53.0916C56.3413 49.8933 59.4306 48.6373 61.7901 46.3565C64.183 44.0434 65.501 40.9833 65.501 37.7398C65.501 36.68 64.6418 35.8208 63.582 35.8208ZM29.5522 7.03624C29.5522 5.2727 30.987 3.83795 32.7505 3.83795C34.514 3.83795 35.9488 5.2727 35.9488 7.03624V7.84477C34.8933 7.73385 33.8265 7.6759 32.7505 7.6759C31.6745 7.6759 30.6076 7.73385 29.5522 7.84477V7.03624ZM32.7505 11.5138C46.5661 11.5138 57.9199 22.2523 58.906 35.8208H6.595C7.5811 22.2523 18.9349 11.5138 32.7505 11.5138ZM53.0916 46.0554H12.1535C8.22843 46.0554 4.92984 43.3221 4.06144 39.6588H61.4223C60.5021 43.2776 57.0598 46.0554 53.0916 46.0554Z" fill="currentColor"></path>
              </svg>
            </div>
            <span class="text-[11px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-950/60 text-[#FF5E00]">
              Di Resto
            </span>
          </div>

          <div>
            <h3 class="text-xl font-black text-gray-900 dark:text-white tracking-tight mb-1 group-hover:text-[#FF5E00] transition-colors">
              Dine In
            </h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-5">
              Makan santai di resto, pesan dan bayar praktis lewat QR meja tanpa perlu beranjak.
            </p>
          </div>

          <div class="pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
            <span class="text-xs font-black text-[#FF5E00] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Scan QR / No Meja
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </span>
            <span class="text-[11px] font-bold text-gray-400">Diantar ke meja</span>
          </div>
        </div>

        <!-- Card 3: Take Away -->
        <div
          @click="handleAction('takeaway')"
          :class="[
            'relative bg-white dark:bg-gray-800 rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700/60 transition-all duration-300 flex flex-col justify-between overflow-hidden',
            isFarAway ? 'opacity-80 cursor-not-allowed' : 'cursor-pointer group hover:-translate-y-1'
          ]"
        >
          <div class="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 dark:bg-amber-500/10 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>

          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center shadow-md shadow-amber-500/25 group-hover:scale-110 transition-transform">
              <svg width="32" height="28" viewBox="0 0 59 51" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M57.1523 15.9267H46.5243L53.6213 8.82974C55.6389 6.81216 55.6389 3.5293 53.6213 1.5116H53.6212C52.6465 0.53691 51.347 0.000114931 49.9622 0.000114931C48.5773 0.000114931 47.2777 0.53691 46.3031 1.5116L34.5939 13.2206C33.8282 13.9864 33.3537 14.9347 33.1693 15.9266H25.707C25.519 14.9057 25.0304 13.9676 24.2833 13.2206L12.5742 1.51149C11.5995 0.536795 10.3001 0 8.91507 0C7.53019 0 6.23064 0.536795 5.25606 1.5116C4.28136 2.4863 3.74457 3.78574 3.74457 5.17062C3.74457 6.5555 4.28136 7.85505 5.25606 8.82963L12.3531 15.9266H1.72492C0.772304 15.9266 0 16.6989 0 17.6516V26.0462C0 26.9988 0.772304 27.7711 1.72492 27.7711H3.57932C5.36277 33.9467 7.17704 40.2023 8.93496 46.263L9.20566 47.1962C9.86561 49.4714 11.9855 51.0001 14.481 51.0001H44.3885C46.8863 51.0001 49.0067 49.4696 49.6651 47.1919C51.5367 40.7177 53.4118 34.2443 55.2876 27.7712H57.1523C58.1049 27.7712 58.8772 26.9989 58.8772 26.0463V17.6517C58.8772 16.6989 58.1049 15.9267 57.1523 15.9267Z" fill="currentColor"></path>
              </svg>
            </div>
            <span class="text-[11px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
              Bungkus
            </span>
          </div>

          <div>
            <h3 class="text-xl font-black text-gray-900 dark:text-white tracking-tight mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              Take Away
            </h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-5">
              Bungkus higienis dan nikmati lezatnya Pangsit Gusti Dumpling bersama keluarga di rumah.
            </p>
          </div>

          <div class="pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
            <span class="text-xs font-black text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Bungkus Pulang
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </span>
            <span class="text-[11px] font-bold text-gray-400">Kemasan rapi</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Teleport Overlays to Body -->
    <Teleport to="body">
      <!-- Loading Spinner Overlay -->
      <div
        v-if="isLoading"
        class="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      >
        <div class="w-14 h-14 md:w-16 md:h-16 border-4 border-white/20 border-t-[#FF5E00] rounded-full animate-spin mb-4"></div>
        <p class="text-white text-xs md:text-sm font-bold tracking-widest animate-pulse">
          MEMPROSES LOKASI...
        </p>
      </div>

      <!-- Custom Alert / Confirm Modal (Strictly Zero Emoji) -->
      <div
        v-if="modalState.show"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm transition-opacity duration-300"
      >
        <div class="bg-white dark:bg-gray-800 rounded-3xl p-6 sm:p-8 w-full max-w-sm text-center shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col items-center">
          <!-- Clean SVG Icon Container -->
          <div class="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-950/50 text-[#FF5E00] flex items-center justify-center mb-4">
            <Icons name="alert" class-name="w-8 h-8" />
          </div>

          <h3 class="text-xl font-black mb-2 text-gray-900 dark:text-white tracking-tight">
            {{ modalState.title }}
          </h3>

          <p class="text-gray-600 dark:text-gray-300 text-xs sm:text-sm font-medium leading-relaxed mb-6">
            <template v-if="modalState.title.toLowerCase().includes('fresh')">
              Pesanan Anda akan langsung diproses setelah order masuk. Siap diambil di resto dalam 20 menit.
            </template>
            <template v-else-if="modalState.title.toLowerCase().includes('jauh')">
              Lokasi Anda cukup jauh dari resto. Silakan pilih mode Pick Up untuk memesan lebih awal.
            </template>
            <template v-else>
              {{ modalState.message }}
            </template>
          </p>

          <div class="flex items-center justify-center gap-3 w-full">
            <button
              v-if="modalState.isConfirm"
              @click="onCancelModal"
              class="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-bold text-xs py-3 px-4 rounded-xl transition-all"
            >
              Batal
            </button>
            <button
              @click="onConfirmModal"
              class="flex-1 bg-gradient-to-r from-[#FF5E00] to-[#EA580C] hover:from-[#ea580c] hover:to-[#FF5E00] text-white font-black text-xs py-3 px-4 rounded-xl shadow-md transition-all"
            >
              {{ modalState.confirmText }}
            </button>
          </div>
        </div>
      </div>

      <!-- QR Code Camera Scanner Modal -->
      <div
        v-if="isScannerOpen"
        class="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 select-none"
      >
        <div class="bg-gray-900 rounded-3xl overflow-hidden max-w-md w-full relative border border-gray-800 shadow-2xl flex flex-col">
          <!-- Top bar: Flashlight & Close buttons -->
          <div class="w-full flex justify-between items-center z-50 p-4 bg-gradient-to-b from-black/80 to-transparent">
            <button
              @click="toggleTorch"
              class="w-10 h-10 flex items-center justify-center text-white active:scale-90 transition-transform bg-white/10 rounded-xl backdrop-blur-sm"
              title="Flashlight"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
            <button
              @click="closeScanner"
              class="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center transition-all"
              title="Tutup Scanner"
            >
              <Icons name="close" class-name="w-5 h-5" />
            </button>
          </div>

          <!-- Camera Viewfinder Element -->
          <div class="relative w-full h-[320px] bg-black flex items-center justify-center overflow-hidden">
            <div id="reader" class="w-full h-full bg-black"></div>
          </div>

          <!-- Bottom Guidance & Manual Table Option -->
          <div class="p-5 flex flex-col items-center gap-3 bg-gray-900 border-t border-gray-800">
            <p class="text-white font-bold text-sm text-center">
              Arahkan kamera ke QR Meja Anda
            </p>
            <div class="flex items-center gap-2 w-full">
              <input
                v-model="manualTableInput"
                type="text"
                placeholder="Atau ketik No. Meja (cth: 08)"
                class="flex-1 px-3.5 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 text-xs font-bold focus:outline-none focus:border-[#FF5E00]"
              />
              <button
                @click="proceedManualTable"
                class="px-4 py-2.5 bg-[#FF5E00] hover:bg-[#ea580c] text-white text-xs font-black rounded-xl shadow-lg whitespace-nowrap active:scale-95 transition-all"
              >
                Lanjut
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { Html5Qrcode } from 'html5-qrcode';
import { useAuth } from '../composables/useAuth';
import Icons from './Icons.vue';

const router = useRouter();
const { isAuthenticated } = useAuth();

defineProps({
  kode: {
    type: String,
    default: '',
  },
  tableName: {
    type: [String, Number],
    default: '',
  },
  isScrolled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['toggle-navbar']);

const isLoading = ref(false);
const isScannerOpen = ref(false);
const orderMode = ref('pickup');
const isTorchOn = ref(false);
const isFarAway = ref(false);
const manualTableInput = ref('');

const modalState = reactive({
  show: false,
  title: '',
  message: '',
  icon: 'alert',
  color: '#FF5E00',
  isConfirm: false,
  confirmText: 'Mengerti',
  onConfirm: null,
});

let html5QrScanner = null;

const showAlert = (title, message, icon = 'alert', color = '#FF5E00', isConfirm = false, confirmText = 'Mengerti', onConfirm = null) => {
  Object.assign(modalState, {
    show: true,
    title,
    message,
    icon,
    color,
    isConfirm,
    confirmText,
    onConfirm,
  });
};

const onConfirmModal = () => {
  if (modalState.onConfirm) {
    modalState.onConfirm();
  }
  modalState.show = false;
};

const onCancelModal = () => {
  modalState.show = false;
  isLoading.value = false;
};

const handleAction = (mode) => {
  orderMode.value = mode;

  // Enforce customer login before ordering or choosing mode
  if (!isAuthenticated.value) {
    router.push({
      path: '/login',
      query: { redirect: `/order?mode=${mode}` }
    });
    return;
  }

  if (mode === 'pickup') {
    router.push({
      path: '/order',
      query: { mode: 'pickup' }
    });
    return;
  }

  if (mode === 'dinein') {
    openScanner();
    return;
  }

  if (mode === 'takeaway') {
    router.push({
      path: '/order',
      query: { mode: 'takeaway' }
    });
    return;
  }
};

const proceedManualTable = () => {
  const table = manualTableInput.value.trim() || '01';
  closeScanner();
  router.push({
    path: '/order',
    query: {
      mode: 'dinein',
      table: table
    }
  });
};

const openScanner = async () => {
  isScannerOpen.value = true;
  emit('toggle-navbar', false);

  let attempts = 0;
  const pollTimer = setInterval(() => {
    const readerEl = document.getElementById('reader');
    if (readerEl) {
      clearInterval(pollTimer);
      html5QrScanner = new Html5Qrcode('reader');
      html5QrScanner
        .start(
          { facingMode: 'environment' },
          { fps: 15 },
          (decodedText) => {
            closeScanner();
            isLoading.value = false;
            let table = '01';
            const match = decodedText.match(/table[=_\/]([a-zA-Z0-9]+)/i) || decodedText.match(/meja[=_\/]([a-zA-Z0-9]+)/i);
            if (match) {
              table = match[1];
            }
            router.push({
              path: '/order',
              query: {
                mode: 'dinein',
                table: table
              }
            });
          }
        )
        .then(() => {
          const video = document.querySelector('#reader video');
          if (video) {
            video.style.width = '100%';
            video.style.height = '100%';
            video.style.objectFit = 'cover';
            video.style.position = 'absolute';
            video.style.top = '0';
            video.style.left = '0';
            video.style.zIndex = '1';
          }
        })
        .catch((err) => {
          console.error('[Html5Qrcode Start Error]', err);
          isLoading.value = false;
        });
    } else {
      attempts++;
      if (attempts > 50) {
        clearInterval(pollTimer);
        isLoading.value = false;
      }
    }
  }, 100);
};

const closeScanner = () => {
  if (html5QrScanner) {
    html5QrScanner
      .stop()
      .then(() => {
        html5QrScanner.clear();
        html5QrScanner = null;
      })
      .catch((err) => {
        console.error('[Html5Qrcode Stop Error]', err);
      });
  }
  isScannerOpen.value = false;
  emit('toggle-navbar', true);
};

const toggleTorch = async () => {
  if (!html5QrScanner) return;
  try {
    isTorchOn.value = !isTorchOn.value;
    await html5QrScanner.applyVideoConstraints({
      advanced: [{ torch: isTorchOn.value }]
    });
  } catch (err) {
    console.error('[Torch Toggle Error]', err);
  }
};
</script>
