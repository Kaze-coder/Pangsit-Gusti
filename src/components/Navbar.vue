<template>
  <header class="w-full bg-gradient-to-r from-[#FF5E00] via-[#FF6600] to-[#EA580C] text-white sticky top-0 z-50 shadow-lg shadow-orange-600/20 border-b border-orange-600/30 backdrop-blur-md transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-[72px] gap-3">
        <!-- Left: Brand Logo & Branch Info -->
        <div class="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <router-link to="/" class="flex-shrink-0 flex items-center group">
            <img
              src="/brand/logo.png"
              alt="Pangsit Gusti Dumpling"
              class="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </router-link>

          <!-- Tagline (strictly single line on wide screens) -->
          <div class="hidden sm:flex flex-col border-l border-white/25 pl-3 leading-tight whitespace-nowrap">
            <span class="text-[10px] font-black uppercase tracking-wider text-amber-200 whitespace-nowrap">
              Pangsit & Dumpling
            </span>
            <span class="text-xs text-white font-extrabold tracking-tight whitespace-nowrap">
              Goreng & Kuah Istimewa
            </span>
          </div>
        </div>

        <!-- Center: Primary Desktop Navigation Links (Clean & Customer-Focused) -->
        <nav class="hidden lg:flex items-center gap-1 bg-black/10 sm:bg-white/15 p-1.5 rounded-2xl border border-white/20 backdrop-blur-md flex-shrink-0">
          <router-link
            to="/"
            class="px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 text-white/95 hover:text-white hover:bg-white/20"
            active-class="!bg-white !text-[#FF5E00] shadow-md shadow-orange-950/20 font-black"
          >
            <Icons name="home" class-name="w-4 h-4" />
            <span>Beranda</span>
          </router-link>

          <router-link
            to="/order"
            class="px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 text-white/95 hover:text-white hover:bg-white/20"
            active-class="!bg-white !text-[#FF5E00] shadow-md shadow-orange-950/20 font-black"
          >
            <Icons name="menu" class-name="w-4 h-4" />
            <span>Menu & Pesan</span>
          </router-link>

          <router-link
            to="/order-status"
            class="px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 text-white/95 hover:text-white hover:bg-white/20"
            active-class="!bg-white !text-[#FF5E00] shadow-md shadow-orange-950/20 font-black"
          >
            <Icons name="receipt" class-name="w-4 h-4" />
            <span>Lacak Pesanan</span>
          </router-link>

          <!-- Role-based internal link: ONLY shown when logged in as staff -->
          <template v-if="isCashier || isAdmin">
            <div class="h-4 w-px bg-white/25 mx-1"></div>
            <router-link
              v-if="isCashier"
              to="/kasir"
              class="px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white border border-white/25"
              active-class="!bg-white !text-[#FF5E00] border-transparent font-black"
            >
              <Icons name="pos" class-name="w-3.5 h-3.5" />
              <span>Terminal POS</span>
            </router-link>
            <router-link
              v-if="isAdmin"
              to="/admin"
              class="px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 bg-amber-400/30 hover:bg-amber-400/40 text-amber-100 border border-amber-300/40"
              active-class="!bg-white !text-[#EA580C] border-transparent font-black"
            >
              <Icons name="admin" class-name="w-3.5 h-3.5" />
              <span>Admin HQ</span>
            </router-link>
          </template>
        </nav>

        <!-- Right: Actions, Theme Toggle, Auth, and Mobile Button -->
        <div class="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
          <!-- Order Now / Cart CTA -->
          <router-link
            to="/order"
            class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-orange-50 text-[#FF5E00] text-xs font-black shadow-md shadow-orange-950/15 transition-all duration-300 hover:scale-[1.02] active:scale-95 whitespace-nowrap flex-shrink-0"
          >
            <Icons name="cart" class-name="w-4 h-4 text-[#FF5E00]" />
            <span>{{ cartCount > 0 ? `Keranjang (${cartCount})` : 'Pesan Sekarang' }}</span>
          </router-link>

          <!-- User Account Area -->
          <template v-if="isAuthenticated && user">
            <!-- Customer Chip -->
            <div v-if="isCustomer" class="hidden sm:flex items-center gap-2 pl-2 border-l border-white/25 flex-shrink-0">
              <div class="flex items-center gap-2 bg-white/15 py-1.5 px-3 rounded-xl border border-white/25 text-white">
                <div class="w-6 h-6 rounded-full bg-white text-[#FF5E00] text-[10px] font-black flex items-center justify-center shadow-sm">
                  {{ user.avatar || user.name.substring(0, 2).toUpperCase() }}
                </div>
                <div class="text-xs font-bold text-white max-w-[100px] truncate leading-tight">
                  {{ user.name.split(' ')[0] }}
                </div>
              </div>
              <button
                @click="logout"
                class="w-8 h-8 rounded-lg bg-white/15 hover:bg-red-600 text-white flex items-center justify-center transition-colors flex-shrink-0 border border-white/25"
                title="Keluar / Logout"
              >
                <Icons name="logout" class-name="w-4 h-4" />
              </button>
            </div>

            <!-- Staff Chip (Kasir / Admin) -->
            <div v-else class="hidden sm:flex items-center gap-2 pl-2 border-l border-white/25 flex-shrink-0">
              <div class="text-right leading-tight whitespace-nowrap">
                <div class="text-[10px] font-black uppercase text-amber-200">
                  {{ isAdmin ? 'Admin HQ' : 'Kasir POS' }}
                </div>
                <div class="text-xs font-bold text-white max-w-[90px] truncate">
                  {{ user.name.split(' ')[0] }}
                </div>
              </div>
              <button
                @click="logout"
                class="w-8 h-8 rounded-lg bg-white/15 hover:bg-red-600 text-white flex items-center justify-center transition-colors flex-shrink-0 border border-white/25"
                title="Keluar / Logout"
              >
                <Icons name="logout" class-name="w-4 h-4" />
              </button>
            </div>
          </template>

          <!-- Guest: Masuk / Daftar -->
          <router-link
            v-else
            to="/login"
            class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-black text-white whitespace-nowrap transition-all flex-shrink-0 shadow-sm"
            title="Masuk ke Akun Pelanggan"
          >
            <Icons name="user" class-name="w-4 h-4 text-white" />
            <span>Masuk</span>
          </router-link>

          <!-- Mobile Hamburger Menu Button -->
          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white transition-colors focus:outline-none flex-shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            <Icons v-if="isMobileMenuOpen" name="close" class-name="w-5 h-5 text-white" />
            <svg v-else class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer Dropdown -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMobileMenuOpen"
        class="lg:hidden bg-gradient-to-b from-[#EA580C] to-[#C2410C] border-t border-white/20 px-4 pt-3 pb-6 space-y-2 shadow-2xl text-white"
      >
        <router-link
          to="/"
          @click="isMobileMenuOpen = false"
          class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors text-white hover:bg-white/15"
          active-class="!bg-white !text-[#FF5E00]"
        >
          <Icons name="home" class-name="w-5 h-5" />
          <span>Beranda</span>
        </router-link>

        <router-link
          to="/order"
          @click="isMobileMenuOpen = false"
          class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors text-white hover:bg-white/15"
          active-class="!bg-white !text-[#FF5E00]"
        >
          <Icons name="menu" class-name="w-5 h-5" />
          <span>Menu & Order Online</span>
        </router-link>

        <router-link
          to="/order-status"
          @click="isMobileMenuOpen = false"
          class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors text-white hover:bg-white/15"
          active-class="!bg-white !text-[#FF5E00]"
        >
          <Icons name="receipt" class-name="w-5 h-5" />
          <span>Lacak Status Pesanan</span>
        </router-link>

        <!-- Role-based mobile links -->
        <template v-if="isCashier || isAdmin">
          <div class="pt-2 border-t border-white/20 text-[11px] font-black uppercase text-amber-200 px-3">
            Internal Staf
          </div>
          <router-link
            v-if="isCashier"
            to="/kasir"
            @click="isMobileMenuOpen = false"
            class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors text-white hover:bg-white/15"
            active-class="!bg-white !text-[#FF5E00]"
          >
            <Icons name="pos" class-name="w-5 h-5" />
            <span>Kasir POS Terminal</span>
          </router-link>

          <router-link
            v-if="isAdmin"
            to="/admin"
            @click="isMobileMenuOpen = false"
            class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors text-white hover:bg-white/15"
            active-class="!bg-white !text-[#EA580C]"
          >
            <Icons name="admin" class-name="w-5 h-5" />
            <span>Admin HQ Dashboard</span>
          </router-link>
        </template>

        <div class="pt-3 border-t border-white/20 flex flex-col gap-2">
          <router-link
            to="/order"
            @click="isMobileMenuOpen = false"
            class="w-full py-3 bg-white text-[#FF5E00] hover:bg-orange-50 text-center font-black rounded-xl text-sm shadow-md flex items-center justify-center gap-2"
          >
            <Icons name="cart" class-name="w-4 h-4 text-[#FF5E00]" />
            <span>{{ cartCount > 0 ? `Keranjang (${cartCount} Menu)` : 'Pesan Sekarang' }}</span>
          </router-link>

          <div v-if="isAuthenticated && user" class="flex items-center justify-between p-3 rounded-xl bg-white/15 border border-white/20">
            <div>
              <div class="text-[10px] uppercase font-black text-amber-200">
                {{ user.role === 'customer' ? 'Akun Pelanggan' : user.role === 'admin' ? 'Admin HQ' : 'Kasir POS' }}
              </div>
              <div class="text-xs font-bold text-white">
                {{ user.name }}
              </div>
            </div>
            <button
              @click="logout(); isMobileMenuOpen = false"
              class="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700"
            >
              Keluar
            </button>
          </div>

          <router-link
            v-else
            to="/login"
            @click="isMobileMenuOpen = false"
            class="w-full py-2.5 bg-white/15 hover:bg-white/25 text-white text-center font-bold rounded-xl text-xs border border-white/25 flex items-center justify-center gap-2"
          >
            <Icons name="user" class-name="w-4 h-4 text-white" />
            <span>Masuk / Daftar Akun Pelanggan</span>
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { useAuth } from '../composables/useAuth';
import { useOrders } from '../composables/useOrders';
import Icons from './Icons.vue';

defineProps({
  showNavbar: {
    type: Boolean,
    default: true,
  },
  isScrolled: {
    type: Boolean,
    default: false,
  },
});

const { isAuthenticated, user, isCustomer, isCashier, isAdmin, logout } = useAuth();
const { cartCount } = useOrders();
const isMobileMenuOpen = ref(false);
</script>
