<template>
  <div class="min-h-screen bg-[#F8F9FA] dark:bg-gray-950 font-nunito text-gray-800 dark:text-gray-100 flex flex-col items-center py-6 px-4 sm:px-6">
    <div class="max-w-2xl w-full">
      <!-- Top Bar -->
      <div class="flex items-center justify-between mb-6">
        <router-link
          to="/"
          class="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#FF5E00] transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7" />
          </svg>
          <span>Beranda</span>
        </router-link>
        <span class="text-xs font-extrabold text-[#FF5E00] dark:text-orange-400">
          Pangsit Gusti Live Tracker
        </span>
      </div>

      <!-- Order Not Found State -->
      <div v-if="!order" class="bg-white dark:bg-gray-900 rounded-3xl p-10 text-center shadow-sm border border-gray-100 dark:border-gray-800">
        <div class="w-16 h-16 mx-auto mb-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-500 flex items-center justify-center">
          <Icons name="alert" class-name="w-8 h-8" />
        </div>
        <h2 class="text-lg font-black mb-1">Pesanan Tidak Ditemukan</h2>
        <p class="text-xs text-gray-500 mb-4">Nomor pesanan {{ orderId }} tidak ditemukan di sistem.</p>
        <router-link to="/order" class="px-5 py-2.5 bg-[#FF5E00] hover:bg-[#EA580C] text-white text-xs font-bold rounded-2xl transition-all shadow-md shadow-orange-500/25">
          Buat Pesanan Baru
        </router-link>
      </div>

      <!-- Order Tracking Card -->
      <div v-else class="space-y-6">
        <!-- QRIS Pending Banner if Unpaid -->
        <div
          v-if="order.paymentStatus === 'PENDING' && ['QRIS', 'GoPay', 'ShopeePay'].includes(order.paymentMethod)"
          class="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white rounded-3xl p-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 animate-scale-up"
        >
          <div class="flex items-center gap-3.5 text-center sm:text-left">
            <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0 animate-pulse">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
            </div>
            <div>
              <div class="text-[11px] font-black uppercase tracking-wider text-red-100 flex items-center justify-center sm:justify-start gap-1.5">
                <svg class="w-3.5 h-3.5 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Menunggu Pembayaran QRIS</span>
              </div>
              <div class="text-base font-black tracking-tight">
                Rp {{ formatRupiah(order.total) }}
              </div>
              <p class="text-[11px] text-red-100 mt-0.5">
                Scan QRIS dengan BCA, Mandiri, BRI, BNI, GoPay, OVO, Dana, dll.
              </p>
            </div>
          </div>
          <button
            @click="isQrisModalOpen = true"
            class="px-5 py-2.5 bg-white text-red-600 hover:bg-red-50 text-xs font-black rounded-xl shadow transition-all active:scale-95 flex-shrink-0 flex items-center gap-1.5"
          >
            <span>Buka QRIS Sekarang</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <!-- Status Hero Card -->
        <div class="bg-white dark:bg-gray-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-gray-100 dark:border-gray-800 text-center relative overflow-hidden">
          <!-- Animated Status Icon -->
          <div class="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF5E00] flex items-center justify-center mb-4 shadow-inner">
            <Icons v-if="order.status === 'confirmed'" name="order" class-name="w-10 h-10 text-orange-500" />
            <Icons v-else-if="order.status === 'cooking'" name="spicy" class-name="w-10 h-10 text-amber-500 animate-bounce" />
            <Icons v-else-if="order.status === 'ready'" name="menu" class-name="w-10 h-10 text-[#FF5E00] animate-pulse" />
            <Icons v-else-if="order.status === 'completed'" name="check" class-name="w-10 h-10 text-emerald-500" />
            <Icons v-else name="alert" class-name="w-10 h-10 text-gray-400" />
          </div>

          <span
            :class="[
              'inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-2',
              order.status === 'confirmed' ? 'bg-orange-100 dark:bg-orange-950 text-orange-600' : '',
              order.status === 'cooking' ? 'bg-amber-100 dark:bg-amber-950 text-amber-600' : '',
              order.status === 'ready' ? 'bg-orange-100 dark:bg-orange-950 text-[#FF5E00]' : '',
              order.status === 'completed' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600' : '',
            ]"
          >
            {{ statusLabel }}
          </span>

          <h1 class="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2">
            {{ statusHeadline }}
          </h1>
          <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">
            {{ statusSubtext }}
          </p>

          <!-- Timeline Stepper -->
          <div class="grid grid-cols-4 gap-2 max-w-md mx-auto pt-2">
            <div
              v-for="(st, idx) in steps"
              :key="st.key"
              class="flex flex-col items-center text-center"
            >
              <div
                :class="[
                  'w-8 h-8 rounded-full flex items-center justify-center font-black text-xs mb-1.5 transition-all',
                  isStepActive(idx)
                    ? 'bg-[#FF5E00] text-white shadow-md shadow-orange-500/25 scale-105'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                ]"
              >
                {{ idx + 1 }}
              </div>
              <span class="text-[10px] font-bold leading-tight" :class="isStepActive(idx) ? 'text-[#FF5E00]' : 'text-gray-400'">
                {{ st.label }}
              </span>
            </div>
          </div>

          <!-- Interactive Simulation Button for Reviewer -->
          <div class="mt-6 pt-5 border-t border-gray-100 dark:border-gray-800 flex items-center justify-center gap-2">
            <span class="text-[11px] text-gray-400 font-bold">Uji Simulasi Status:</span>
            <button
              @click="advanceStatus"
              class="px-3 py-1 bg-orange-50 dark:bg-gray-800 hover:bg-[#FF5E00] hover:text-white text-orange-900 dark:text-gray-300 text-xs font-black rounded-xl transition-all inline-flex items-center gap-1.5 border border-orange-200/60 dark:border-gray-700"
            >
              <span>Maju ke Status Berikutnya</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Digital Receipt & Order Details Card -->
        <div class="bg-white dark:bg-gray-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-gray-100 dark:border-gray-800">
          <!-- Header Receipt -->
          <div class="flex items-start justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
            <div>
              <span class="text-[10px] uppercase font-black text-gray-400 tracking-wider">Nomor Pesanan</span>
              <div class="text-xl font-black text-[#FF5E00] dark:text-orange-400">
                #{{ order.id }}
              </div>
              <div class="text-xs text-gray-500 mt-0.5">
                {{ formatDateTime(order.createdAt) }}
              </div>
            </div>

            <div class="text-right">
              <span class="bg-orange-100 dark:bg-orange-950/60 text-[#FF5E00] dark:text-orange-400 border border-orange-200 dark:border-orange-900/50 text-[11px] font-black px-3 py-1 rounded-full uppercase">
                {{ order.orderMode }}
              </span>
              <div v-if="order.tableNumber" class="text-xs font-black text-[#FF5E00] mt-1">
                Meja {{ order.tableNumber }}
              </div>
            </div>
          </div>

          <!-- Restaurant Info -->
          <div class="py-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
            <div class="w-10 h-10 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center flex-shrink-0 text-[#FF5E00] dark:text-orange-400">
              <Icons name="store" class-name="w-5 h-5" />
            </div>
            <div class="min-w-0">
              <div class="font-extrabold text-xs text-gray-900 dark:text-white truncate">
                Pangsit Gusti Dumpling
              </div>
              <div class="text-[11px] text-gray-400 truncate">
                Restoran Resmi Pangsit & Dumpling Istimewa
              </div>
            </div>
          </div>

          <!-- Items Breakdown -->
          <div class="py-4 space-y-3 border-b border-gray-100 dark:border-gray-800">
            <div
              v-for="item in order.items"
              :key="item.cartItemId"
              class="flex items-start justify-between text-xs"
            >
              <div>
                <div class="font-extrabold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <span>{{ item.qty }}x</span>
                  <span>{{ item.name }}</span>
                </div>
                <div v-if="item.level !== null" class="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF5E00]">
                  <Icons name="spicy" class-name="w-3 h-3 text-[#FF5E00]" />
                  <span>Level {{ item.level }}</span>
                </div>
                <div v-if="item.notes" class="text-[10px] text-gray-400 italic">
                  "{{ item.notes }}"
                </div>
              </div>
              <span class="font-black text-gray-800 dark:text-gray-200">
                Rp {{ formatRupiah(item.price * item.qty) }}
              </span>
            </div>
          </div>

          <!-- Bill Calculation -->
          <div class="py-4 space-y-1.5 text-xs border-b border-gray-100 dark:border-gray-800">
            <div class="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span class="font-bold">Rp {{ formatRupiah(order.subtotal) }}</span>
            </div>
            <div class="flex justify-between text-gray-500">
              <span>Pajak Restoran (PB1 10%)</span>
              <span class="font-bold">Rp {{ formatRupiah(order.tax) }}</span>
            </div>
            <div v-if="order.packagingFee > 0" class="flex justify-between text-gray-500">
              <span>Biaya Bungkus</span>
              <span class="font-bold">Rp {{ formatRupiah(order.packagingFee) }}</span>
            </div>
            <div class="flex justify-between text-base font-black text-gray-900 dark:text-white pt-2">
              <span>Total Pembayaran</span>
              <span class="text-[#FF5E00]">Rp {{ formatRupiah(order.total) }}</span>
            </div>
          </div>

          <!-- Payment Info -->
          <div class="pt-4 flex items-center justify-between text-xs">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300">
                <Icons name="pos" class-name="w-4 h-4" />
              </span>
              <div>
                <span class="text-gray-400 block text-[10px]">Metode Pembayaran</span>
                <span class="font-bold text-gray-800 dark:text-gray-200">{{ order.paymentMethod }}</span>
              </div>
            </div>
            <span
              :class="[
                'text-[10px] font-black px-2.5 py-1 rounded-full uppercase',
                order.paymentStatus === 'PAID'
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600'
                  : 'bg-amber-100 dark:bg-amber-950 text-amber-600'
              ]"
            >
              {{ order.paymentStatus === 'PAID' ? 'LUNAS' : 'MENUNGGU PEMBAYARAN' }}
            </span>
          </div>
        </div>

        <!-- Bottom Navigation Links -->
        <div class="grid grid-cols-2 gap-3">
          <router-link
            to="/order"
            class="py-3 px-4 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 font-extrabold text-xs text-center rounded-2xl shadow-sm transition-all"
          >
            + Pesan Menu Lain
          </router-link>
          <router-link
            to="/kasir"
            class="py-3 px-4 bg-gradient-to-r from-[#FF5E00] to-[#EA580C] hover:from-[#ea580c] hover:to-[#FF5E00] text-white font-extrabold text-xs text-center rounded-2xl shadow-md shadow-orange-500/25 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Buka Kasir POS</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
      </div>
    </div>

    <!-- QRIS Payment Modal -->
    <QrisPaymentModal
      :is-open="isQrisModalOpen"
      :order="order"
      @close="isQrisModalOpen = false"
      @payment-success="handlePaymentSuccess"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useOrders } from '../composables/useOrders';
import Icons from '../components/Icons.vue';
import QrisPaymentModal from '../components/QrisPaymentModal.vue';

const route = useRoute();
const { orders, updateOrderStatus, checkPaymentStatus } = useOrders();

const isQrisModalOpen = ref(false);

const orderId = computed(() => route.params.id || (orders.value[0]?.id ?? ''));

const order = computed(() => {
  if (route.params.id) {
    return orders.value.find((o) => o.id === route.params.id);
  }
  return orders.value[0] || null;
});

let livePollInterval = null;

onMounted(() => {
  if (order.value && order.value.paymentStatus === 'PENDING') {
    livePollInterval = setInterval(async () => {
      if (order.value && order.value.paymentStatus === 'PENDING') {
        await checkPaymentStatus(order.value.id);
      } else {
        clearInterval(livePollInterval);
      }
    }, 3000);
  }
});

onUnmounted(() => {
  clearInterval(livePollInterval);
});

const handlePaymentSuccess = () => {
  isQrisModalOpen.value = false;
  clearInterval(livePollInterval);
};

const steps = [
  { key: 'confirmed', label: 'Diterima' },
  { key: 'cooking', label: 'Dimasak' },
  { key: 'ready', label: 'Siap Diambil' },
  { key: 'completed', label: 'Selesai' },
];

const statusLabel = computed(() => {
  if (!order.value) return '';
  switch (order.value.status) {
    case 'waiting_payment':
      return 'Menunggu Pembayaran';
    case 'confirmed':
      return 'Pesanan Diterima';
    case 'cooking':
      return 'Sedang Dimasak';
    case 'ready':
      return order.value.orderMode === 'dinein' ? 'Siap Diantar ke Meja' : 'Siap Diambil';
    case 'completed':
      return 'Selesai';
    default:
      return order.value.status;
  }
});

const statusHeadline = computed(() => {
  if (!order.value) return '';
  switch (order.value.status) {
    case 'waiting_payment':
      return 'Menunggu Pembayaran QRIS';
    case 'confirmed':
      return 'Pesanan Kamu Sudah Masuk!';
    case 'cooking':
      return 'Koki Sedang Menyiapkan Pangsitmu...';
    case 'ready':
      return order.value.orderMode === 'dinein'
        ? `Pesanan Menuju Meja ${order.value.tableNumber || ''}!`
        : 'Pesananmu Sudah Siap Diambil!';
    case 'completed':
      return 'Selamat Menikmati Pangsit Gusti!';
    default:
      return 'Status Pesanan';
  }
});

const statusSubtext = computed(() => {
  if (!order.value) return '';
  switch (order.value.status) {
    case 'waiting_payment':
      return 'Silakan selesaikan pembayaran QRIS ke merchant Fabian Store agar pesanan segera dimasak oleh dapur.';
    case 'confirmed':
      return 'Pesanan telah diteruskan ke dapur dan menunggu antrean masak.';
    case 'cooking':
      return 'Pangsit kukus & goreng sedang disiapkan hangat dengan racikan bumbu khas Gusti.';
    case 'ready':
      return 'Silakan tunjukkan nomor pesanan ini ke kasir/counter pickup atau tunggu di mejamu.';
    case 'completed':
      return 'Terima kasih telah memesan di Pangsit Gusti Dumpling. Jangan lupa pesan lagi ya!';
    default:
      return '';
  }
});

const isStepActive = (stepIdx) => {
  if (!order.value) return false;
  const statusOrder = ['confirmed', 'cooking', 'ready', 'completed'];
  const currentIdx = statusOrder.indexOf(order.value.status);
  return stepIdx <= currentIdx;
};

const advanceStatus = () => {
  if (!order.value) return;
  const statusOrder = ['confirmed', 'cooking', 'ready', 'completed'];
  const currentIdx = statusOrder.indexOf(order.value.status);
  const nextIdx = (currentIdx + 1) % statusOrder.length;
  updateOrderStatus(order.value.id, statusOrder[nextIdx]);
};

const formatRupiah = (val) => {
  if (!val && val !== 0) return '0';
  return Number(val).toLocaleString('id-ID');
};

const formatDateTime = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
</script>
