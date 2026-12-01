<template>
  <div class="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans antialiased flex flex-col">
    <!-- Tier 1: Brand & User Top Header Bar -->
    <header class="w-full border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
      <div class="max-w-7xl mx-auto flex h-14 items-center justify-between px-4 sm:px-6 lg:px-8">
        <!-- Brand & Identity -->
        <div class="flex items-center gap-3">
          <router-link to="/" class="flex items-center gap-2.5 group">
            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF5E00] text-white font-extrabold text-sm shadow-sm group-hover:scale-105 transition-transform">
              PG
            </div>
            <div class="flex items-center gap-2">
              <span class="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                Pangsit Gusti Dumpling
              </span>
              <span class="hidden sm:inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800">
                Admin Panel
              </span>
            </div>
          </router-link>
        </div>

        <!-- Right Side: System Status & User Actions -->
        <div class="flex items-center gap-3 sm:gap-4">
          <!-- Operational Status Pill -->
          <div class="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
            <svg class="w-3 h-3 flex-shrink-0 text-emerald-600 dark:text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span>Operasional Normal</span>
          </div>

          <!-- User Info & Logout -->
          <div class="flex items-center gap-3 border-l border-zinc-200 dark:border-zinc-800 pl-3 sm:pl-4">
            <div class="hidden md:flex flex-col text-right">
              <span class="text-xs font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">
                {{ currentUser?.name || 'Administrator' }}
              </span>
              <span class="text-[11px] text-zinc-400 leading-tight">
                {{ currentUser?.email || 'admin@pangsitgusti.id' }}
              </span>
            </div>

            <button
              @click="handleLogout"
              class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors shadow-sm"
              title="Keluar dari Admin"
            >
              <Icons name="logout" class-name="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
              <span class="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Tier 2: Sticky Sub-Navigation Tabs Bar -->
    <div class="sticky top-0 z-30 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="flex items-center gap-1.5 overflow-x-auto py-2 scrollbar-none">
          <button
            v-for="t in mainTabs"
            :key="t.id"
            @click="activeTab = t.id"
            :class="[
              'inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all flex-shrink-0',
              activeTab === t.id
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
            ]"
          >
            <Icons :name="t.icon" class-name="w-3.5 h-3.5" />
            <span>{{ t.label }}</span>
            <span
              v-if="t.id === 'stock' && lowStockCount > 0"
              class="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-white"
            >
              {{ lowStockCount }}
            </span>
            <span
              v-else-if="t.id === 'customers'"
              :class="[
                'ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold',
                activeTab === t.id ? 'bg-zinc-800 text-zinc-300 dark:bg-zinc-200 dark:text-zinc-800' : 'bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
              ]"
            >
              {{ customers.length }}
            </span>
          </button>
        </nav>
      </div>
    </div>

    <!-- Global Toast Alert Banner -->
    <div
      v-if="toastMessage"
      class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border px-4 py-3 text-xs font-semibold shadow-lg transition-all"
      :class="toastType === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200'"
    >
      <Icons :name="toastType === 'error' ? 'alert' : 'check'" class-name="w-4 h-4 flex-shrink-0" />
      <span>{{ toastMessage }}</span>
    </div>

    <!-- Main Content Workspace -->
    <main class="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6">

      <!-- ======================================================== -->
      <!-- TAB 1: OVERVIEW & RINGKASAN METRIK OPERASIONAL          -->
      <!-- ======================================================== -->
      <section v-if="activeTab === 'overview'" class="space-y-6">
        <!-- Section Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Ringkasan Kinerja Gerai
            </h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">
              Data konsolidasi transaksi, ketersediaan menu, dan aktivitas pelanggan
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              @click="activeTab = 'menu'; openAddMenuModal()"
              class="inline-flex items-center gap-1.5 rounded-md bg-[#FF5E00] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#ea580c] transition-colors"
            >
              <Icons name="plus" class-name="w-3.5 h-3.5" />
              <span>Tambah Menu</span>
            </button>
            <button
              @click="exportCsv"
              class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shadow-sm"
            >
              <Icons name="download" class-name="w-3.5 h-3.5" />
              <span>Export Laporan</span>
            </button>
          </div>
        </div>

        <!-- Metric Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- KPI 1: Real Revenue -->
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                Total Omzet Riil
              </span>
              <span class="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800">
                <Icons name="chart" class-name="w-3.5 h-3.5 text-[#FF5E00]" />
              </span>
            </div>
            <div class="mt-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Rp {{ formatRupiah(totalRevenue) }}
            </div>
            <p class="mt-1 text-xs text-zinc-500">
              Dari {{ totalOrdersCount }} transaksi terkonfirmasi
            </p>
          </div>

          <!-- KPI 2: Total Orders -->
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                Volume Transaksi
              </span>
              <span class="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800">
                <Icons name="receipt" class-name="w-3.5 h-3.5 text-amber-500" />
              </span>
            </div>
            <div class="mt-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {{ totalOrdersCount }} Pesanan
            </div>
            <p class="mt-1 text-xs text-zinc-500">
              {{ activeOrdersCount }} pesanan sedang dalam proses
            </p>
          </div>

          <!-- KPI 3: Average Order Value (AOV) -->
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                Rata-rata Order (AOV)
              </span>
              <span class="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800">
                <Icons name="pos" class-name="w-3.5 h-3.5 text-blue-500" />
              </span>
            </div>
            <div class="mt-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Rp {{ formatRupiah(aov) }}
            </div>
            <p class="mt-1 text-xs text-zinc-500">
              Estimasi nilai belanja per tiket
            </p>
          </div>

          <!-- KPI 4: Inventory & Stock Health -->
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                Status Inventaris Menu
              </span>
              <span class="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800">
                <Icons name="box" class-name="w-3.5 h-3.5 text-emerald-500" />
              </span>
            </div>
            <div class="mt-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {{ availableMenuCount }} / {{ menuItems.length }}
            </div>
            <p class="mt-1 text-xs" :class="lowStockCount > 0 ? 'text-amber-600 font-semibold' : 'text-zinc-500'">
              {{ lowStockCount > 0 ? `${lowStockCount} menu perlu restock segera` : 'Semua stok menu aman' }}
            </p>
          </div>
        </div>

        <!-- 2 Column Section: Latest Orders & Top Products -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Recent Orders Card -->
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                  Transaksi Masuk Terbaru
                </h3>
                <p class="text-xs text-zinc-500">
                  5 pesanan terkini restoran
                </p>
              </div>
              <button
                @click="activeTab = 'orders'"
                class="text-xs font-semibold text-[#FF5E00] hover:underline"
              >
                Lihat Semua
              </button>
            </div>

            <div class="divide-y divide-zinc-100 dark:divide-zinc-800">
              <div
                v-for="ord in orders.slice(0, 5)"
                :key="ord.id"
                class="py-3 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div class="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <span>{{ ord.id }}</span>
                    <span class="font-normal text-zinc-400">·</span>
                    <span class="font-medium text-zinc-600 dark:text-zinc-300">{{ ord.customerName }}</span>
                  </div>
                  <div class="text-[11px] text-zinc-400 mt-0.5">
                    {{ ord.items.length }} item · {{ formatTime(ord.createdAt) }}
                  </div>
                </div>

                <div class="text-right">
                  <div class="font-bold text-zinc-900 dark:text-zinc-100">
                    Rp {{ formatRupiah(ord.total) }}
                  </div>
                  <span
                    class="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-semibold uppercase"
                    :class="getOrderStatusBadgeClass(ord.status)"
                  >
                    {{ ord.status }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Menu Stock Overview Card -->
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                  Kesiapan Stok Produk
                </h3>
                <p class="text-xs text-zinc-500">
                  Monitoring stok bahan & porsi siap saji
                </p>
              </div>
              <button
                @click="activeTab = 'stock'"
                class="text-xs font-semibold text-[#FF5E00] hover:underline"
              >
                Kelola Stok
              </button>
            </div>

            <div class="divide-y divide-zinc-100 dark:divide-zinc-800">
              <div
                v-for="item in menuItems.slice(0, 5)"
                :key="item.id"
                class="py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <div class="flex items-center gap-3">
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="w-9 h-9 rounded-lg object-cover border border-zinc-200 dark:border-zinc-800"
                  />
                  <div>
                    <div class="font-bold text-zinc-900 dark:text-zinc-100">
                      {{ item.name }}
                    </div>
                    <div class="text-[11px] text-zinc-400">
                      Rp {{ formatRupiah(item.basePrice) }}
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-2">
                  <div class="text-right">
                    <span
                      class="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold"
                      :class="getStockBadgeClass(item.stock, item.minStock)"
                    >
                      {{ item.stock }} Porsi
                    </span>
                  </div>
                  <button
                    @click="adjustStock(item.id, 10); showToast(`Stok ${item.name} ditambah +10`)"
                    class="h-7 px-2 rounded border border-zinc-200 dark:border-zinc-700 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 text-[11px] font-semibold"
                    title="Tambah 10 Porsi"
                  >
                    +10
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ======================================================== -->
      <!-- TAB 2: KATALOG & CRUD MENU                               -->
      <!-- ======================================================== -->
      <section v-else-if="activeTab === 'menu'" class="space-y-6">
        <!-- Header & Action Controls -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Katalog & Konfigurasi Menu
            </h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">
              Tambah produk baru, edit rincian resep, harga, dan ketersediaan menu secara nasional
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              @click="resetToDefault(); showToast('Katalog menu dikembalikan ke data default')"
              class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shadow-sm"
              title="Reset ke data awal"
            >
              <Icons name="refresh" class-name="w-3.5 h-3.5" />
              <span>Reset Default</span>
            </button>
            <button
              @click="openAddMenuModal"
              class="inline-flex items-center gap-1.5 rounded-md bg-[#FF5E00] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#ea580c] transition-colors"
            >
              <Icons name="plus" class-name="w-3.5 h-3.5" />
              <span>Tambah Menu Baru</span>
            </button>
          </div>
        </div>

        <!-- Filters & Search Toolbar -->
        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <!-- Search input -->
          <div class="relative flex-1 max-w-sm">
            <input
              v-model="menuSearchQuery"
              type="text"
              placeholder="Cari nama menu atau ID..."
              class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 pl-8 text-xs placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF5E00]"
            />
            <div class="absolute left-2.5 top-2.5 text-zinc-400 pointer-events-none">
              <Icons name="search" class-name="w-4 h-4" />
            </div>
          </div>

          <!-- Category Filter Pills -->
          <div class="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
            <button
              v-for="cat in categories"
              :key="cat.id"
              @click="selectedMenuCategory = cat.id"
              :class="[
                'px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors',
                selectedMenuCategory === cat.id
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
              ]"
            >
              {{ cat.name }}
            </button>
          </div>
        </div>

        <!-- Menu Data Table (Shadcn Table) -->
        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 uppercase tracking-wider font-semibold">
                <tr>
                  <th class="py-3 px-4">Menu & Gambar</th>
                  <th class="py-3 px-4">Kategori</th>
                  <th class="py-3 px-4">Harga Dasar</th>
                  <th class="py-3 px-4">Sisa Stok</th>
                  <th class="py-3 px-4">Level Pedas</th>
                  <th class="py-3 px-4">Status Ketersediaan</th>
                  <th class="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800">
                <tr
                  v-for="item in filteredMenuItems"
                  :key="item.id"
                  class="hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40 transition-colors"
                >
                  <!-- Item info -->
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-3">
                      <img
                        :src="item.image"
                        :alt="item.name"
                        class="w-10 h-10 rounded-lg object-cover border border-zinc-200 dark:border-zinc-800 flex-shrink-0"
                      />
                      <div>
                        <div class="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                          <span>{{ item.name }}</span>
                          <span v-if="item.popular" class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                            Populer
                          </span>
                        </div>
                        <div class="text-[11px] text-zinc-400 font-mono">
                          ID: {{ item.id }}
                        </div>
                      </div>
                    </div>
                  </td>

                  <!-- Category -->
                  <td class="py-3 px-4">
                    <span class="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-700 px-2 py-0.5 text-[11px] font-medium uppercase text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800">
                      {{ item.category }}
                    </span>
                  </td>

                  <!-- Price -->
                  <td class="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                    Rp {{ formatRupiah(item.basePrice) }}
                  </td>

                  <!-- Stock count -->
                  <td class="py-3 px-4">
                    <span
                      class="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold"
                      :class="getStockBadgeClass(item.stock, item.minStock)"
                    >
                      {{ item.stock }} Porsi
                    </span>
                  </td>

                  <!-- Levels -->
                  <td class="py-3 px-4 text-zinc-500">
                    <span v-if="item.hasLevels" class="text-zinc-800 dark:text-zinc-200 font-semibold">
                      Tersedia (0-8)
                    </span>
                    <span v-else class="text-zinc-400">
                      Standar
                    </span>
                  </td>

                  <!-- Availability Toggle -->
                  <td class="py-3 px-4">
                    <button
                      @click="toggleAvailability(item.id); showToast(`Status ${item.name} diubah`)"
                      class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors border"
                      :class="item.isAvailable
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
                        : 'bg-zinc-100 text-zinc-600 border-zinc-200 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700'"
                    >
                      <span class="w-1.5 h-1.5 rounded-full" :class="item.isAvailable ? 'bg-emerald-600' : 'bg-zinc-400'"></span>
                      <span>{{ item.isAvailable ? 'Tersedia' : 'Habis / Nonaktif' }}</span>
                    </button>
                  </td>

                  <!-- Actions -->
                  <td class="py-3 px-4 text-right">
                    <div class="inline-flex items-center gap-1">
                      <button
                        @click="openEditMenuModal(item)"
                        class="p-1.5 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition-colors"
                        title="Edit Menu"
                      >
                        <Icons name="edit" class-name="w-4 h-4" />
                      </button>
                      <button
                        @click="confirmDeleteMenu(item)"
                        class="p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-950/50 text-red-600 dark:text-red-400 transition-colors"
                        title="Hapus Menu"
                      >
                        <Icons name="trash" class-name="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>

                <!-- Empty state for Menu table -->
                <tr v-if="filteredMenuItems.length === 0">
                  <td colspan="7" class="py-8 text-center text-zinc-500">
                    <p class="text-sm font-semibold">Tidak ada menu yang sesuai dengan filter.</p>
                    <button
                      @click="menuSearchQuery = ''; selectedMenuCategory = 'all'"
                      class="mt-2 text-xs font-semibold text-[#FF5E00] hover:underline"
                    >
                      Reset Filter Pencarian
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ======================================================== -->
      <!-- TAB 3: MANAJEMEN STOK & INVENTARIS                      -->
      <!-- ======================================================== -->
      <section v-else-if="activeTab === 'stock'" class="space-y-6">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Manajemen Stok & Inventaris Bahan
            </h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">
              Pantau sisa porsi siap jual, atur peringatan stok kritis, dan lakukan restock cepat
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              @click="handleBulkRestock"
              class="inline-flex items-center gap-1.5 rounded-md bg-[#FF5E00] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#ea580c] transition-colors"
            >
              <Icons name="box" class-name="w-3.5 h-3.5" />
              <span>Restock Semua Produk Kritis (+50)</span>
            </button>
          </div>
        </div>

        <!-- Quick Summary Row -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm">
            <span class="text-xs font-medium text-zinc-500 uppercase tracking-wider">Total Menu Terdaftar</span>
            <div class="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-1">{{ menuItems.length }} Menu</div>
          </div>
          <div class="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 p-4 shadow-sm">
            <span class="text-xs font-medium text-amber-700 dark:text-amber-400 uppercase tracking-wider">Stok Menipis (≤ 10 Porsi)</span>
            <div class="text-2xl font-bold text-amber-800 dark:text-amber-300 mt-1">{{ lowStockCount }} Menu</div>
          </div>
          <div class="rounded-xl border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 p-4 shadow-sm">
            <span class="text-xs font-medium text-red-700 dark:text-red-400 uppercase tracking-wider">Stok Habis (0 Porsi)</span>
            <div class="text-2xl font-bold text-red-800 dark:text-red-300 mt-1">{{ outOfStockCount }} Menu</div>
          </div>
        </div>

        <!-- Stock Table with Quick Increment Stepper -->
        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
          <div class="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-zinc-700 dark:text-zinc-300">Filter Stok:</span>
              <button
                @click="stockFilterMode = 'all'"
                :class="['px-2.5 py-1 rounded text-xs font-semibold', stockFilterMode === 'all' ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800']"
              >
                Semua ({{ menuItems.length }})
              </button>
              <button
                @click="stockFilterMode = 'low'"
                :class="['px-2.5 py-1 rounded text-xs font-semibold', stockFilterMode === 'low' ? 'bg-amber-500 text-white' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800']"
              >
                Kritis ({{ lowStockCount }})
              </button>
              <button
                @click="stockFilterMode = 'out'"
                :class="['px-2.5 py-1 rounded text-xs font-semibold', stockFilterMode === 'out' ? 'bg-red-500 text-white' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800']"
              >
                Habis ({{ outOfStockCount }})
              </button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 uppercase tracking-wider font-semibold">
                <tr>
                  <th class="py-3 px-4">Menu Produk</th>
                  <th class="py-3 px-4">Kategori</th>
                  <th class="py-3 px-4">Status Stok</th>
                  <th class="py-3 px-4">Jumlah Porsi</th>
                  <th class="py-3 px-4 text-right">Penyesuaian Cepat (+ / -)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800">
                <tr
                  v-for="item in filteredStockItems"
                  :key="item.id"
                  class="hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40"
                >
                  <td class="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                    <div class="flex items-center gap-3">
                      <img :src="item.image" class="w-8 h-8 rounded object-cover border border-zinc-200" />
                      <span>{{ item.name }}</span>
                    </div>
                  </td>
                  <td class="py-3 px-4 uppercase text-zinc-500 text-[11px] font-semibold">
                    {{ item.category }}
                  </td>
                  <td class="py-3 px-4">
                    <span
                      class="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold"
                      :class="getStockBadgeClass(item.stock, item.minStock)"
                    >
                      {{ item.stock === 0 ? 'Habis (Sold Out)' : item.stock <= item.minStock ? 'Kritis' : 'Aman' }}
                    </span>
                  </td>
                  <td class="py-3 px-4 font-bold text-base text-zinc-900 dark:text-zinc-100">
                    {{ item.stock }}
                  </td>
                  <td class="py-3 px-4 text-right">
                    <div class="inline-flex items-center gap-1.5">
                      <button
                        @click="adjustStock(item.id, -10)"
                        class="h-8 px-2 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 text-xs font-bold"
                        title="Kurangi 10"
                      >
                        -10
                      </button>
                      <button
                        @click="adjustStock(item.id, -1)"
                        class="h-8 w-8 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 text-xs font-bold"
                        title="Kurangi 1"
                      >
                        -1
                      </button>
                      <button
                        @click="adjustStock(item.id, 1)"
                        class="h-8 w-8 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 text-xs font-bold text-[#FF5E00]"
                        title="Tambah 1"
                      >
                        +1
                      </button>
                      <button
                        @click="adjustStock(item.id, 10)"
                        class="h-8 px-2 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 text-xs font-bold text-[#FF5E00]"
                        title="Tambah 10"
                      >
                        +10
                      </button>
                      <button
                        @click="adjustStock(item.id, 50)"
                        class="h-8 px-2 rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-bold hover:opacity-90"
                        title="Restock 50"
                      >
                        +50
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ======================================================== -->
      <!-- TAB 4: DATABASE PELANGGAN (CUSTOMER DATABASE)            -->
      <!-- ======================================================== -->
      <section v-else-if="activeTab === 'customers'" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Database Akun Pelanggan Terdaftar
            </h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">
              Data pelanggan tersimpan di sistem terenkripsi lokal browser. Anda dapat melihat, mencari, menambah, dan mengekspor seluruh akun.
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              @click="exportCustomersCsv"
              class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shadow-sm"
            >
              <Icons name="download" class-name="w-3.5 h-3.5" />
              <span>Export CSV Pelanggan</span>
            </button>
            <button
              @click="openAddCustomerModal"
              class="inline-flex items-center gap-1.5 rounded-md bg-[#FF5E00] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#ea580c]"
            >
              <Icons name="plus" class-name="w-3.5 h-3.5" />
              <span>Tambah Pelanggan Baru</span>
            </button>
          </div>
        </div>

        <!-- Customer Summary Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm">
            <span class="text-xs font-medium text-zinc-500 uppercase tracking-wider">Total Pelanggan Terdaftar</span>
            <div class="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-1">{{ customers.length }} Akun</div>
            <p class="text-[11px] text-zinc-400 mt-1">Dapat login via Nomor HP atau Email</p>
          </div>
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm">
            <span class="text-xs font-medium text-zinc-500 uppercase tracking-wider">Tipe Penyimpanan Database</span>
            <div class="text-2xl font-bold text-emerald-600 mt-1">Local Storage Active</div>
            <p class="text-[11px] text-zinc-400 mt-1">Tersimpan persisten di client database</p>
          </div>
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm">
            <span class="text-xs font-medium text-zinc-500 uppercase tracking-wider">Sinkronisasi Cloud Server</span>
            <div class="text-2xl font-bold text-zinc-700 dark:text-zinc-300 mt-1">Siap Integrasi</div>
            <p class="text-[11px] text-zinc-400 mt-1">Format JSON terstruktur siap dikoneksikan ke REST/Supabase</p>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 shadow-sm flex items-center justify-between gap-3">
          <div class="relative flex-1 max-w-md">
            <input
              v-model="customerSearchQuery"
              type="text"
              placeholder="Cari berdasarkan nama, nomor HP WhatsApp, atau email..."
              class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 pl-8 text-xs placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF5E00]"
            />
            <div class="absolute left-2.5 top-2.5 text-zinc-400 pointer-events-none">
              <Icons name="search" class-name="w-4 h-4" />
            </div>
          </div>
          <div class="text-xs text-zinc-500 font-medium">
            Menampilkan {{ filteredCustomers.length }} dari {{ customers.length }} pelanggan
          </div>
        </div>

        <!-- Customers Table -->
        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 uppercase tracking-wider font-semibold">
                <tr>
                  <th class="py-3 px-4">Nama Pelanggan</th>
                  <th class="py-3 px-4">Nomor WhatsApp / HP</th>
                  <th class="py-3 px-4">Alamat Email</th>
                  <th class="py-3 px-4">Tanggal Registrasi</th>
                  <th class="py-3 px-4">Aktivitas Belanja</th>
                  <th class="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800">
                <tr
                  v-for="c in filteredCustomers"
                  :key="c.id"
                  class="hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40"
                >
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-full bg-[#FF5E00]/10 text-[#FF5E00] flex items-center justify-center font-bold text-xs">
                        {{ c.avatar || c.name.substring(0, 2).toUpperCase() }}
                      </div>
                      <div>
                        <div class="font-bold text-zinc-900 dark:text-zinc-100">
                          {{ c.name }}
                        </div>
                        <div class="text-[10px] text-zinc-400 font-mono">
                          {{ c.id }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-4 font-mono font-medium text-zinc-800 dark:text-zinc-200">
                    {{ c.phone }}
                  </td>
                  <td class="py-3 px-4 text-zinc-500">
                    {{ c.email }}
                  </td>
                  <td class="py-3 px-4 text-zinc-500">
                    {{ formatDate(c.createdAt) }}
                  </td>
                  <td class="py-3 px-4">
                    <span class="inline-flex items-center rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                      {{ getCustomerOrdersCount(c.phone, c.name) }} Pesanan
                    </span>
                  </td>
                  <td class="py-3 px-4 text-right">
                    <button
                      @click="confirmDeleteCustomer(c)"
                      class="p-1.5 rounded-md hover:bg-red-50 text-red-600 transition-colors"
                      title="Hapus Pelanggan"
                    >
                      <Icons name="trash" class-name="w-4 h-4" />
                    </button>
                  </td>
                </tr>

                <tr v-if="filteredCustomers.length === 0">
                  <td colspan="6" class="py-8 text-center text-zinc-500">
                    <p class="text-sm font-semibold">Tidak ada pelanggan yang ditemukan.</p>
                    <button
                      @click="customerSearchQuery = ''"
                      class="mt-2 text-xs font-semibold text-[#FF5E00] hover:underline"
                    >
                      Bersihkan Pencarian
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ======================================================== -->
      <!-- TAB 5: LOG TRANSAKSI & STATUS ORDER                     -->
      <!-- ======================================================== -->
      <section v-else-if="activeTab === 'orders'" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Log Seluruh Pesanan & Transaksi Masuk
            </h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">
              Audit status dapur, pembayaran, dan pencetakan bukti transaksi konsumen
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              @click="exportCsv"
              class="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 shadow-sm"
            >
              <Icons name="download" class-name="w-3.5 h-3.5" />
              <span>Download Excel/CSV</span>
            </button>
          </div>
        </div>

        <!-- Filter status buttons -->
        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 shadow-sm flex items-center gap-2 overflow-x-auto">
          <button
            v-for="st in orderStatusFilters"
            :key="st.id"
            @click="selectedOrderStatus = st.id"
            :class="[
              'px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors',
              selectedOrderStatus === st.id
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
            ]"
          >
            {{ st.label }}
          </button>
        </div>

        <!-- Orders Table -->
        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 uppercase tracking-wider font-semibold">
                <tr>
                  <th class="py-3 px-4">Order ID & Waktu</th>
                  <th class="py-3 px-4">Pelanggan</th>
                  <th class="py-3 px-4">Tipe & Meja</th>
                  <th class="py-3 px-4">Total Tagihan</th>
                  <th class="py-3 px-4">Pembayaran</th>
                  <th class="py-3 px-4">Update Status Order</th>
                  <th class="py-3 px-4 text-right">Rincian</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800">
                <tr
                  v-for="ord in filteredOrders"
                  :key="ord.id"
                  class="hover:bg-zinc-50/60 dark:hover:bg-zinc-800/40"
                >
                  <td class="py-3 px-4">
                    <div class="font-bold text-zinc-900 dark:text-zinc-100">
                      {{ ord.id }}
                    </div>
                    <div class="text-[11px] text-zinc-400">
                      {{ formatTime(ord.createdAt) }}
                    </div>
                  </td>
                  <td class="py-3 px-4">
                    <div class="font-bold text-zinc-900 dark:text-zinc-100">
                      {{ ord.customerName }}
                    </div>
                    <div class="text-[11px] text-zinc-400">
                      {{ ord.customerPhone || '-' }}
                    </div>
                  </td>
                  <td class="py-3 px-4">
                    <span class="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 uppercase">
                      {{ ord.orderMode }} {{ ord.tableNumber ? `(Meja ${ord.tableNumber})` : '' }}
                    </span>
                  </td>
                  <td class="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                    Rp {{ formatRupiah(ord.total) }}
                  </td>
                  <td class="py-3 px-4">
                    <div class="space-y-1">
                      <span
                        class="inline-flex items-center rounded px-2 py-0.5 text-[10px] font-bold"
                        :class="ord.paymentStatus === 'PAID' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 animate-pulse'"
                      >
                        {{ ord.paymentMethod }} · {{ ord.paymentStatus === 'PAID' ? 'LUNAS' : 'PENDING' }}
                      </span>
                      <div v-if="ord.paymentProof">
                        <button
                          @click="openOrderDetailModal(ord)"
                          class="text-[10px] text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-bold"
                        >
                          <span>📷 Ada Bukti</span>
                        </button>
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-4">
                    <select
                      :value="ord.status"
                      @change="handleOrderStatusChange(ord.id, $event.target.value)"
                      class="h-8 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
                    >
                      <option value="waiting_payment">Menunggu QRIS (Waiting Payment)</option>
                      <option value="pending">Menunggu (Pending)</option>
                      <option value="confirmed">Dikonfirmasi (Confirmed)</option>
                      <option value="cooking">Sedang Dimasak (Cooking)</option>
                      <option value="ready">Siap Ambil (Ready)</option>
                      <option value="completed">Selesai (Completed)</option>
                      <option value="cancelled">Dibatalkan (Cancelled)</option>
                    </select>
                  </td>
                  <td class="py-3 px-4 text-right">
                    <div class="flex items-center justify-end gap-1.5">
                      <button
                        v-if="ord.paymentStatus === 'PENDING' || ord.status === 'waiting_payment'"
                        @click="handleAdminConfirmPayment(ord.id)"
                        class="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold transition-all shadow-sm flex items-center gap-1 active:scale-95"
                        title="Verifikasi QRIS Masuk"
                      >
                        <span>✓ Verifikasi</span>
                      </button>
                      <button
                        @click="openOrderDetailModal(ord)"
                        class="p-1.5 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 transition-colors"
                        title="Lihat Detail Pesanan"
                      >
                        <Icons name="eye" class-name="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>

    <!-- ======================================================== -->
    <!-- MODAL 1: TAMBAH / EDIT MENU BARU (SHADCN DIALOG)        -->
    <!-- ======================================================== -->
    <Teleport to="body">
      <div v-if="isMenuModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <!-- Backdrop -->
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" @click="isMenuModalOpen = false"></div>

        <!-- Dialog Box -->
        <div class="relative w-full max-w-lg rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-2xl z-10 space-y-4 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <h2 class="text-base font-bold text-zinc-900 dark:text-zinc-50">
              {{ editingMenuId ? 'Edit Konfigurasi Menu' : 'Tambah Menu Baru' }}
            </h2>
            <button @click="isMenuModalOpen = false" class="text-zinc-400 hover:text-zinc-700">
              <Icons name="close" class-name="w-4 h-4" />
            </button>
          </div>

          <form @submit.prevent="handleSaveMenu" class="space-y-4 text-xs">
            <!-- Nama Menu -->
            <div>
              <label class="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Nama Menu Produk *
              </label>
              <input
                v-model="menuForm.name"
                required
                type="text"
                placeholder="Contoh: Pangsit Keju Crispy"
                class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
              />
            </div>

            <!-- Kategori & Harga -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Kategori *
                </label>
                <select
                  v-model="menuForm.category"
                  class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
                >
                  <option value="mie">Mie Pedas & Gurih</option>
                  <option value="dimsum">Dimsum Renyah</option>
                  <option value="minuman">Minuman Segar</option>
                </select>
              </div>

              <div>
                <label class="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Harga Dasar (Rp) *
                </label>
                <input
                  v-model.number="menuForm.basePrice"
                  required
                  type="number"
                  min="0"
                  step="500"
                  placeholder="10500"
                  class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
                />
              </div>
            </div>

            <!-- Stok & Batas Kritis -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Stok Siap Jual (Porsi) *
                </label>
                <input
                  v-model.number="menuForm.stock"
                  required
                  type="number"
                  min="0"
                  placeholder="50"
                  class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
                />
              </div>

              <div>
                <label class="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Ambang Batas Kritis *
                </label>
                <input
                  v-model.number="menuForm.minStock"
                  required
                  type="number"
                  min="1"
                  placeholder="10"
                  class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
                />
              </div>
            </div>

            <!-- Deskripsi -->
            <div>
              <label class="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Deskripsi Singkat Menu
              </label>
              <textarea
                v-model="menuForm.description"
                rows="2"
                placeholder="Rasa gurih renyah dengan isian udang dan keju lumer..."
                class="w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
              ></textarea>
            </div>

            <!-- Image Asset Path -->
            <div>
              <label class="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                URL / Lokasi File Gambar
              </label>
              <input
                v-model="menuForm.image"
                type="text"
                placeholder="/background/gacoan.png"
                class="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
              />
            </div>

            <!-- Toggles: hasLevels & popular -->
            <div class="flex items-center gap-6 pt-1">
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  v-model="menuForm.hasLevels"
                  type="checkbox"
                  class="rounded border-zinc-300 text-[#FF5E00] focus:ring-[#FF5E00]"
                />
                <span class="font-medium text-zinc-700 dark:text-zinc-300">Pilihan Level Pedas (0-8)</span>
              </label>

              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  v-model="menuForm.popular"
                  type="checkbox"
                  class="rounded border-zinc-300 text-[#FF5E00] focus:ring-[#FF5E00]"
                />
                <span class="font-medium text-zinc-700 dark:text-zinc-300">Badge Menu Populer</span>
              </label>
            </div>

            <!-- Buttons -->
            <div class="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end gap-2">
              <button
                type="button"
                @click="isMenuModalOpen = false"
                class="px-4 py-2 rounded-md border border-zinc-200 text-zinc-700 hover:bg-zinc-100 font-semibold text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                class="px-4 py-2 rounded-md bg-[#FF5E00] text-white font-semibold text-xs hover:bg-[#ea580c] shadow-sm"
              >
                {{ editingMenuId ? 'Simpan Perubahan' : 'Buat Menu Baru' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- ======================================================== -->
    <!-- MODAL 2: KONFIRMASI HAPUS MENU                          -->
    <!-- ======================================================== -->
    <Teleport to="body">
      <div v-if="menuToDelete" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="menuToDelete = null"></div>
        <div class="relative w-full max-w-sm rounded-xl border border-zinc-200 bg-white dark:bg-zinc-900 p-5 shadow-2xl z-10 space-y-3 text-xs">
          <h3 class="text-sm font-bold text-zinc-900 dark:text-zinc-50">
            Hapus Menu {{ menuToDelete.name }}?
          </h3>
          <p class="text-zinc-500">
            Menu ini akan dihapus permanen dari katalog kasir dan halaman pemesanan online.
          </p>
          <div class="pt-2 flex justify-end gap-2">
            <button
              @click="menuToDelete = null"
              class="px-3 py-1.5 rounded-md border border-zinc-200 text-zinc-700 font-semibold"
            >
              Batal
            </button>
            <button
              @click="executeDeleteMenu"
              class="px-3 py-1.5 rounded-md bg-red-600 text-white font-semibold hover:bg-red-700"
            >
              Ya, Hapus Menu
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ======================================================== -->
    <!-- MODAL 3: TAMBAH PELANGGAN BARU (MANUAL ADMIN)           -->
    <!-- ======================================================== -->
    <Teleport to="body">
      <div v-if="isAddCustomerModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="isAddCustomerModalOpen = false"></div>
        <div class="relative w-full max-w-md rounded-xl border border-zinc-200 bg-white dark:bg-zinc-900 p-6 shadow-2xl z-10 space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-zinc-100">
            <h2 class="text-base font-bold text-zinc-900 dark:text-zinc-50">
              Tambah Data Pelanggan Baru
            </h2>
            <button @click="isAddCustomerModalOpen = false" class="text-zinc-400 hover:text-zinc-700">
              <Icons name="close" class-name="w-4 h-4" />
            </button>
          </div>

          <form @submit.prevent="handleCreateCustomer" class="space-y-3 text-xs">
            <div>
              <label class="block font-semibold text-zinc-700 mb-1">Nama Lengkap *</label>
              <input
                v-model="customerForm.name"
                required
                type="text"
                placeholder="Contoh: Rian Anggara"
                class="flex h-9 w-full rounded-md border border-zinc-200 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
              />
            </div>
            <div>
              <label class="block font-semibold text-zinc-700 mb-1">Nomor WhatsApp / HP *</label>
              <input
                v-model="customerForm.phone"
                required
                type="tel"
                placeholder="0812xxxxxxxx"
                class="flex h-9 w-full rounded-md border border-zinc-200 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
              />
            </div>
            <div>
              <label class="block font-semibold text-zinc-700 mb-1">Email</label>
              <input
                v-model="customerForm.email"
                type="email"
                placeholder="pelanggan@domain.com"
                class="flex h-9 w-full rounded-md border border-zinc-200 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
              />
            </div>
            <div>
              <label class="block font-semibold text-zinc-700 mb-1">Password Sementara</label>
              <input
                v-model="customerForm.password"
                type="text"
                placeholder="pelanggan123"
                class="flex h-9 w-full rounded-md border border-zinc-200 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF5E00]"
              />
            </div>

            <div class="pt-3 border-t border-zinc-100 flex justify-end gap-2">
              <button
                type="button"
                @click="isAddCustomerModalOpen = false"
                class="px-4 py-2 rounded-md border border-zinc-200 font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                class="px-4 py-2 rounded-md bg-[#FF5E00] text-white font-semibold hover:bg-[#ea580c]"
              >
                Simpan Pelanggan
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

    <!-- ======================================================== -->
    <!-- MODAL 4: DETAIL PESANAN / STRUK TRANSAKSI               -->
    <!-- ======================================================== -->
    <Teleport to="body">
      <div v-if="selectedOrder" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" @click="selectedOrder = null"></div>
        <div class="relative w-full max-w-md rounded-xl border border-zinc-200 bg-white dark:bg-zinc-900 p-6 shadow-2xl z-10 space-y-4 text-xs">
          <div class="flex items-center justify-between pb-3 border-b border-zinc-100">
            <div>
              <h2 class="text-sm font-bold text-zinc-900">Detail Pesanan {{ selectedOrder.id }}</h2>
              <span class="text-[11px] text-zinc-400">{{ formatTime(selectedOrder.createdAt) }}</span>
            </div>
            <button @click="selectedOrder = null" class="text-zinc-400 hover:text-zinc-700">
              <Icons name="close" class-name="w-4 h-4" />
            </button>
          </div>

          <div class="space-y-3">
            <div class="flex justify-between border-b pb-2">
              <span class="text-zinc-500">Pelanggan:</span>
              <span class="font-bold text-zinc-900">{{ selectedOrder.customerName }} ({{ selectedOrder.customerPhone || '-' }})</span>
            </div>
            <div class="flex justify-between border-b pb-2">
              <span class="text-zinc-500">Mode Pesanan:</span>
              <span class="font-bold uppercase text-zinc-900 dark:text-zinc-100">{{ selectedOrder.orderMode }} {{ selectedOrder.tableNumber ? `(Meja ${selectedOrder.tableNumber})` : '' }}</span>
            </div>
            <div class="flex justify-between border-b pb-2">
              <span class="text-zinc-500">Status Pembayaran:</span>
              <div class="text-right">
                <span
                  class="inline-flex items-center rounded px-2 py-0.5 text-[10px] font-bold"
                  :class="selectedOrder.paymentStatus === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800 animate-pulse'"
                >
                  {{ selectedOrder.paymentMethod }} · {{ selectedOrder.paymentStatus === 'PAID' ? 'LUNAS' : 'PENDING' }}
                </span>
              </div>
            </div>

            <!-- Payment Proof if uploaded -->
            <div v-if="selectedOrder.paymentProof" class="bg-zinc-50 dark:bg-zinc-800 p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <span class="text-[11px] font-bold text-zinc-700 dark:text-zinc-200 block mb-1.5">📷 Bukti Transfer Pelanggan:</span>
              <img :src="selectedOrder.paymentProof" alt="Bukti Transfer" class="max-h-48 mx-auto rounded border object-contain" />
            </div>

            <!-- Items -->
            <div class="space-y-1.5 py-1">
              <div v-for="(it, idx) in selectedOrder.items" :key="idx" class="flex justify-between">
                <span>{{ it.qty }}x {{ it.name }} <span v-if="it.level !== null" class="text-[#FF5E00] font-semibold">(Lv {{ it.level }})</span></span>
                <span class="font-semibold">Rp {{ formatRupiah(it.price * it.qty) }}</span>
              </div>
            </div>

            <div class="pt-2 border-t border-dashed flex justify-between text-sm font-bold text-zinc-900 dark:text-zinc-100">
              <span>Total Pembayaran:</span>
              <span>Rp {{ formatRupiah(selectedOrder.total) }}</span>
            </div>
          </div>

          <div class="pt-3 border-t flex flex-col gap-2">
            <button
              v-if="selectedOrder.paymentStatus === 'PENDING' || selectedOrder.status === 'waiting_payment'"
              @click="handleAdminConfirmPayment(selectedOrder.id); selectedOrder.paymentStatus = 'PAID'; selectedOrder.status = 'confirmed'"
              class="w-full py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5"
            >
              <span>✓ Konfirmasi Pembayaran QRIS Masuk</span>
            </button>
            <button
              @click="selectedOrder = null"
              class="w-full py-2 rounded-md bg-zinc-900 text-white font-semibold hover:bg-zinc-800"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import { useMenu } from '../composables/useMenu';
import { useOrders } from '../composables/useOrders';
import Icons from '../components/Icons.vue';

const router = useRouter();
const { currentUser, logout, customers, addCustomerAdmin, deleteCustomer, exportCustomersCsv } = useAuth();
const {
  menuItems,
  categories,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  updateStock,
  adjustStock,
  bulkRestock,
  toggleAvailability,
  resetToDefault,
} = useMenu();
const { orders, updateOrderStatus, confirmPayment, fetchOrders } = useOrders();

// Active View Tab
const activeTab = ref('overview');

const mainTabs = [
  { id: 'overview', label: 'Ringkasan', icon: 'chart' },
  { id: 'menu', label: 'Katalog Menu', icon: 'menu' },
  { id: 'stock', label: 'Stok Inventaris', icon: 'box' },
  { id: 'customers', label: 'Database Pelanggan', icon: 'users' },
  { id: 'orders', label: 'Log Transaksi', icon: 'receipt' },
];

// Toast notification helper
const toastMessage = ref('');
const toastType = ref('success');
let toastTimer = null;

const showToast = (msg, type = 'success') => {
  toastMessage.value = msg;
  toastType.value = type;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMessage.value = '';
  }, 3000);
};

// Overview Metrics (Pure Real Data, Anti-Slop Compliant)
const totalRevenue = computed(() => {
  return orders.value.reduce((sum, o) => sum + (o.total || 0), 0);
});

const totalOrdersCount = computed(() => orders.value.length);

const activeOrdersCount = computed(() => {
  return orders.value.filter((o) => o.status !== 'completed' && o.status !== 'cancelled').length;
});

const aov = computed(() => {
  if (totalOrdersCount.value === 0) return 0;
  return Math.round(totalRevenue.value / totalOrdersCount.value);
});

const availableMenuCount = computed(() => {
  return menuItems.value.filter((m) => m.isAvailable && m.stock > 0).length;
});

const lowStockCount = computed(() => {
  return menuItems.value.filter((m) => (m.stock || 0) <= (m.minStock || 10) && (m.stock || 0) > 0).length;
});

const outOfStockCount = computed(() => {
  return menuItems.value.filter((m) => (m.stock || 0) === 0).length;
});

// Menu Catalog Filtering
const menuSearchQuery = ref('');
const selectedMenuCategory = ref('all');

const filteredMenuItems = computed(() => {
  let list = menuItems.value;
  if (selectedMenuCategory.value !== 'all') {
    list = list.filter((item) => item.category === selectedMenuCategory.value);
  }
  const q = menuSearchQuery.value.trim().toLowerCase();
  if (q) {
    list = list.filter((item) => item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q));
  }
  return list;
});

// Menu Modal CRUD State
const isMenuModalOpen = ref(false);
const editingMenuId = ref(null);
const menuToDelete = ref(null);

const defaultMenuForm = () => ({
  name: '',
  category: 'mie',
  basePrice: 10500,
  stock: 50,
  minStock: 10,
  description: '',
  image: '/background/gacoan.png',
  hasLevels: false,
  popular: false,
});

const menuForm = ref(defaultMenuForm());

const openAddMenuModal = () => {
  editingMenuId.value = null;
  menuForm.value = defaultMenuForm();
  isMenuModalOpen.value = true;
};

const openEditMenuModal = (item) => {
  editingMenuId.value = item.id;
  menuForm.value = {
    name: item.name,
    category: item.category,
    basePrice: item.basePrice,
    stock: item.stock,
    minStock: item.minStock,
    description: item.description,
    image: item.image,
    hasLevels: item.hasLevels,
    popular: item.popular,
  };
  isMenuModalOpen.value = true;
};

const handleSaveMenu = () => {
  if (editingMenuId.value) {
    const res = updateMenuItem(editingMenuId.value, menuForm.value);
    if (res.success) {
      showToast(`Menu ${menuForm.value.name} berhasil diperbarui.`);
    }
  } else {
    const res = addMenuItem(menuForm.value);
    if (res.success) {
      showToast(`Menu ${menuForm.value.name} berhasil ditambahkan.`);
    }
  }
  isMenuModalOpen.value = false;
};

const confirmDeleteMenu = (item) => {
  menuToDelete.value = item;
};

const executeDeleteMenu = () => {
  if (menuToDelete.value) {
    deleteMenuItem(menuToDelete.value.id);
    showToast(`Menu ${menuToDelete.value.name} telah dihapus.`);
    menuToDelete.value = null;
  }
};

// Stock Management
const stockFilterMode = ref('all');

const filteredStockItems = computed(() => {
  if (stockFilterMode.value === 'low') {
    return menuItems.value.filter((m) => (m.stock || 0) <= (m.minStock || 10) && (m.stock || 0) > 0);
  }
  if (stockFilterMode.value === 'out') {
    return menuItems.value.filter((m) => (m.stock || 0) === 0);
  }
  return menuItems.value;
});

const handleBulkRestock = () => {
  bulkRestock(50);
  showToast('Semua produk kritis berhasil direstock ke 50 porsi!');
};

// Customer Database View & CRUD
const customerSearchQuery = ref('');
const isAddCustomerModalOpen = ref(false);
const customerToDelete = ref(null);

const customerForm = ref({
  name: '',
  phone: '',
  email: '',
  password: 'pelanggan123',
});

const filteredCustomers = computed(() => {
  const q = customerSearchQuery.value.trim().toLowerCase();
  if (!q) return customers.value;
  return customers.value.filter((c) =>
    c.name.toLowerCase().includes(q) ||
    c.phone.includes(q) ||
    (c.email && c.email.toLowerCase().includes(q))
  );
});

const getCustomerOrdersCount = (phone, name) => {
  if (!phone && !name) return 0;
  return orders.value.filter((o) =>
    (phone && o.customerPhone === phone) ||
    (name && o.customerName.toLowerCase() === name.toLowerCase())
  ).length;
};

const openAddCustomerModal = () => {
  customerForm.value = {
    name: '',
    phone: '',
    email: '',
    password: 'pelanggan123',
  };
  isAddCustomerModalOpen.value = true;
};

const handleCreateCustomer = () => {
  const res = addCustomerAdmin(customerForm.value);
  if (res.success) {
    showToast(`Pelanggan ${customerForm.value.name} berhasil didaftarkan.`);
    isAddCustomerModalOpen.value = false;
  } else {
    showToast(res.message, 'error');
  }
};

const confirmDeleteCustomer = (customer) => {
  if (confirm(`Hapus akun pelanggan ${customer.name}?`)) {
    deleteCustomer(customer.id);
    showToast(`Akun pelanggan ${customer.name} dihapus.`);
  }
};

// Orders Log View & Realtime Status
const selectedOrderStatus = ref('all');
const selectedOrder = ref(null);

const orderStatusFilters = [
  { id: 'all', label: 'Semua Status' },
  { id: 'waiting_payment', label: 'Menunggu QRIS' },
  { id: 'confirmed', label: 'Dikonfirmasi' },
  { id: 'cooking', label: 'Dimasak' },
  { id: 'ready', label: 'Siap Ambil' },
  { id: 'completed', label: 'Selesai' },
  { id: 'cancelled', label: 'Dibatalkan' },
];

const filteredOrders = computed(() => {
  if (selectedOrderStatus.value === 'all') return orders.value;
  return orders.value.filter((o) => o.status === selectedOrderStatus.value);
});

const handleOrderStatusChange = (orderId, newStatus) => {
  updateOrderStatus(orderId, newStatus);
  showToast(`Status pesanan ${orderId} diubah menjadi ${newStatus}.`);
};

const handleAdminConfirmPayment = async (orderId) => {
  await confirmPayment(orderId);
  showToast(`Pembayaran QRIS untuk pesanan ${orderId} terverifikasi LUNAS.`);
};

let livePollInterval = null;
onMounted(() => {
  livePollInterval = setInterval(() => {
    fetchOrders();
  }, 4000);
});

onUnmounted(() => {
  clearInterval(livePollInterval);
});

const openOrderDetailModal = (order) => {
  selectedOrder.value = order;
};

// Formatters & Badges
const formatRupiah = (val) => {
  return Number(val || 0).toLocaleString('id-ID');
};

const formatTime = (isoString) => {
  if (!isoString) return '-';
  const d = new Date(isoString);
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ', ' + d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
};

const formatDate = (isoString) => {
  if (!isoString) return '-';
  return new Date(isoString).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

const getStockBadgeClass = (stock, minStock = 10) => {
  if (stock === 0) return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';
  if (stock <= minStock) return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
  return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
};

const getOrderStatusBadgeClass = (status) => {
  switch (status) {
    case 'waiting_payment': return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';
    case 'completed': return 'bg-emerald-100 text-emerald-800';
    case 'ready': return 'bg-blue-100 text-blue-800';
    case 'cooking': return 'bg-amber-100 text-amber-800';
    case 'confirmed': return 'bg-purple-100 text-purple-800';
    case 'cancelled': return 'bg-red-100 text-red-800';
    default: return 'bg-zinc-100 text-zinc-700';
  }
};

const handleLogout = () => {
  logout();
  router.push('/login');
};

const exportCsv = () => {
  const headers = ['Order ID', 'Tanggal', 'Nama Pelanggan', 'Mode', 'Meja', 'Total', 'Metode Bayar', 'Status'];
  const rows = orders.value.map((o) => [
    o.id,
    o.createdAt,
    `"${o.customerName}"`,
    o.orderMode,
    o.tableNumber || '-',
    o.total,
    o.paymentMethod,
    o.status,
  ]);
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `transaksi_pangsit_gusti_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
</script>
