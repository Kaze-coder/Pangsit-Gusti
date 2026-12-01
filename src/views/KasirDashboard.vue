<template>
  <div class="min-h-screen bg-[#F4F6F9] dark:bg-gray-950 font-nunito text-gray-800 dark:text-gray-100 flex flex-col">
    <!-- Kasir Header Navigation -->
    <header class="bg-gradient-to-r from-[#FF5E00] via-[#FF6600] to-[#EA580C] text-white px-4 sm:px-6 py-3 shadow-md sticky top-0 z-40 border-b border-orange-600/30">
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <!-- Branch & Cashier Info -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white shadow-inner">
            <Icons name="pos" class-name="w-5 h-5 text-white" />
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-black text-base sm:text-lg tracking-tight">
                POS Kasir Pangsit Gusti
              </span>
              <span class="bg-[#FF5E00] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                Online
              </span>
            </div>
            <div class="text-xs text-stone-300">
              {{ currentUser?.name || 'Kasir 01' }} &bull; Restoran Pangsit Gusti
            </div>
          </div>
        </div>

        <!-- View Tabs Switcher (POS Terminal vs Live Orders) -->
        <div class="flex items-center gap-1.5 bg-black/20 p-1 rounded-2xl">
          <button
            @click="activeView = 'pos'"
            :class="[
              'px-3.5 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5',
              activeView === 'pos'
                ? 'bg-[#FF5E00] text-white shadow-sm'
                : 'text-stone-300 hover:text-white'
            ]"
          >
            <Icons name="pos" class-name="w-4 h-4" />
            <span>Terminal POS</span>
          </button>
          <button
            @click="activeView = 'orders'"
            :class="[
              'px-3.5 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 relative',
              activeView === 'orders'
                ? 'bg-[#FF5E00] text-white shadow-sm'
                : 'text-stone-300 hover:text-white'
            ]"
          >
            <Icons name="receipt" class-name="w-4 h-4" />
            <span>Antrean Masuk</span>
            <span
              v-if="pendingIncomingCount > 0"
              class="bg-amber-400 text-gray-900 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse"
            >
              {{ pendingIncomingCount }}
            </span>
          </button>
        </div>

        <!-- Quick Actions & Logout -->
        <div class="flex items-center gap-2">
          <button
            @click="handleLogout"
            class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
          >
            Keluar
          </button>
        </div>
      </div>
    </header>

    <!-- VIEW 1: POS TERMINAL VIEW (For Walk-In Customers) -->
    <main v-if="activeView === 'pos'" class="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col lg:flex-row gap-6 items-start">
      <!-- Left: Menu Grid & Fast Input -->
      <div class="w-full lg:flex-1 flex flex-col gap-4">
        <!-- Category Fast Filters -->
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            v-for="cat in categories"
            :key="cat.id"
            @click="posActiveCategory = cat.id"
            :class="[
              'px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all shadow-sm',
              posActiveCategory === cat.id
                ? 'bg-[#FF5E00] text-white shadow-md shadow-orange-500/25'
                : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            ]"
          >
            <span class="inline-flex items-center gap-1.5">
              <Icons :name="cat.icon" class-name="w-3.5 h-3.5" />
              <span>{{ cat.name }}</span>
            </span>
          </button>
        </div>

        <!-- POS Items Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
          <div
            v-for="item in filteredPosMenu"
            :key="item.id"
            @click="addPosItem(item)"
            class="bg-white dark:bg-gray-900 rounded-2xl p-3 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-[#FF5E00] transition-all cursor-pointer flex flex-col justify-between select-none active:scale-95 group"
          >
            <div>
              <div class="w-full h-24 rounded-xl bg-gray-50 dark:bg-gray-800 p-2 flex items-center justify-center mb-2 overflow-hidden">
                <img :src="item.image" class="w-full h-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <h4 class="font-extrabold text-xs text-gray-900 dark:text-white truncate">
                {{ item.name }}
              </h4>
              <div class="text-[10px] text-gray-400">
                <span v-if="item.hasLevels" class="inline-flex items-center gap-1 text-[#FF5E00] font-semibold">
                  <Icons name="spicy" class-name="w-3 h-3 text-[#FF5E00]" />
                  <span>Pilih Level</span>
                </span>
                <span v-else>Menu Reguler</span>
              </div>
            </div>
            <div class="mt-2 pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <span class="font-black text-xs text-[#EA580C] dark:text-orange-400">
                Rp {{ formatRupiah(item.basePrice) }}
              </span>
              <span class="w-6 h-6 rounded-lg bg-orange-50 dark:bg-orange-950/40 text-[#FF5E00] font-black text-xs flex items-center justify-center">
                +
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Active POS Ticket & Payment Panel -->
      <aside class="w-full lg:w-96 bg-white dark:bg-gray-900 rounded-3xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col">
        <!-- Order Mode & Table Selector for POS -->
        <div class="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800 mb-3">
          <div class="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            <button
              v-for="m in ['dinein', 'takeaway']"
              :key="m"
              @click="posMode = m"
              :class="[
                'px-2.5 py-1 text-[11px] font-black rounded-lg uppercase transition-all',
                posMode === m ? 'bg-white dark:bg-gray-700 text-[#FF5E00] shadow-sm' : 'text-gray-400'
              ]"
            >
              {{ m === 'dinein' ? 'Dine In' : 'Take Away' }}
            </button>
          </div>
          <div v-if="posMode === 'dinein'" class="flex items-center gap-1 text-xs">
            <span class="font-bold text-gray-500">Meja:</span>
            <input
              v-model="posTable"
              type="text"
              placeholder="01"
              class="w-12 px-2 py-0.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-center font-black"
            />
          </div>
        </div>

        <!-- POS Items Ticket List -->
        <div class="flex-1 max-h-[300px] overflow-y-auto space-y-2 mb-4 pr-1 no-scrollbar">
          <div
            v-for="(it, idx) in posTicketItems"
            :key="idx"
            class="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs"
          >
            <div class="flex-1 min-w-0 pr-2">
              <div class="font-extrabold truncate text-gray-900 dark:text-white">
                {{ it.name }}
              </div>
              <div v-if="it.level !== null" class="inline-flex items-center gap-1 text-[10px] text-[#FF5E00] font-bold">
                <Icons name="spicy" class-name="w-2.5 h-2.5 text-[#FF5E00]" />
                <span>Level {{ it.level }}</span>
              </div>
              <div class="font-black text-[#EA580C] dark:text-orange-400">
                Rp {{ formatRupiah(it.price * it.qty) }}
              </div>
            </div>

            <!-- Qty and delete -->
            <div class="flex items-center gap-1.5">
              <button
                @click="updatePosQty(idx, -1)"
                class="w-5 h-5 rounded bg-gray-200 dark:bg-gray-700 font-black flex items-center justify-center text-xs"
              >
                -
              </button>
              <span class="font-black px-1">{{ it.qty }}</span>
              <button
                @click="updatePosQty(idx, 1)"
                class="w-5 h-5 rounded bg-[#FF5E00] text-white font-black flex items-center justify-center text-xs"
              >
                +
              </button>
            </div>
          </div>

          <div v-if="posTicketItems.length === 0" class="text-center py-10 text-gray-400 text-xs">
            Belum ada item di ticket kasir.
          </div>
        </div>

        <!-- POS Calculation & Change Calculator -->
        <div class="border-t border-gray-100 dark:border-gray-800 pt-3 space-y-2 text-xs">
          <div class="flex justify-between text-gray-500">
            <span>Subtotal</span>
            <span class="font-bold">Rp {{ formatRupiah(posSubtotal) }}</span>
          </div>
          <div class="flex justify-between text-gray-500">
            <span>PB1 10%</span>
            <span class="font-bold">Rp {{ formatRupiah(posTax) }}</span>
          </div>
          <div class="flex justify-between text-sm font-black text-gray-900 dark:text-white pt-1">
            <span>Total Bayar</span>
            <span class="text-[#FF5E00]">Rp {{ formatRupiah(posTotal) }}</span>
          </div>

          <!-- Cash Received Calculator -->
          <div class="bg-gray-50 dark:bg-gray-800 p-2.5 rounded-xl space-y-1.5 mt-2">
            <div class="flex items-center justify-between">
              <span class="font-bold text-gray-600 dark:text-gray-300">Uang Diterima:</span>
              <input
                v-model.number="cashReceived"
                type="number"
                placeholder="50000"
                class="w-28 px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 font-black text-right"
              />
            </div>
            <div class="flex justify-between font-black text-xs pt-1 border-t border-gray-200 dark:border-gray-700">
              <span>Kembalian:</span>
              <span :class="changeAmount >= 0 ? 'text-emerald-600' : 'text-red-500'">
                Rp {{ formatRupiah(Math.max(0, changeAmount)) }}
              </span>
            </div>
          </div>

          <button
            @click="submitPosOrder"
            :disabled="posTicketItems.length === 0"
            class="w-full mt-3 py-3 bg-[#FF5E00] hover:bg-[#EA580C] disabled:bg-gray-300 text-white font-black rounded-2xl shadow-md shadow-orange-500/25 transition-all active:scale-95"
          >
            Selesaikan Transaksi & Cetak Struk
          </button>
        </div>
      </aside>
    </main>

    <!-- VIEW 2: LIVE INCOMING ORDERS QUEUE (From Consumer App) -->
    <main v-else class="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 class="text-xl font-black text-gray-900 dark:text-white">
            Antrean Pesanan Masuk (Live Queue)
          </h2>
          <p class="text-xs text-gray-500">
            Pesanan real-time dari aplikasi pelanggan yang menunggu diproses dapur.
          </p>
        </div>

        <!-- Filter Status Buttons -->
        <div class="flex items-center gap-1.5 bg-white dark:bg-gray-900 p-1 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
          <button
            v-for="st in statusFilters"
            :key="st.id"
            @click="orderFilter = st.id"
            :class="[
              'px-3 py-1 rounded-xl text-xs font-bold transition-all whitespace-nowrap',
              orderFilter === st.id
                ? 'bg-[#FF5E00] text-white shadow-sm'
                : 'text-gray-500 hover:text-black dark:hover:text-white'
            ]"
          >
            {{ st.label }}
          </button>
        </div>
      </div>

      <!-- Orders Cards Grid -->
      <div v-if="filteredOrders.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="ord in filteredOrders"
          :key="ord.id"
          class="bg-white dark:bg-gray-900 rounded-3xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-between"
        >
          <!-- Top Order Header -->
          <div>
            <div class="flex items-start justify-between mb-3">
              <div>
                <span class="text-xs font-black text-[#FF5E00] dark:text-orange-400">
                  #{{ ord.id }}
                </span>
                <div class="font-black text-sm text-gray-900 dark:text-white">
                  {{ ord.customerName }}
                </div>
                <div class="text-[11px] text-gray-400">
                  {{ formatTime(ord.createdAt) }} <span v-if="ord.customerPhone">&bull; {{ ord.customerPhone }}</span>
                </div>
                <div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
                  <span
                    :class="[
                      'text-[10px] font-black uppercase px-2 py-0.5 rounded-md flex items-center gap-1',
                      ord.paymentStatus === 'PAID'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 animate-pulse'
                    ]"
                  >
                    <svg v-if="ord.paymentStatus !== 'PAID'" class="w-3 h-3 text-red-600 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <svg v-else class="w-3 h-3 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                    <span>{{ ord.paymentMethod }} · {{ ord.paymentStatus === 'PAID' ? 'LUNAS' : 'MENUNGGU QRIS' }}</span>
                  </span>
                  <button
                    v-if="ord.paymentProof"
                    @click="activeProofImage = ord.paymentProof"
                    class="text-[10px] font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900 flex items-center gap-1 transition-all"
                  >
                    <span>📷 Bukti Bayar</span>
                  </button>
                </div>
              </div>

              <div class="text-right">
                <span
                  :class="[
                    'text-[10px] font-black uppercase px-2.5 py-1 rounded-full',
                    ord.orderMode === 'dinein' ? 'bg-[#FF5E00] text-white' : 'bg-[#EA580C] text-white'
                  ]"
                >
                  {{ ord.orderMode }} {{ ord.tableNumber ? `(Meja ${ord.tableNumber})` : '' }}
                </span>
                <div class="text-xs font-black text-gray-900 dark:text-white mt-1">
                  Rp {{ formatRupiah(ord.total) }}
                </div>
              </div>
            </div>

            <!-- Items summary -->
            <div class="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-2xl mb-4 space-y-1.5 text-xs">
              <div
                v-for="(it, i) in ord.items"
                :key="i"
                class="flex justify-between text-gray-700 dark:text-gray-300"
              >
                <span>{{ it.qty }}x {{ it.name }} <span v-if="it.level !== null" class="text-[#FF5E00] font-bold">(Lv {{ it.level }})</span></span>
                <span class="font-bold">Rp {{ formatRupiah(it.price * it.qty) }}</span>
              </div>
              <div v-if="ord.items.some(i => i.notes)" class="text-[10px] text-amber-600 dark:text-amber-400 italic pt-1 border-t border-gray-200 dark:border-gray-700">
                Catatan: {{ ord.items.filter(i => i.notes).map(i => i.notes).join(', ') }}
              </div>
            </div>
          </div>

          <!-- Quick Status Actions -->
          <div class="pt-2 flex items-center justify-between gap-2 border-t border-gray-100 dark:border-gray-800">
            <span
              :class="[
                'text-[10px] font-black uppercase px-2 py-0.5 rounded-full',
                ord.status === 'waiting_payment' ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400' : '',
                ord.status === 'confirmed' ? 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400' : '',
                ord.status === 'cooking' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400' : '',
                ord.status === 'ready' ? 'bg-orange-100 text-[#FF5E00] dark:bg-orange-950 dark:text-orange-400' : '',
                ord.status === 'completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400' : '',
              ]"
            >
              {{ ord.status === 'waiting_payment' ? 'Menunggu QRIS' : ord.status }}
            </span>

            <div class="flex items-center gap-1.5">
              <!-- 1-Click QRIS Confirmation Button -->
              <button
                v-if="ord.paymentStatus === 'PENDING' || ord.status === 'waiting_payment'"
                @click="handleConfirmPayment(ord.id)"
                class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-sm transition-all flex items-center gap-1 active:scale-95"
                title="Konfirmasi Pembayaran QRIS Masuk"
              >
                <span>✓ Konfirmasi QRIS</span>
              </button>

              <button
                v-else-if="ord.status === 'confirmed'"
                @click="updateStatus(ord.id, 'cooking')"
                class="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-black rounded-xl shadow-sm transition-all"
              >
                Masak
              </button>
              <button
                v-else-if="ord.status === 'cooking'"
                @click="updateStatus(ord.id, 'ready')"
                class="px-3 py-1.5 bg-[#FF5E00] hover:bg-[#EA580C] text-white text-xs font-black rounded-xl shadow-sm transition-all"
              >
                Siap
              </button>
              <button
                v-else-if="ord.status === 'ready'"
                @click="updateStatus(ord.id, 'completed')"
                class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-sm transition-all"
              >
                Selesai
              </button>
              <button
                @click="printReceipt(ord)"
                class="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 text-gray-700 dark:text-gray-200 transition-colors"
                title="Cetak Struk"
              >
                <Icons name="printer" class-name="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-16 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800">
        <div class="w-12 h-12 mx-auto mb-2 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
          <Icons name="receipt" class-name="w-6 h-6" />
        </div>
        <h4 class="font-black text-sm">Tidak Ada Antrean</h4>
        <p class="text-xs text-gray-400">Semua pesanan sudah selesai diproses.</p>
      </div>
    </main>

    <!-- Modal: Simulated Thermal Receipt -->
    <Teleport to="body">
      <div
        v-if="activeReceipt"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <div class="bg-white text-gray-900 rounded-2xl max-w-xs w-full p-6 shadow-2xl font-mono text-xs border border-gray-200 animate-scale-up">
          <div class="text-center pb-3 border-b-2 border-dashed border-gray-400 mb-3">
            <h3 class="font-black text-base tracking-wider">PANGSIT GUSTI DUMPLING</h3>
            <p class="text-[10px]">Cabang Tebet Raya - Jakarta</p>
            <p class="text-[9px] text-gray-500">NPWP: 01.234.567.8-901.000</p>
          </div>

          <div class="space-y-1 mb-3 text-[11px]">
            <div class="flex justify-between">
              <span>Order ID:</span>
              <span class="font-bold">#{{ activeReceipt.id }}</span>
            </div>
            <div class="flex justify-between">
              <span>Mode:</span>
              <span class="font-bold uppercase">{{ activeReceipt.orderMode }}</span>
            </div>
            <div v-if="activeReceipt.tableNumber" class="flex justify-between">
              <span>Meja:</span>
              <span class="font-bold">{{ activeReceipt.tableNumber }}</span>
            </div>
            <div class="flex justify-between">
              <span>Tanggal:</span>
              <span>{{ formatTime(activeReceipt.createdAt) }}</span>
            </div>
          </div>

          <div class="border-t border-b border-dashed border-gray-400 py-2 space-y-1.5 my-3">
            <div
              v-for="(it, i) in activeReceipt.items"
              :key="i"
              class="flex justify-between text-[11px]"
            >
              <div>
                <div>{{ it.qty }}x {{ it.name }}</div>
                <div v-if="it.level !== null" class="text-[9px] text-gray-600">Level {{ it.level }}</div>
              </div>
              <span class="font-bold">Rp {{ formatRupiah(it.price * it.qty) }}</span>
            </div>
          </div>

          <div class="space-y-1 text-[11px] mb-4">
            <div class="flex justify-between">
              <span>Subtotal:</span>
              <span>Rp {{ formatRupiah(activeReceipt.subtotal) }}</span>
            </div>
            <div class="flex justify-between">
              <span>PB1 (10%):</span>
              <span>Rp {{ formatRupiah(activeReceipt.tax) }}</span>
            </div>
            <div class="flex justify-between font-black text-sm pt-1 border-t border-gray-300">
              <span>TOTAL:</span>
              <span>Rp {{ formatRupiah(activeReceipt.total) }}</span>
            </div>
          </div>

          <div class="text-center text-[10px] text-gray-500 pt-2 border-t border-dashed border-gray-400 mb-4">
            <p>Terima Kasih Atas Kunjungan Anda!</p>
            <p>Follow IG @pangsitgusti</p>
          </div>

          <button
            @click="activeReceipt = null"
            class="w-full py-2.5 bg-gradient-to-r from-[#FF5E00] to-[#EA580C] hover:from-[#ea580c] hover:to-[#FF5E00] text-white font-sans font-bold rounded-xl text-xs text-center transition-colors shadow-md shadow-orange-500/20"
          >
            Tutup Struk
          </button>
        </div>
      </div>
    </Teleport>

    <!-- Modal: Bukti Transfer Pembayaran -->
    <Teleport to="body">
      <div
        v-if="activeProofImage"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        @click.self="activeProofImage = null"
      >
        <div class="bg-white dark:bg-gray-900 rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4 animate-scale-up">
          <div class="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-800">
            <h4 class="text-sm font-black text-gray-900 dark:text-white">Bukti Transfer Pembayaran Pelanggan</h4>
            <button @click="activeProofImage = null" class="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">✕</button>
          </div>
          <div class="bg-gray-100 dark:bg-gray-800 rounded-2xl p-2 flex items-center justify-center max-h-80 overflow-hidden">
            <img :src="activeProofImage" alt="Bukti Transfer" class="max-h-72 w-auto object-contain rounded-xl" />
          </div>
          <button
            @click="activeProofImage = null"
            class="w-full py-2.5 bg-gray-900 dark:bg-gray-700 hover:bg-black text-white font-black text-xs rounded-xl transition-all"
          >
            Tutup Pratinjau
          </button>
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
const { currentUser, logout } = useAuth();
const { categories, menuItems } = useMenu();
const { orders, createOrder, updateOrderStatus, confirmPayment, fetchOrders } = useOrders();

const activeView = ref('pos'); // 'pos' or 'orders'
const posActiveCategory = ref('all');
const posMode = ref('dinein');
const posTable = ref('01');
const posTicketItems = ref([]);
const cashReceived = ref(50000);
const activeReceipt = ref(null);
const activeProofImage = ref(null);
const orderFilter = ref('all');

const statusFilters = [
  { id: 'all', label: 'Semua' },
  { id: 'waiting_payment', label: 'Menunggu QRIS' },
  { id: 'confirmed', label: 'Diterima' },
  { id: 'cooking', label: 'Dimasak' },
  { id: 'ready', label: 'Siap' },
  { id: 'completed', label: 'Selesai' },
];

const pendingIncomingCount = computed(() => {
  return orders.value.filter((o) => o.status === 'confirmed' || o.status === 'waiting_payment').length;
});

const filteredPosMenu = computed(() => {
  if (posActiveCategory.value === 'all') return menuItems.value;
  return menuItems.value.filter((m) => m.category === posActiveCategory.value);
});

const filteredOrders = computed(() => {
  if (orderFilter.value === 'all') return orders.value;
  return orders.value.filter((o) => o.status === orderFilter.value);
});

const addPosItem = (item) => {
  const existing = posTicketItems.value.find((i) => i.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    posTicketItems.value.push({
      id: item.id,
      name: item.name,
      price: item.basePrice,
      level: item.hasLevels ? 1 : null,
      qty: 1,
    });
  }
};

const updatePosQty = (idx, delta) => {
  posTicketItems.value[idx].qty += delta;
  if (posTicketItems.value[idx].qty <= 0) {
    posTicketItems.value.splice(idx, 1);
  }
};

const posSubtotal = computed(() => {
  return posTicketItems.value.reduce((sum, i) => sum + i.price * i.qty, 0);
});

const posTax = computed(() => {
  return Math.round(posSubtotal.value * 0.1);
});

const posTotal = computed(() => {
  return posSubtotal.value + posTax.value;
});

const changeAmount = computed(() => {
  return (cashReceived.value || 0) - posTotal.value;
});

const submitPosOrder = () => {
  if (posTicketItems.value.length === 0) return;

  const newOrder = createOrder({
    orderMode: posMode.value,
    tableNumber: posMode.value === 'dinein' ? posTable.value : '',
    customerName: 'Pelanggan Kasir',
    customerPhone: '',
    paymentMethod: 'Cash',
    customItems: [...posTicketItems.value],
  });

  if (newOrder) {
    newOrder.status = 'cooking';
    newOrder.paymentStatus = 'PAID';
    activeReceipt.value = newOrder;
    posTicketItems.value = [];
  }
};

const printReceipt = (ord) => {
  activeReceipt.value = ord;
};

const updateStatus = (orderId, newStatus) => {
  updateOrderStatus(orderId, newStatus);
};

const handleConfirmPayment = async (orderId) => {
  await confirmPayment(orderId);
};

let livePollInterval = null;
onMounted(() => {
  livePollInterval = setInterval(() => {
    fetchOrders();
  }, 3000);
});

onUnmounted(() => {
  clearInterval(livePollInterval);
});

const handleLogout = () => {
  logout();
  router.push('/login');
};

const formatRupiah = (val) => {
  if (!val && val !== 0) return '0';
  return Number(val).toLocaleString('id-ID');
};

const formatTime = (iso) => {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
};
</script>
