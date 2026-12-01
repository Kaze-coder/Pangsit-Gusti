<template>
  <footer class="w-full bg-[#FFF9F5] dark:bg-gray-950 text-gray-700 dark:text-gray-300 font-nunito transition-colors duration-300 border-t border-orange-100 dark:border-gray-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        <!-- Col 1: Brand & Halal Certification -->
        <div class="space-y-4">
          <router-link to="/" class="inline-block">
            <div class="inline-flex items-center px-3.5 py-2 rounded-2xl bg-gradient-to-r from-[#FF5E00] to-[#EA580C] shadow-md shadow-orange-500/20">
              <img
                src="/brand/logo.png"
                alt="Pangsit Gusti Dumpling"
                class="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
          </router-link>
          <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            Pangsit Gusti Dumpling. Menghadirkan pangsit krispi, dumpling lembut gurih, dan sajian istimewa berkualitas dengan resep autentik dan harga bersahabat.
          </p>
          <div class="inline-flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-orange-200/80 dark:border-gray-800 shadow-sm">
            <div class="flex-shrink-0 flex items-center justify-center w-7 h-9">
              <!-- Official Halal Indonesia Gunungan Shape & Typography SVG -->
              <svg class="w-full h-full" viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 3C48 18 36 26 28 36C19 47 13 58 13 72C13 90 24 102 38 106C42 107 46 107.5 50 107.5C54 107.5 58 107 62 106C76 102 87 90 87 72C87 58 81 47 72 36C64 26 52 18 50 3Z" stroke="#672D91" stroke-width="4.5" fill="#672D91" fill-opacity="0.06" stroke-linejoin="round"/>
                <path d="M50 16C50 28 44 40 42 54C40 66 45 80 50 88C55 80 60 66 58 54C56 40 50 28 50 16Z" fill="#672D91"/>
                <path d="M32 50C32 64 37 77 44 84" stroke="#672D91" stroke-width="4" stroke-linecap="round"/>
                <path d="M68 50C68 64 63 77 56 84" stroke="#672D91" stroke-width="4" stroke-linecap="round"/>
                <path d="M25 70C29 82 37 92 50 95C63 92 71 82 75 70" stroke="#672D91" stroke-width="3.5" stroke-linecap="round"/>
                <text x="50" y="119" text-anchor="middle" font-family="'Nunito', system-ui, sans-serif" font-size="10.5" font-weight="900" fill="#672D91" letter-spacing="1">HALAL</text>
                <text x="50" y="129" text-anchor="middle" font-family="'Nunito', system-ui, sans-serif" font-size="6.5" font-weight="800" fill="#672D91" letter-spacing="1.2">INDONESIA</text>
              </svg>
            </div>
            <div class="flex flex-col text-left">
              <span class="text-xs font-black text-gray-900 dark:text-white leading-tight">100% Halal Indonesia</span>
              <span class="text-[10px] text-gray-500 dark:text-gray-400 font-medium leading-tight">Tersertifikasi Resmi BPJPH</span>
            </div>
          </div>
        </div>

        <!-- Col 2: Navigation Links -->
        <div>
          <h3 class="text-xs font-black uppercase tracking-wider text-[#FF5E00] mb-4">
            Navigasi Pelanggan
          </h3>
          <ul class="space-y-2.5 text-xs text-gray-600 dark:text-gray-400">
            <li>
              <router-link to="/" class="hover:text-[#FF5E00] transition-colors">
                Beranda
              </router-link>
            </li>
            <li>
              <router-link to="/order" class="hover:text-[#FF5E00] transition-colors">
                Katalog Menu & Pesan Online
              </router-link>
            </li>
            <li>
              <router-link to="/order-status" class="hover:text-[#FF5E00] transition-colors">
                Lacak Status Pesanan
              </router-link>
            </li>
            <li>
              <router-link to="/login" class="hover:text-[#FF5E00] transition-colors">
                Masuk / Akun Pelanggan
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Col 3: Outlet & Service Hours -->
        <div>
          <h3 class="text-xs font-black uppercase tracking-wider text-[#FF5E00] mb-4">
            Kantor Pusat & Operasional
          </h3>
          <div class="space-y-2 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            <p class="font-extrabold text-gray-900 dark:text-white">Pangsit Gusti Dumpling Indonesia</p>
            <p>Jl. S. Supriadi No. 74, Malang, Jawa Timur</p>
            <p>65146 Indonesia</p>
            <div class="pt-2">
              <span class="text-gray-400 block text-[11px]">Jam Buka Resto:</span>
              <span class="font-bold text-gray-800 dark:text-gray-200">Setiap Hari 10:00 - 22:00 WIB</span>
            </div>
            <div>
              <span class="text-gray-400 block text-[11px]">Layanan Pelanggan:</span>
              <span class="text-[#FF5E00] font-bold">halo@pangsitgusti.id</span>
            </div>
          </div>
        </div>

        <!-- Col 4: Official Social Media -->
        <div>
          <h3 class="text-xs font-black uppercase tracking-wider text-[#FF5E00] mb-4">
            Media Sosial Resmi
          </h3>
          <p class="text-xs text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
            Ikuti informasi promo, menu baru, dan penawaran spesial kami:
          </p>
          <div class="space-y-2.5">
            <a
              v-for="s in socials"
              :key="s.title"
              :href="s.link"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-2.5 text-xs text-gray-700 dark:text-gray-300 hover:text-[#FF5E00] group transition-colors"
            >
              <div class="w-7 h-7 rounded-lg bg-orange-100 dark:bg-gray-800 text-[#FF5E00] group-hover:bg-[#FF5E00] group-hover:text-white flex items-center justify-center transition-colors">
                <Icons :name="s.icon" class-name="w-3.5 h-3.5" />
              </div>
              <span class="font-semibold">{{ s.handle }}</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Copyright Bar -->
      <div class="mt-12 pt-6 border-t border-orange-200/60 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-gray-400 gap-3">
        <p>
          &copy; 2026 Pangsit Gusti Dumpling. Seluruh hak cipta dilindungi undang-undang.
        </p>
        <div class="flex items-center gap-4 text-[11px]">
          <span class="hover:text-[#FF5E00] transition-colors cursor-pointer">Syarat & Ketentuan</span>
          <span>&bull;</span>
          <span class="hover:text-[#FF5E00] transition-colors cursor-pointer">Kebijakan Privasi</span>
          <span>&bull;</span>
          <router-link to="/login?tab=staff" class="text-gray-400 hover:text-[#FF5E00] transition-colors font-bold">
            Portal Staf
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import Icons from './Icons.vue';

const socials = [
  {
    title: 'Instagram',
    icon: 'instagram',
    handle: '@pangsitgusti',
    link: 'https://www.instagram.com/pangsitgusti',
  },
  {
    title: 'TikTok',
    icon: 'tiktok',
    handle: '@pangsitgustiofficial',
    link: 'https://www.tiktok.com/@pangsitgustiofficial',
  },
  {
    title: 'Facebook',
    icon: 'facebook',
    handle: 'Pangsit Gusti Official',
    link: 'https://www.facebook.com/pangsitgustiofficial',
  },
  {
    title: 'Twitter',
    icon: 'twitter',
    handle: '@pangsit_gusti',
    link: 'https://twitter.com/pangsit_gusti',
  },
];
</script>
