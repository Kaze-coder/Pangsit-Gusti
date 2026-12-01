<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      @click.self="handleDismiss"
    >
      <div
        class="bg-white dark:bg-zinc-900 rounded-2xl max-w-[380px] w-full shadow-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden animate-scale-up"
      >
        <!-- Modal Header -->
        <div class="px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="bg-[#D32F2F] text-white font-black text-[10px] tracking-tight px-1.5 py-0.5 rounded leading-none">
              QRIS
            </span>
            <span class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Pembayaran QRIS
            </span>
          </div>

          <div class="flex items-center gap-2">
            <span
              v-if="!isPaid"
              class="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md"
            >
              {{ formattedTimeRemaining }}
            </span>
            <button
              @click="handleDismiss"
              class="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Tutup"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Success State -->
        <div v-if="isPaid" class="p-6 text-center flex flex-col items-center animate-fade-in">
          <div class="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1">
            Pembayaran Berhasil
          </h3>
          <p class="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mb-4">
            Terima kasih! Pembayaran sebesar <strong class="text-zinc-800 dark:text-zinc-200">Rp {{ formatRupiah(order?.total || 0) }}</strong> telah terverifikasi.
          </p>

          <div class="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-5">
            <svg class="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Mengalihkan ke status pesanan...</span>
          </div>

          <button
            @click="goToTracking"
            class="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-semibold rounded-xl transition-colors"
          >
            Lihat Status Pesanan Sekarang
          </button>
        </div>

        <!-- Pending State: Clean QR Display & Real-time Waiting -->
        <div v-else class="p-5 flex flex-col items-center text-center">
          <!-- Total Amount Card -->
          <div class="w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-xl p-3 mb-3 flex items-center justify-between border border-zinc-100 dark:border-zinc-800">
            <div class="text-left">
              <span class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block">
                Total Pembayaran
              </span>
              <div class="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                Rp {{ formatRupiah(order?.total || 0) }}
              </div>
            </div>
            <button
              @click="copyNominal"
              class="px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-600 rounded-lg border border-zinc-200 dark:border-zinc-600 transition-colors shadow-2xs"
            >
              {{ isCopied ? 'Tersalin' : 'Salin' }}
            </button>
          </div>

          <!-- Official Standard QRIS Container -->
          <div class="bg-white rounded-xl p-3 border border-zinc-200 shadow-2xs w-full max-w-[260px] text-zinc-900">
            <!-- Merchant & Brand Header -->
            <div class="flex items-center justify-between pb-2 mb-1.5 border-b border-zinc-100">
              <div class="flex items-center gap-1">
                <span class="bg-[#D32F2F] text-white font-black text-[9px] px-1.5 py-0.5 rounded leading-none">
                  QRIS
                </span>
                <span class="text-[8px] font-bold text-zinc-500 uppercase tracking-tight">
                  Pembayaran Nasional
                </span>
              </div>
              <span class="text-[9px] font-bold text-zinc-400 uppercase">
                GPN
              </span>
            </div>

            <div class="text-center mb-1">
              <div class="text-[9px] font-mono text-zinc-500">
                NMID: {{ nmid }}
              </div>
            </div>

            <!-- QR Code Image -->
            <div class="relative w-48 h-48 mx-auto my-1 flex items-center justify-center bg-white">
              <div v-if="isLoadingQr" class="flex flex-col items-center justify-center">
                <div class="w-6 h-6 border-2 border-zinc-900 border-t-transparent rounded-full animate-spin mb-1.5"></div>
                <span class="text-[10px] text-zinc-400 font-medium">Menyiapkan QR...</span>
              </div>
              <template v-else>
                <img
                  :src="qrImageUrl"
                  alt="QRIS"
                  class="w-full h-full object-contain select-none"
                />
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div class="bg-white p-0.5 rounded border border-zinc-300 shadow-2xs">
                    <span class="bg-[#D32F2F] text-white font-black text-[8px] px-1 py-0.5 rounded block leading-none">
                      QRIS
                    </span>
                  </div>
                </div>
              </template>
            </div>

            <p class="text-[9px] text-zinc-400 mt-1">
              BCA, Mandiri, BRI, GoPay, OVO, DANA, dll.
            </p>
          </div>

          <!-- Guidance Hint -->
          <div class="w-full max-w-[270px] mt-2.5 text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed text-center">
            Scan QR di atas menggunakan aplikasi <strong>m-Banking</strong> atau <strong>e-Wallet</strong> (BCA, Mandiri, GoPay, OVO, DANA, dll).
          </div>

          <!-- Real-time Waiting Status Bar -->
          <div class="w-full mt-3.5 flex items-center justify-center gap-2 py-2 px-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-100 dark:border-zinc-800/60">
            <svg class="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span class="text-xs font-medium text-zinc-600 dark:text-zinc-300">
              Menunggu pembayaran...
            </span>
          </div>

          <p class="text-[11px] text-zinc-400 dark:text-zinc-500 mt-2 text-center leading-relaxed">
            Nominal terisi otomatis di aplikasi. Status terverifikasi otomatis setelah pembayaran selesai.
          </p>

          <!-- Footer Actions -->
          <div class="flex items-center justify-center gap-4 mt-3 pt-2.5 border-t border-zinc-100 dark:border-zinc-800 w-full text-xs">
            <button
              @click="downloadQrCode"
              class="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 font-medium transition-colors inline-flex items-center gap-1 text-[11px]"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Unduh QR</span>
            </button>
            <span class="text-zinc-300 dark:text-zinc-700">&bull;</span>
            <button
              @click="handleDismiss"
              class="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 font-medium transition-colors text-[11px]"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useOrders } from '../composables/useOrders';
import { generateDynamicQris, generateQrisDataUrl, MERCHANT_INFO } from '../utils/qris';

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(['close', 'payment-success']);

const router = useRouter();
const { checkPaymentStatus } = useOrders();

const merchantName = ref(MERCHANT_INFO.name);
const nmid = ref(MERCHANT_INFO.nmid);
const qrImageUrl = ref('');
const isLoadingQr = ref(false);
const isPaid = ref(false);
const isCopied = ref(false);

// Countdown Timer (15 Minutes)
const timeRemainingSeconds = ref(15 * 60);
let timerInterval = null;
let pollInterval = null;
let redirectTimer = null;

const formattedTimeRemaining = computed(() => {
  const m = Math.floor(timeRemainingSeconds.value / 60);
  const s = timeRemainingSeconds.value % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
});

const formatRupiah = (val) => {
  return Number(val || 0).toLocaleString('id-ID');
};

const triggerPaymentSuccess = (updatedOrder) => {
  isPaid.value = true;
  clearInterval(pollInterval);
  clearInterval(timerInterval);
  emit('payment-success', updatedOrder);

  // Auto redirect to order status tracking after brief confirmation
  clearInterval(redirectTimer);
  redirectTimer = setTimeout(() => {
    goToTracking();
  }, 1600);
};

const setupQr = async () => {
  if (!props.order) return;

  isPaid.value = props.order.paymentStatus === 'PAID';
  if (isPaid.value) {
    triggerPaymentSuccess(props.order);
    return;
  }

  isLoadingQr.value = true;
  timeRemainingSeconds.value = 15 * 60;

  try {
    // Generate Dynamic QRIS with exact order nominal (automatically pre-filled on customer's e-wallet)
    const qrisInfo = generateDynamicQris({
      amount: props.order.total,
      orderId: props.order.id,
    });

    qrImageUrl.value = await generateQrisDataUrl(qrisInfo.rawString);
    merchantName.value = qrisInfo.merchantName;
    nmid.value = qrisInfo.nmid;
  } catch (err) {
    console.error('[QrisModal] Error generating QR code:', err);
  } finally {
    isLoadingQr.value = false;
  }

  // Countdown timer
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (timeRemainingSeconds.value > 0) {
      timeRemainingSeconds.value--;
    } else {
      clearInterval(timerInterval);
    }
  }, 1000);

  // Real-time polling: automatically detect when cashier or webhook marks payment as PAID
  clearInterval(pollInterval);
  pollInterval = setInterval(async () => {
    if (!props.order || isPaid.value) {
      clearInterval(pollInterval);
      return;
    }
    const updated = await checkPaymentStatus(props.order.id);
    if (updated && (updated.paymentStatus === 'PAID' || updated.payment_status === 'PAID')) {
      triggerPaymentSuccess(updated);
    }
  }, 1500);
};

watch(
  () => props.isOpen,
  (val) => {
    if (val) {
      setupQr();
    } else {
      clearInterval(timerInterval);
      clearInterval(pollInterval);
      clearTimeout(redirectTimer);
    }
  },
  { immediate: true }
);

watch(
  () => props.order,
  () => {
    if (props.isOpen) {
      setupQr();
    }
  }
);

onUnmounted(() => {
  clearInterval(timerInterval);
  clearInterval(pollInterval);
  clearTimeout(redirectTimer);
});

const handleDismiss = () => {
  clearTimeout(redirectTimer);
  emit('close');
};

const copyNominal = () => {
  if (props.order) {
    navigator.clipboard?.writeText(String(props.order.total || 0));
    isCopied.value = true;
    setTimeout(() => {
      isCopied.value = false;
    }, 2000);
  }
};

const downloadQrCode = () => {
  if (!qrImageUrl.value) return;
  const link = document.createElement('a');
  link.href = qrImageUrl.value;
  link.download = `QRIS_${props.order?.id || 'order'}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const goToTracking = () => {
  emit('close');
  if (props.order) {
    router.push(`/order-status/${props.order.id}`);
  }
};
</script>

<style scoped>
@keyframes scaleUp {
  0% {
    transform: scale(0.96);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-scale-up {
  animation: scaleUp 0.18s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

.animate-fade-in {
  animation: fadeIn 0.2s ease-out forwards;
}
</style>
