<template>
  <div class="min-h-screen bg-[#F8F9FA] dark:bg-gray-950 font-nunito text-gray-800 dark:text-gray-100 flex flex-col pb-24 lg:pb-0">
    <!-- Top Header -->
    <header class="sticky top-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <!-- Back & Brand -->
        <div class="flex items-center gap-3">
          <router-link
            to="/"
            class="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200 shadow-sm"
            title="Kembali ke Beranda"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </router-link>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-lg sm:text-xl tracking-tight text-[#FF5E00] dark:text-orange-400">
                Pangsit Gusti
              </span>
              <span
                :class="[
                  'text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 rounded-full',
                  orderMode === 'dinein' ? 'bg-[#FF5E00] text-white' : '',
                  orderMode === 'pickup' ? 'bg-[#EA580C] text-white' : '',
                  orderMode === 'takeaway' ? 'bg-[#F59E0B] text-gray-900' : ''
                ]"
              >
                {{ modeLabel }}
              </span>
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 font-medium">
              <span v-if="orderMode === 'dinein' && tableInput">Meja {{ tableInput }} &bull; </span>Restoran Pangsit Gusti Dumpling
            </p>
          </div>
        </div>

        <!-- Mode & Table Switcher (Desktop / Tablet) -->
        <div class="hidden sm:flex items-center gap-2">
          <div class="bg-gray-100 dark:bg-gray-800 p-1 rounded-2xl flex items-center gap-1">
            <button
              v-for="m in availableModes"
              :key="m.id"
              @click="setOrderMode(m.id)"
              :class="[
                'px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all duration-200',
                orderMode === m.id
                  ? 'bg-white dark:bg-gray-700 text-[#FF5E00] shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white'
              ]"
            >
              {{ m.label }}
            </button>
          </div>
          <div v-if="orderMode === 'dinein'" class="flex items-center gap-1.5 bg-orange-50 dark:bg-orange-950/40 text-[#FF5E00] px-3 py-1.5 rounded-xl border border-orange-200 dark:border-orange-900 text-xs font-bold">
            <span>Meja:</span>
            <input
              v-model="tableInput"
              type="text"
              placeholder="No. Meja"
              class="w-16 bg-white dark:bg-gray-800 text-center font-black rounded-lg py-0.5 border border-orange-300 dark:border-orange-800 focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
            />
          </div>
        </div>

        <!-- Quick Cart Trigger (Mobile) -->
        <div class="flex items-center gap-2 sm:hidden">
          <button
            @click="isMobileCartOpen = true"
            class="relative w-10 h-10 rounded-full flex items-center justify-center bg-[#FF5E00] text-white shadow-md active:scale-95 transition-transform"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span
              v-if="cartCount > 0"
              class="absolute -top-1 -right-1 bg-[#EA580C] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900"
            >
              {{ cartCount }}
            </span>
          </button>
        </div>
      </div>

      <!-- Mobile Mode Tabs Bar -->
      <div class="sm:hidden px-4 pb-2.5 pt-1 flex items-center justify-between gap-2 border-t border-gray-100 dark:border-gray-800">
        <div class="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl flex-1">
          <button
            v-for="m in availableModes"
            :key="m.id"
            @click="setOrderMode(m.id)"
            :class="[
              'flex-1 py-1 text-center rounded-lg text-[11px] font-extrabold transition-all',
              orderMode === m.id
                ? 'bg-white dark:bg-gray-700 text-[#FF5E00] shadow-sm'
                : 'text-gray-500 dark:text-gray-400'
            ]"
          >
            {{ m.label }}
          </button>
        </div>
        <div v-if="orderMode === 'dinein'" class="flex items-center gap-1 bg-orange-50 dark:bg-orange-950/40 text-[#FF5E00] px-2.5 py-1 rounded-xl border border-orange-200 dark:border-orange-900 text-[11px] font-bold">
          <span>Meja:</span>
          <input
            v-model="tableInput"
            type="text"
            placeholder="No."
            class="w-10 bg-white dark:bg-gray-800 text-center font-black rounded py-0.5 border border-orange-300 dark:border-orange-800 focus:outline-none"
          />
        </div>
      </div>
    </header>

    <!-- Logged in Customer Info Bar -->
    <div
      v-if="isAuthenticated && user"
      class="bg-orange-50/80 dark:bg-orange-950/30 border-b border-orange-200/60 dark:border-orange-900/40 px-4 py-2 text-xs"
    >
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-2 text-gray-700 dark:text-gray-200">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-full bg-[#FF5E00] text-white text-[10px] font-black flex items-center justify-center">
            {{ user?.avatar || 'PL' }}
          </div>
          <span>
            Memesan sebagai: <strong class="text-gray-900 dark:text-white">{{ user?.name }}</strong>
            <span class="text-gray-500 text-[11px] ml-1">({{ user?.phone || user?.email }})</span>
          </span>
        </div>
        <span class="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-[11px]">
          <svg class="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          <span>Akun Terverifikasi</span>
        </span>
      </div>
    </div>

    <!-- Main Content Container with Layout Split -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full flex flex-col lg:flex-row gap-8 items-start">
      <!-- Left/Center: Menu Catalog Column -->
      <div class="w-full lg:flex-1">
        <!-- Search & Filter Banner -->
        <div class="bg-gradient-to-r from-[#FF5E00] via-[#FF6600] to-[#EA580C] rounded-3xl p-5 sm:p-7 text-white shadow-lg mb-6 relative overflow-hidden border border-orange-400/20">
          <div class="relative z-10 max-w-lg">
            <h1 class="text-xl sm:text-2xl font-black tracking-tight mb-1">
              Pesan Langsung Tanpa Antri!
            </h1>
            <p class="text-orange-100/90 text-xs sm:text-sm font-medium mb-4">
              Pilih menu pangsit & dumpling favoritmu, atur level pedas, dan selesaikan pesanan dengan mudah.
            </p>
            <!-- Search Bar -->
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Cari pangsit goreng, dumpling kuah, es segar..."
                class="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/15 backdrop-blur-md text-white placeholder-orange-200 text-sm font-semibold border border-white/20 focus:outline-none focus:bg-white focus:text-gray-900 focus:placeholder-gray-400 shadow-inner transition-all"
              />
              <svg class="w-5 h-5 text-orange-200 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <!-- Decorative circle background -->
          <div class="absolute -right-8 -bottom-8 w-44 h-44 bg-orange-500/20 rounded-full blur-2xl pointer-events-none"></div>
        </div>

        <!-- Sticky Categories Bar -->
        <div class="sticky top-[110px] sm:top-[68px] z-30 bg-[#F8F9FA]/95 dark:bg-gray-950/95 backdrop-blur-md py-3 flex items-center gap-2 overflow-x-auto no-scrollbar mb-4">
          <button
            v-for="cat in categories"
            :key="cat.id"
            @click="activeCategory = cat.id"
            :class="[
              'px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all duration-200 flex items-center gap-2 shadow-sm',
              activeCategory === cat.id
                ? 'bg-[#FF5E00] text-white shadow-orange-500/25 scale-[1.02]'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            ]"
          >
            <Icons :name="cat.id === 'all' ? 'utensils' : cat.id === 'mie' ? 'menu' : cat.id === 'dimsum' ? 'takeaway' : 'cart'" class-name="w-4 h-4" />
            <span>{{ cat.name }}</span>
          </button>
        </div>

        <!-- Menu Item Cards Grid -->
        <div v-if="filteredMenu.length > 0" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          <div
            v-for="item in filteredMenu"
            :key="item.id"
            class="bg-white dark:bg-gray-900 rounded-3xl p-4 sm:p-5 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
          >
            <!-- Badge Popular / Out of Stock -->
            <div class="absolute top-4 left-4 z-10 flex flex-col gap-1">
              <span
                v-if="!item.isAvailable"
                class="bg-red-500 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm"
              >
                Stok Habis
              </span>
              <span
                v-else-if="item.popular"
                class="bg-[#F59E0B] text-gray-900 text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm"
              >
                Terlaris
              </span>
            </div>

            <!-- Image & Info -->
            <div>
              <div class="w-full h-44 sm:h-48 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center p-3 mb-4 overflow-hidden relative">
                <img
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                  loading="lazy"
                />
              </div>

              <div class="flex items-start justify-between gap-2 mb-1.5">
                <h3 class="font-extrabold text-base sm:text-lg text-gray-900 dark:text-white leading-tight">
                  {{ item.name }}
                </h3>
                <span class="font-black text-sm sm:text-base text-[#EA580C] dark:text-orange-400 whitespace-nowrap">
                  Rp {{ formatRupiah(item.basePrice) }}
                </span>
              </div>

              <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2 mb-4">
                {{ item.description }}
              </p>
            </div>

            <!-- Action Area -->
            <div class="pt-3 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between gap-3">
              <div class="text-xs">
                <span v-if="item.hasLevels" class="text-orange-600 dark:text-orange-400 font-bold inline-flex items-center gap-1">
                  <Icons name="spicy" class-name="w-3.5 h-3.5 text-[#FF5E00]" />
                  <span>Pilih Level (0-8)</span>
                </span>
                <span v-else class="text-gray-400 text-[11px]">
                  Menu Siap Santap
                </span>
              </div>

              <button
                @click="openItemModal(item)"
                :disabled="!item.isAvailable"
                :class="[
                  'px-4 py-2 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 flex items-center gap-1.5 shadow-sm active:scale-95',
                  item.isAvailable
                    ? 'bg-[#FF5E00] hover:bg-[#EA580C] text-white hover:shadow-orange-500/20'
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                ]"
              >
                <span>+</span>
                <span>Pesan</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="bg-white dark:bg-gray-900 rounded-3xl p-12 text-center border border-gray-100 dark:border-gray-800 my-8">
          <div class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
            <Icons name="search" class-name="w-7 h-7" />
          </div>
          <h3 class="text-lg font-black text-gray-800 dark:text-gray-200 mb-1">
            Menu Tidak Ditemukan
          </h3>
          <p class="text-sm text-gray-500 max-w-sm mx-auto mb-4">
            Tidak ada menu yang sesuai dengan kata kunci "{{ searchQuery }}". Coba cari kata kunci lain.
          </p>
          <button
            @click="searchQuery = ''; activeCategory = 'all'"
            class="px-4 py-2 bg-[#FF5E00] hover:bg-[#EA580C] text-white font-bold text-xs rounded-xl"
          >
            Reset Pencarian
          </button>
        </div>
      </div>

      <!-- Right Column: Desktop Side Cart (Visible on lg screens) -->
      <aside class="hidden lg:block w-96 sticky top-24 bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-100 dark:border-gray-800 shadow-md">
        <div class="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-4">
          <div class="flex items-center gap-2">
            <Icons name="cart" class-name="w-5 h-5 text-[#FF5E00]" />
            <h2 class="font-black text-lg text-gray-900 dark:text-white">
              Pesanan Kamu
            </h2>
          </div>
          <span class="bg-orange-100 dark:bg-orange-950/60 text-[#FF5E00] text-xs font-black px-2.5 py-1 rounded-full">
            {{ cartCount }} Menu
          </span>
        </div>

        <!-- Cart Items List -->
        <div v-if="cart.length > 0" class="max-h-[360px] overflow-y-auto pr-1 space-y-3 mb-6 no-scrollbar">
          <div
            v-for="c in cart"
            :key="c.cartItemId"
            class="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 flex items-start gap-3 relative group"
          >
            <img :src="c.image" class="w-12 h-12 rounded-xl object-contain bg-white dark:bg-gray-900 p-1 flex-shrink-0" />
            <div class="flex-1 min-w-0">
              <h4 class="font-extrabold text-sm text-gray-900 dark:text-white truncate">
                {{ c.name }}
              </h4>
              <div v-if="c.level !== null" class="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF5E00]">
                <Icons name="spicy" class-name="w-3 h-3 text-[#FF5E00]" />
                <span>Level {{ c.level }}</span>
              </div>
              <div v-if="c.notes" class="text-[10px] text-gray-500 italic truncate">
                "{{ c.notes }}"
              </div>
              <div class="font-black text-xs text-[#EA580C] dark:text-orange-400 mt-1">
                Rp {{ formatRupiah(c.price * c.qty) }}
              </div>
            </div>

            <!-- Qty Controllers -->
            <div class="flex items-center gap-1.5 bg-white dark:bg-gray-900 rounded-xl p-1 shadow-sm border border-gray-200 dark:border-gray-700">
              <button
                @click="updateCartQty(c.cartItemId, -1)"
                class="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 text-gray-700 dark:text-gray-200 font-black text-xs flex items-center justify-center transition-colors"
              >
                -
              </button>
              <span class="font-black text-xs px-1 min-w-[16px] text-center">{{ c.qty }}</span>
              <button
                @click="updateCartQty(c.cartItemId, 1)"
                class="w-6 h-6 rounded-lg bg-[#FF5E00] text-white font-black text-xs flex items-center justify-center transition-colors"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <!-- Empty Cart Desktop -->
        <div v-else class="text-center py-10 text-gray-400">
          <div class="w-12 h-12 mx-auto mb-2 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
            <Icons name="menu" class-name="w-6 h-6" />
          </div>
          <p class="text-xs font-bold">Keranjang masih kosong</p>
          <p class="text-[11px] text-gray-400">Pilih menu lezat di samping untuk memulai pesanan.</p>
        </div>

        <!-- Bill Breakdown -->
        <div v-if="cart.length > 0" class="border-t border-gray-100 dark:border-gray-800 pt-4 space-y-2 text-xs">
          <div class="flex justify-between text-gray-600 dark:text-gray-400">
            <span>Subtotal</span>
            <span class="font-bold">Rp {{ formatRupiah(cartSubtotal) }}</span>
          </div>
          <div class="flex justify-between text-gray-600 dark:text-gray-400">
            <span>Pajak Restoran (PB1 10%)</span>
            <span class="font-bold">Rp {{ formatRupiah(cartTax) }}</span>
          </div>
          <div v-if="packagingFee > 0" class="flex justify-between text-gray-600 dark:text-gray-400">
            <span>Biaya Bungkus (Takeaway)</span>
            <span class="font-bold">Rp {{ formatRupiah(packagingFee) }}</span>
          </div>
          <div class="flex justify-between text-base font-black text-gray-900 dark:text-white pt-2 border-t border-gray-100 dark:border-gray-800">
            <span>Total Pembayaran</span>
            <span class="text-[#FF5E00]">Rp {{ formatRupiah(grandTotal) }}</span>
          </div>

          <button
            @click="openCheckoutModal"
            class="w-full mt-4 py-3.5 bg-[#FF5E00] hover:bg-[#EA580C] text-white font-black rounded-2xl shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <span>{{ isAuthenticated ? 'Lanjut Pembayaran' : 'Masuk & Lanjut Pembayaran' }}</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </aside>
    </main>

    <!-- Mobile Bottom Cart Sticky Bar -->
    <div
      v-if="cartCount > 0"
      class="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md p-3 px-4 border-t border-gray-100 dark:border-gray-800 shadow-[0_-8px_20px_rgba(0,0,0,0.08)] flex items-center justify-between gap-4"
    >
      <div @click="isMobileCartOpen = true" class="flex items-center gap-3 cursor-pointer">
        <div class="relative w-11 h-11 rounded-2xl bg-[#FF5E00] text-white flex items-center justify-center shadow-md shadow-orange-500/25">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span class="absolute -top-1.5 -right-1.5 bg-[#EA580C] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
            {{ cartCount }}
          </span>
        </div>
        <div>
          <div class="text-[11px] text-gray-500 font-bold uppercase">Total Estimasi</div>
          <div class="text-base font-black text-gray-900 dark:text-white leading-tight">
            Rp {{ formatRupiah(grandTotal) }}
          </div>
        </div>
      </div>

      <button
        @click="openCheckoutModal"
        class="bg-[#FF5E00] hover:bg-[#EA580C] text-white font-black text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-md shadow-orange-500/25 active:scale-95 transition-all flex items-center gap-1.5"
      >
        <span>{{ isAuthenticated ? 'Checkout' : 'Masuk & Pesan' }}</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>

    <!-- Modal: Item Customizer (Spicy Level & Notes) -->
    <Teleport to="body">
      <div
        v-if="activeItemModal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      >
        <div class="bg-white dark:bg-gray-900 rounded-[36px] max-w-md w-full p-6 shadow-2xl border border-gray-100 dark:border-gray-800 animate-scale-up">
          <div class="flex justify-between items-start mb-4">
            <div class="flex items-center gap-3">
              <img :src="activeItemModal.image" class="w-16 h-16 rounded-2xl object-contain bg-gray-50 dark:bg-gray-800 p-2" />
              <div>
                <h3 class="font-extrabold text-lg text-gray-900 dark:text-white leading-tight">
                  {{ activeItemModal.name }}
                </h3>
                <span class="font-black text-sm text-[#EA580C] dark:text-orange-400">
                  Rp {{ formatRupiah(modalCalculatedPrice) }}
                </span>
              </div>
            </div>
            <button
              @click="closeItemModal"
              class="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 flex items-center justify-center transition-colors"
              title="Tutup"
            >
              <Icons name="close" class-name="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <!-- Level Selector if applicable -->
          <div v-if="activeItemModal.hasLevels" class="mb-5">
            <label class="block text-xs font-black uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
              Pilih Tingkat Kepedasan
            </label>
            <div class="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              <div
                v-for="lvl in activeItemModal.levels"
                :key="lvl.level"
                @click="selectedLevel = lvl"
                :class="[
                  'p-3 rounded-2xl border text-xs font-extrabold cursor-pointer transition-all flex flex-col justify-between',
                  selectedLevel?.level === lvl.level
                    ? 'border-[#FF5E00] bg-orange-50 dark:bg-orange-950/40 text-[#FF5E00]'
                    : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 text-gray-700 dark:text-gray-300'
                ]"
              >
                <div class="flex items-center justify-between">
                  <span>Level {{ lvl.level }}</span>
                  <span v-if="lvl.priceAdd > 0" class="text-[10px] text-gray-500">+Rp {{ formatRupiah(lvl.priceAdd) }}</span>
                </div>
                <div class="text-[10px] font-medium opacity-80 mt-1">
                  {{ lvl.name }}
                </div>
              </div>
            </div>
          </div>

          <!-- Notes Area -->
          <div class="mb-5">
            <label class="block text-xs font-black uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">
              Catatan Khusus (Opsional)
            </label>
            <input
              v-model="itemNotes"
              type="text"
              placeholder="Contoh: jangan pakai daun bawang, banyakin pangsit"
              class="w-full px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00]"
            />
          </div>

          <!-- Qty and Add Button -->
          <div class="flex items-center justify-between gap-4 pt-3 border-t border-gray-100 dark:border-gray-800">
            <div class="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1.5 rounded-2xl">
              <button
                @click="modalQty = Math.max(1, modalQty - 1)"
                class="w-8 h-8 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-white font-black text-sm flex items-center justify-center shadow-sm"
              >
                -
              </button>
              <span class="font-black text-sm px-2">{{ modalQty }}</span>
              <button
                @click="modalQty++"
                class="w-8 h-8 rounded-xl bg-[#FF5E00] text-white font-black text-sm flex items-center justify-center shadow-sm"
              >
                +
              </button>
            </div>

            <button
              @click="confirmAddToCart"
              class="flex-1 py-3 px-4 bg-[#FF5E00] hover:bg-[#EA580C] text-white font-black text-sm rounded-2xl shadow-lg shadow-orange-500/25 active:scale-95 transition-all text-center"
            >
              Tambah (Rp {{ formatRupiah(modalCalculatedPrice * modalQty) }})
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Modal: Mobile Cart Drawer -->
    <Teleport to="body">
      <div
        v-if="isMobileCartOpen"
        class="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end"
      >
        <div class="bg-white dark:bg-gray-900 rounded-t-[36px] p-6 max-h-[85vh] flex flex-col shadow-2xl">
          <div class="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800 mb-4">
            <div class="flex items-center gap-2">
              <Icons name="cart" class-name="w-5 h-5 text-[#FF5E00]" />
              <h3 class="font-black text-lg text-gray-900 dark:text-white">
                Rincian Keranjang ({{ cartCount }})
              </h3>
            </div>
            <button
              @click="isMobileCartOpen = false"
              class="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 transition-colors"
              title="Tutup"
            >
              <Icons name="close" class-name="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <!-- Items Scroll -->
          <div class="flex-1 overflow-y-auto space-y-3 mb-4 pr-1">
            <div
              v-for="c in cart"
              :key="c.cartItemId"
              class="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3"
            >
              <div class="flex-1 min-w-0">
                <h4 class="font-extrabold text-sm text-gray-900 dark:text-white truncate">
                  {{ c.name }}
                </h4>
                <div v-if="c.level !== null" class="inline-flex items-center gap-1 text-xs font-bold text-[#FF5E00]">
                  <Icons name="spicy" class-name="w-3 h-3 text-[#FF5E00]" />
                  <span>Level {{ c.level }}</span>
                </div>
                <div v-if="c.notes" class="text-[10px] text-gray-400 italic truncate">
                  "{{ c.notes }}"
                </div>
                <div class="font-black text-xs text-[#EA580C] dark:text-orange-400 mt-0.5">
                  Rp {{ formatRupiah(c.price * c.qty) }}
                </div>
              </div>

              <div class="flex items-center gap-1.5 bg-white dark:bg-gray-900 rounded-xl p-1 shadow-sm border border-gray-200 dark:border-gray-700">
                <button
                  @click="updateCartQty(c.cartItemId, -1)"
                  class="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-black text-xs flex items-center justify-center"
                >
                  -
                </button>
                <span class="font-black text-xs px-1 min-w-[16px] text-center">{{ c.qty }}</span>
                <button
                  @click="updateCartQty(c.cartItemId, 1)"
                  class="w-6 h-6 rounded-lg bg-[#FF5E00] text-white font-black text-xs flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <!-- Summary & CTA -->
          <div class="border-t border-gray-100 dark:border-gray-800 pt-3 space-y-1.5 text-xs mb-4">
            <div class="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span class="font-bold">Rp {{ formatRupiah(cartSubtotal) }}</span>
            </div>
            <div class="flex justify-between text-gray-500">
              <span>PB1 10%</span>
              <span class="font-bold">Rp {{ formatRupiah(cartTax) }}</span>
            </div>
            <div v-if="packagingFee > 0" class="flex justify-between text-gray-500">
              <span>Biaya Bungkus</span>
              <span class="font-bold">Rp {{ formatRupiah(packagingFee) }}</span>
            </div>
            <div class="flex justify-between text-base font-black text-gray-900 dark:text-white pt-2 border-t border-gray-100 dark:border-gray-800">
              <span>Total</span>
              <span class="text-[#FF5E00]">Rp {{ formatRupiah(grandTotal) }}</span>
            </div>
          </div>

          <button
            @click="openCheckoutModal"
            class="w-full py-3.5 bg-[#FF5E00] text-white font-black rounded-2xl shadow-lg shadow-orange-500/25 active:scale-95 transition-all text-center"
          >
            {{ isAuthenticated ? 'Lanjut ke Pembayaran' : 'Masuk & Lanjut Pembayaran' }}
          </button>
        </div>
      </div>
    </Teleport>

    <!-- Modal: Checkout & Payment Simulation -->
    <Teleport to="body">
      <div
        v-if="isCheckoutModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      >
        <div class="bg-white dark:bg-gray-900 rounded-[36px] max-w-lg w-full p-6 shadow-2xl border border-gray-100 dark:border-gray-800 max-h-[90vh] flex flex-col">
          <div class="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800 mb-4">
            <div>
              <h3 class="font-black text-lg text-gray-900 dark:text-white">
                Konfirmasi & Pembayaran
              </h3>
              <p class="text-xs text-gray-400">
                Pilih metode pembayaran untuk menyelesaikan order di gerai {{ currentBranch?.nama_ops || 'Pangsit Gusti' }}
              </p>
            </div>
            <button
              @click="isCheckoutModalOpen = false"
              class="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 transition-colors"
              title="Tutup"
            >
              <Icons name="close" class-name="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <div class="flex-1 overflow-y-auto space-y-5 pr-1">
            <!-- Customer Details Input (Verified) -->
            <div class="bg-gray-50 dark:bg-gray-800/60 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-3">
              <div class="flex items-center justify-between">
                <h4 class="text-xs font-black uppercase text-gray-500">Data Pemesan</h4>
                <span class="text-[10px] bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                  <svg class="w-3 h-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <span>Akun Terverifikasi</span>
                </span>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-gray-600 dark:text-gray-300 mb-1">Nama Pemesan</label>
                <input
                  v-model="customerName"
                  type="text"
                  required
                  placeholder="Nama pemesan"
                  class="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00]"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-gray-600 dark:text-gray-300 mb-1">Nomor WhatsApp / HP</label>
                <input
                  v-model="customerPhone"
                  type="tel"
                  required
                  placeholder="0812xxxx"
                  class="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00]"
                />
              </div>
            </div>

            <!-- Payment Method Selector -->
            <div>
              <h4 class="text-xs font-black uppercase text-gray-500 mb-2.5">Pilih Metode Pembayaran</h4>
              <div class="grid grid-cols-2 gap-2.5">
                <div
                  v-for="pm in paymentMethods"
                  :key="pm.id"
                  @click="selectedPayment = pm.id"
                  :class="[
                    'p-3 rounded-2xl border cursor-pointer transition-all flex items-center gap-3',
                    selectedPayment === pm.id
                      ? 'border-[#FF5E00] bg-orange-50 dark:bg-orange-950/40 text-[#FF5E00]'
                      : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                  ]"
                >
                  <div class="w-8 h-8 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center font-black text-xs text-[#FF5E00] border border-orange-200 dark:border-orange-900/60 shadow-sm flex-shrink-0">
                    {{ pm.tag }}
                  </div>
                  <div>
                    <div class="font-black text-xs">{{ pm.name }}</div>
                    <div class="text-[10px] opacity-70">{{ pm.desc }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Total Review -->
            <div class="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-2xl border border-orange-200 dark:border-orange-900 flex items-center justify-between">
              <div>
                <div class="text-xs text-[#FF5E00] font-bold">Total yang Harus Dibayar</div>
                <div class="text-xl font-black text-gray-900 dark:text-white">
                  Rp {{ formatRupiah(grandTotal) }}
                </div>
              </div>
              <span class="text-[10px] font-bold bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-gray-600 dark:text-gray-300 shadow-sm">
                {{ modeLabel }}
              </span>
            </div>
          </div>

          <!-- Checkout Confirm Button -->
          <div class="pt-4 border-t border-gray-100 dark:border-gray-800 mt-2">
            <button
              @click="processPayment"
              :disabled="isProcessingPayment"
              class="w-full py-3.5 bg-[#FF5E00] hover:bg-[#EA580C] text-white font-black text-sm rounded-2xl shadow-lg shadow-orange-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span v-if="isProcessingPayment" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span>{{ isProcessingPayment ? 'Memproses Pesanan...' : (['QRIS', 'GoPay', 'ShopeePay'].includes(selectedPayment) ? 'Lanjut ke QRIS' : 'Bayar Sekarang') }}</span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Dedicated Interactive QRIS Payment Modal -->
    <QrisPaymentModal
      :is-open="isQrisModalOpen"
      :order="activeQrisOrder"
      @close="handleQrisClose"
      @payment-success="handleQrisSuccess"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import { useMenu } from '../composables/useMenu';
import { useOrders } from '../composables/useOrders';
import Icons from '../components/Icons.vue';
import QrisPaymentModal from '../components/QrisPaymentModal.vue';

const route = useRoute();
const router = useRouter();
const { isAuthenticated, user } = useAuth();

const { categories, menuItems } = useMenu();
const {
  cart,
  cartCount,
  cartSubtotal,
  cartTax,
  calculateGrandTotal,
  addToCart,
  updateCartQty,
  createOrder,
} = useOrders();

// State
const orderMode = ref('pickup'); // 'pickup', 'dinein', 'takeaway'
const tableInput = ref('');
const searchQuery = ref('');
const activeCategory = ref('all');
const isMobileCartOpen = ref(false);
const isCheckoutModalOpen = ref(false);
const isProcessingPayment = ref(false);
const isQrisModalOpen = ref(false);
const activeQrisOrder = ref(null);

// Item Customizer Modal State
const activeItemModal = ref(null);
const selectedLevel = ref(null);
const itemNotes = ref('');
const modalQty = ref(1);

// Checkout State
const customerName = ref('');
const customerPhone = ref('');
const selectedPayment = ref('QRIS');

const syncCustomerInfo = () => {
  if (user.value) {
    customerName.value = user.value.name || 'Pelanggan Pangsit Gusti';
    customerPhone.value = user.value.phone || '';
  } else {
    customerName.value = 'Pelanggan Pangsit Gusti';
    customerPhone.value = '';
  }
};

watch(user, () => {
  syncCustomerInfo();
}, { immediate: true });

const availableModes = [
  { id: 'pickup', label: 'Pick Up' },
  { id: 'dinein', label: 'Dine In' },
  { id: 'takeaway', label: 'Take Away' },
];

const paymentMethods = [
  { id: 'QRIS', name: 'QRIS Instant', tag: 'QR', desc: 'Scan via BCA / GoPay / OVO' },
  { id: 'GoPay', name: 'GoPay', tag: 'GP', desc: 'Aplikasi GoPay' },
  { id: 'ShopeePay', name: 'ShopeePay', tag: 'SP', desc: 'Saldo ShopeePay' },
  { id: 'Cash', name: 'Bayar di Kasir', tag: 'RP', desc: 'Tunai di Kasir' },
];

const modeLabel = computed(() => {
  if (orderMode.value === 'dinein') {
    return tableInput.value ? `Dine In (Meja ${tableInput.value})` : 'Dine In';
  }
  if (orderMode.value === 'takeaway') return 'Take Away';
  return 'Pick Up';
});

const packagingFee = computed(() => {
  return orderMode.value === 'takeaway' || orderMode.value === 'pickup' ? 2000 : 0;
});

const grandTotal = computed(() => {
  return calculateGrandTotal(orderMode.value);
});

const filteredMenu = computed(() => {
  return menuItems.value.filter((item) => {
    const matchCat = activeCategory.value === 'all' || item.category === activeCategory.value;
    const matchSearch =
      !searchQuery.value.trim() ||
      item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.value.toLowerCase());
    return matchCat && matchSearch;
  });
});

const modalCalculatedPrice = computed(() => {
  if (!activeItemModal.value) return 0;
  const base = activeItemModal.value.basePrice;
  const add = selectedLevel.value?.priceAdd || 0;
  return base + add;
});

onMounted(() => {
  // Query params initialization
  if (route.query.mode) {
    orderMode.value = route.query.mode;
  }
  if (route.query.table) {
    tableInput.value = route.query.table;
  }
});

const setOrderMode = (mode) => {
  orderMode.value = mode;
};

const openItemModal = (item) => {
  activeItemModal.value = item;
  selectedLevel.value = item.hasLevels && item.levels?.length ? item.levels[0] : null;
  itemNotes.value = '';
  modalQty.value = 1;
};

const closeItemModal = () => {
  activeItemModal.value = null;
};

const confirmAddToCart = () => {
  if (activeItemModal.value) {
    addToCart(activeItemModal.value, selectedLevel.value, itemNotes.value, modalQty.value);
    closeItemModal();
  }
};

const openCheckoutModal = () => {
  if (cart.value.length === 0) return;
  isMobileCartOpen.value = false;

  if (!isAuthenticated.value) {
    router.push({
      path: '/login',
      query: { redirect: router.currentRoute.value.fullPath || '/order' },
    });
    return;
  }

  syncCustomerInfo();
  isCheckoutModalOpen.value = true;
};

const processPayment = async () => {
  isProcessingPayment.value = true;

  try {
    const newOrder = await createOrder({
      orderMode: orderMode.value,
      tableNumber: tableInput.value,
      customerName: customerName.value || user.value?.name || 'Pelanggan Pangsit Gusti',
      customerPhone: customerPhone.value || user.value?.phone || '',
      paymentMethod: selectedPayment.value,
    });

    isProcessingPayment.value = false;
    isCheckoutModalOpen.value = false;

    if (!newOrder) return;

    const isQrisFamily = ['QRIS', 'GoPay', 'ShopeePay'].includes(selectedPayment.value);
    if (isQrisFamily) {
      activeQrisOrder.value = newOrder;
      isQrisModalOpen.value = true;
    } else {
      router.push(`/order-status/${newOrder.id}`);
    }
  } catch (err) {
    console.error('[Order] processPayment error:', err);
    isProcessingPayment.value = false;
  }
};

const handleQrisSuccess = (updatedOrder) => {
  setTimeout(() => {
    isQrisModalOpen.value = false;
    router.push(`/order-status/${updatedOrder?.id || activeQrisOrder.value?.id}`);
  }, 1800);
};

const handleQrisClose = () => {
  isQrisModalOpen.value = false;
  if (activeQrisOrder.value) {
    router.push(`/order-status/${activeQrisOrder.value.id}`);
  }
};

const formatRupiah = (val) => {
  if (!val && val !== 0) return '0';
  return Number(val).toLocaleString('id-ID');
};
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@keyframes scaleUp {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
.animate-scale-up {
  animation: scaleUp 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
