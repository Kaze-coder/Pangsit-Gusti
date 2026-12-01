<template>
  <div class="min-h-screen bg-[#F8F9FA] dark:bg-gray-950 font-nunito flex items-center justify-center p-4 sm:p-6 text-gray-800 dark:text-gray-100">
    <div class="max-w-md w-full bg-white dark:bg-gray-900 rounded-[36px] p-6 sm:p-8 shadow-xl border border-gray-100 dark:border-gray-800 relative overflow-hidden">
      <!-- Top Decorative Accent -->
      <div class="h-2 bg-gradient-to-r from-[#EA580C] via-[#FF5E00] to-[#F59E0B] absolute top-0 left-0 right-0"></div>

      <!-- Logo & Heading -->
      <div class="text-center mb-6 pt-2">
        <router-link to="/" class="inline-block mb-3">
          <div class="inline-flex items-center justify-center px-4 py-2 rounded-2xl bg-gradient-to-r from-[#FF5E00] to-[#EA580C] shadow-md shadow-orange-500/25">
            <img src="/brand/logo.png" class="h-10 sm:h-12 mx-auto object-contain" alt="Pangsit Gusti Dumpling" />
          </div>
        </router-link>
        <h1 class="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
          {{ activeTab === 'customer' ? 'Akun Pelanggan Pangsit Gusti' : 'Portal Manajemen Internal' }}
        </h1>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {{ activeTab === 'customer' ? 'Masuk atau daftar untuk memesan menu & melacak status pesanan realtime' : 'Akses khusus staf kasir POS & admin operasional Pangsit Gusti Dumpling' }}
        </p>
      </div>

      <!-- Tabs Selector: Pelanggan vs Staf Internal -->
      <div class="flex items-center gap-1.5 p-1 bg-gray-100 dark:bg-gray-800 rounded-2xl mb-5">
        <button
          type="button"
          @click="switchTab('customer')"
          :class="[
            'flex-1 py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5',
            activeTab === 'customer'
              ? 'bg-[#FF5E00] text-white shadow-md shadow-orange-500/25'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          ]"
        >
          <Icons name="user" class-name="w-3.5 h-3.5" />
          <span>Pelanggan</span>
        </button>

        <button
          type="button"
          @click="switchTab('staff')"
          :class="[
            'flex-1 py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5',
            activeTab === 'staff'
              ? 'bg-[#EA580C] text-white shadow-md'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          ]"
        >
          <Icons name="admin" class-name="w-3.5 h-3.5" />
          <span>Staf Internal</span>
        </button>
      </div>

      <!-- Form Notification Alerts -->
      <div
        v-if="errorMessage"
        class="mb-4 p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-bold flex items-center gap-2"
      >
        <Icons name="alert" class-name="w-4 h-4 flex-shrink-0" />
        <span>{{ errorMessage }}</span>
      </div>

      <div
        v-if="successMessage"
        class="mb-4 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2"
      >
        <Icons name="check" class-name="w-4 h-4 flex-shrink-0" />
        <span>{{ successMessage }}</span>
      </div>

      <!-- TAB 1: CUSTOMER AUTHENTICATION (NO DEMO ACCOUNTS) -->
      <div v-if="activeTab === 'customer'" class="space-y-4">
        <!-- Sub-tabs: Masuk vs Daftar Akun Baru -->
        <div class="flex border-b border-gray-100 dark:border-gray-800 pb-2 mb-2">
          <button
            type="button"
            @click="switchCustomerSubTab('login')"
            :class="[
              'pb-2 px-3 text-xs font-black border-b-2 transition-all flex items-center gap-1.5',
              customerSubTab === 'login'
                ? 'border-[#FF5E00] text-[#FF5E00]'
                : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
            ]"
          >
            <span>Masuk Akun</span>
          </button>
          <button
            type="button"
            @click="switchCustomerSubTab('register')"
            :class="[
              'pb-2 px-3 text-xs font-black border-b-2 transition-all flex items-center gap-1.5',
              customerSubTab === 'register'
                ? 'border-[#FF5E00] text-[#FF5E00]'
                : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
            ]"
          >
            <span>Daftar Akun Baru</span>
          </button>
        </div>

        <!-- Mode A: Customer Login Form -->
        <form
          v-if="customerSubTab === 'login'"
          @submit.prevent="handleCustomerLogin"
          class="space-y-3.5"
        >
          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-1">
              Nomor WhatsApp / Email
            </label>
            <input
              v-model="customerLoginId"
              type="text"
              required
              autocomplete="username"
              placeholder="Contoh: 081234567890 atau email Anda"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300">
                Password
              </label>
            </div>
            <input
              v-model="customerLoginPass"
              type="password"
              required
              autocomplete="current-password"
              placeholder="Masukkan password akun Anda"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-3 bg-gradient-to-r from-[#FF5E00] to-[#EA580C] hover:from-[#ea580c] hover:to-[#FF5E00] text-white font-black text-sm rounded-2xl shadow-lg shadow-orange-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span v-if="isLoading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ isLoading ? 'Memverifikasi...' : 'Masuk & Lanjut Memesan' }}</span>
          </button>

          <p class="text-center text-xs text-gray-400 pt-2">
            Belum memiliki akun pelanggan?
            <button
              type="button"
              @click="switchCustomerSubTab('register')"
              class="font-black text-[#FF5E00] hover:underline ml-1"
            >
              Daftar Sekarang
            </button>
          </p>
        </form>

        <!-- Mode B: Customer Register Form -->
        <form
          v-else
          @submit.prevent="handleCustomerRegister"
          class="space-y-3.5"
        >
          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-1">
              Nama Lengkap
            </label>
            <input
              v-model="customerRegForm.name"
              type="text"
              required
              placeholder="Nama lengkap Anda"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-1">
              Nomor WhatsApp / HP Aktif
            </label>
            <input
              v-model="customerRegForm.phone"
              type="tel"
              required
              placeholder="Contoh: 081234567890"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-1">
              Buat Password
            </label>
            <input
              v-model="customerRegForm.password"
              type="password"
              required
              placeholder="Minimal 4 karakter"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-1">
              Email (Opsional)
            </label>
            <input
              v-model="customerRegForm.email"
              type="email"
              placeholder="Untuk salinan bukti pembayaran"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-3 bg-gradient-to-r from-[#FF5E00] to-[#EA580C] hover:from-[#ea580c] hover:to-[#FF5E00] text-white font-black text-sm rounded-2xl shadow-lg shadow-orange-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span v-if="isLoading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ isLoading ? 'Mendaftarkan Akun...' : 'Daftar & Langsung Memesan' }}</span>
          </button>

          <p class="text-center text-xs text-gray-400 pt-2">
            Sudah pernah mendaftar?
            <button
              type="button"
              @click="switchCustomerSubTab('login')"
              class="font-black text-[#FF5E00] hover:underline ml-1"
            >
              Masuk Akun
            </button>
          </p>
        </form>
      </div>

      <!-- TAB 2: STAFF PORTAL (KASIR & ADMIN INTERNAL) -->
      <div v-else class="space-y-5">
        <!-- Quick Staff Login Cards -->
        <div class="space-y-2">
          <div class="text-[11px] font-black uppercase text-gray-400 tracking-wider text-center">
            Pilih Akses Staf Internal
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              @click="handleQuickStaffLogin('cashier')"
              class="p-3.5 rounded-2xl border-2 border-orange-500/30 bg-orange-50/50 dark:bg-orange-950/30 hover:bg-orange-100 dark:hover:bg-orange-900/40 text-left transition-all group"
            >
              <div class="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-900/60 text-[#FF5E00] dark:text-orange-400 flex items-center justify-center mb-2">
                <Icons name="pos" class-name="w-4 h-4" />
              </div>
              <div class="font-black text-xs text-[#FF5E00] dark:text-orange-400 group-hover:underline">
                Kasir POS
              </div>
              <div class="text-[10px] text-gray-500 dark:text-gray-400">
                kasir@pangsitgusti.id
              </div>
            </button>

            <button
              type="button"
              @click="handleQuickStaffLogin('admin')"
              class="p-3.5 rounded-2xl border-2 border-stone-500/30 bg-stone-50/50 dark:bg-stone-900/40 hover:bg-stone-100 dark:hover:bg-stone-800/60 text-left transition-all group"
            >
              <div class="w-8 h-8 rounded-xl bg-orange-100 dark:bg-stone-800 text-[#EA580C] dark:text-orange-400 flex items-center justify-center mb-2">
                <Icons name="admin" class-name="w-4 h-4" />
              </div>
              <div class="font-black text-xs text-gray-900 dark:text-stone-200 group-hover:underline">
                Admin HQ
              </div>
              <div class="text-[10px] text-gray-500 dark:text-gray-400">
                admin@pangsitgusti.id
              </div>
            </button>
          </div>
        </div>

        <div class="relative my-4 text-center">
          <hr class="border-gray-200 dark:border-gray-800" />
          <span class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-900 px-3 text-[11px] text-gray-400 font-bold">
            atau verifikasi kredensial staf
          </span>
        </div>

        <!-- Manual Staff Login Form -->
        <form @submit.prevent="handleManualStaffLogin" class="space-y-3.5">
          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-1">
              Email Staf
            </label>
            <input
              v-model="staffEmail"
              type="email"
              required
              placeholder="kasir@pangsitgusti.id atau admin@pangsitgusti.id"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-1">
              Password Staf
            </label>
            <input
              v-model="staffPassword"
              type="password"
              required
              placeholder="Password staf"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00] transition-all"
            />
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-3 bg-gradient-to-r from-[#FF5E00] to-[#EA580C] hover:from-[#ea580c] hover:to-[#FF5E00] text-white font-black text-sm rounded-2xl shadow-lg shadow-orange-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span v-if="isLoading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ isLoading ? 'Memverifikasi...' : 'Masuk ke Sistem Staf' }}</span>
          </button>
        </form>
      </div>

      <!-- Back to Customer Home -->
      <div class="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 text-center">
        <router-link to="/" class="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-[#FF5E00] transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Kembali ke Beranda Utama</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import Icons from '../components/Icons.vue';

const router = useRouter();
const route = useRoute();
const { loginCustomer, registerCustomer, loginStaff, quickLoginStaff } = useAuth();

const activeTab = ref('customer'); // 'customer' or 'staff'
const customerSubTab = ref('login'); // 'login' or 'register'
const errorMessage = ref('');
const successMessage = ref('');
const isLoading = ref(false);

// Customer Login State
const customerLoginId = ref('');
const customerLoginPass = ref('');

// Customer Register State
const customerRegForm = ref({
  name: '',
  phone: '',
  email: '',
  password: '',
});

// Staff Form State
const staffEmail = ref('kasir@pangsitgusti.id');
const staffPassword = ref('kasir123');

onMounted(() => {
  if (route.query.tab === 'staff') {
    activeTab.value = 'staff';
  }
  if (route.query.mode === 'register') {
    customerSubTab.value = 'register';
  }
});

const switchTab = (tab) => {
  activeTab.value = tab;
  errorMessage.value = '';
  successMessage.value = '';
};

const switchCustomerSubTab = (subTab) => {
  customerSubTab.value = subTab;
  errorMessage.value = '';
  successMessage.value = '';
};

const redirectAfterLogin = (role) => {
  if (route.query.redirect) {
    router.push(route.query.redirect);
    return;
  }

  if (role === 'admin') {
    router.push('/admin');
  } else if (role === 'cashier') {
    router.push('/kasir');
  } else {
    router.push('/order');
  }
};

const handleCustomerLogin = async () => {
  errorMessage.value = '';
  successMessage.value = '';
  isLoading.value = true;

  try {
    const result = await loginCustomer(customerLoginId.value, customerLoginPass.value);
    if (result.success) {
      redirectAfterLogin('customer');
    } else {
      errorMessage.value = result.message;
    }
  } catch (err) {
    errorMessage.value = 'Terjadi kesalahan sistem saat masuk. Silakan coba lagi.';
  } finally {
    isLoading.value = false;
  }
};

const handleCustomerRegister = async () => {
  errorMessage.value = '';
  successMessage.value = '';
  isLoading.value = true;

  try {
    const result = await registerCustomer(customerRegForm.value);
    if (result.success) {
      redirectAfterLogin('customer');
    } else {
      errorMessage.value = result.message;
    }
  } catch (err) {
    errorMessage.value = 'Terjadi kesalahan sistem saat pendaftaran. Silakan coba lagi.';
  } finally {
    isLoading.value = false;
  }
};

const handleQuickStaffLogin = (role) => {
  errorMessage.value = '';
  successMessage.value = '';
  const result = quickLoginStaff(role);
  if (result.success) {
    redirectAfterLogin(result.user?.role || role);
  } else {
    errorMessage.value = result.message;
  }
};

const handleManualStaffLogin = async () => {
  errorMessage.value = '';
  successMessage.value = '';
  isLoading.value = true;

  try {
    const result = await loginStaff(staffEmail.value, staffPassword.value);
    if (result.success) {
      redirectAfterLogin(result.user?.role || 'cashier');
    } else {
      errorMessage.value = result.message;
    }
  } catch (err) {
    errorMessage.value = 'Terjadi kesalahan sistem saat masuk staf. Silakan coba lagi.';
  } finally {
    isLoading.value = false;
  }
};
</script>
