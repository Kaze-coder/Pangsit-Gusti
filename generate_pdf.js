import fs from 'fs';
import path from 'path';
import url from 'url';
import { execFileSync, execSync } from 'child_process';

const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>LKPD UI/UX Mobile - Pangsit Gusti</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 15mm 12mm 15mm;
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    body {
      font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
      color: #1d293b;
      margin: 0;
      padding: 0;
      font-size: 8.5pt;
      line-height: 1.35;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    .page {
      page-break-after: always;
      height: 272mm;
      max-height: 272mm;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .page:last-child {
      page-break-after: avoid;
    }

    /* Running Header */
    .running-header {
      font-size: 8pt;
      color: #5a6b73;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 3px;
      margin-bottom: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 500;
    }

    /* Titles */
    .main-title {
      font-size: 15pt;
      font-weight: 800;
      color: #1d293b;
      letter-spacing: -0.2px;
      margin: 0 0 2px 0;
      text-transform: uppercase;
    }
    .sub-title {
      font-size: 10.5pt;
      font-weight: 700;
      color: #2562eb;
      letter-spacing: 0.5px;
      margin: 0 0 2px 0;
    }
    .sub-desc {
      font-size: 8.5pt;
      color: #475569;
      margin: 0 0 4px 0;
    }
    .badge-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f1f5f9;
      border-left: 3px solid #2562eb;
      padding: 3px 8px;
      margin-bottom: 8px;
      font-size: 8pt;
      font-weight: 600;
      color: #334155;
    }

    /* Section Headers */
    .section-title {
      font-size: 9.5pt;
      font-weight: 800;
      color: #1d293b;
      margin: 6px 0 3px 0;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .section-title::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      background: #2562eb;
      border-radius: 1px;
    }

    /* Boxes */
    .mission-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-left: 3.5px solid #2562eb;
      padding: 6px 10px;
      margin-bottom: 7px;
      font-size: 8pt;
      line-height: 1.35;
      color: #334155;
    }
    .mission-box strong {
      color: #1d293b;
    }

    /* Info Grid */
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 7px;
      font-size: 8pt;
    }
    .info-table td {
      border: 1px solid #cbd5e1;
      padding: 4px 6px;
    }
    .info-label {
      background: #e8eefb;
      font-weight: 700;
      color: #1e3a8a;
      width: 25%;
      font-size: 7.8pt;
      text-transform: uppercase;
    }
    .info-value {
      background: #ffffff;
      color: #1e293b;
      font-weight: 600;
    }

    .identitas-box {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 5px 8px;
      margin-bottom: 7px;
      font-size: 8pt;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    /* Tables */
    table.data-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
      font-size: 7.8pt;
    }
    table.data-table th, table.data-table td {
      border: 1px solid #cbd5e1;
      padding: 3.5px 5px;
      vertical-align: top;
      line-height: 1.25;
    }
    table.data-table th {
      background: #e8eefb;
      color: #1e3a8a;
      font-weight: 700;
      text-align: left;
      font-size: 7.8pt;
    }
    table.data-table tr:nth-child(even) td {
      background: #f8fafc;
    }

    .check-list {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3px 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      padding: 5px 8px;
      margin: 4px 0 6px 0;
      font-size: 7.8pt;
    }
    .check-item {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #334155;
    }
    .check-box {
      font-weight: bold;
      color: #2562eb;
      font-size: 8.5pt;
    }

    .persona-card {
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      border-radius: 3px;
      padding: 6px 8px;
      margin-bottom: 6px;
      display: grid;
      grid-template-columns: 120px 1fr;
      gap: 10px;
    }
    .persona-profile {
      border-right: 1px solid #e2e8f0;
      padding-right: 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .persona-name {
      font-size: 9pt;
      font-weight: 800;
      color: #1d293b;
    }
    .persona-meta {
      font-size: 7.5pt;
      color: #64748b;
    }
    .persona-content {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 7.8pt;
    }

    .quote-box {
      background: #fef3c7;
      border-left: 3px solid #f59e0b;
      padding: 4px 8px;
      font-style: italic;
      color: #92400e;
      font-size: 7.6pt;
      margin: 3px 0;
    }

    .color-chip-row {
      display: flex;
      gap: 8px;
      margin: 4px 0 6px 0;
    }
    .color-chip {
      flex: 1;
      border: 1px solid #cbd5e1;
      border-radius: 3px;
      padding: 4px 6px;
      background: #ffffff;
      font-size: 7.2pt;
    }
    .color-swatch {
      height: 10px;
      border-radius: 2px;
      margin-bottom: 3px;
      border: 1px solid rgba(0,0,0,0.1);
    }

    .footnote {
      font-size: 7.2pt;
      font-style: italic;
      color: #64748b;
      margin-top: 2px;
    }

    .tag-must {
      display: inline-block;
      padding: 1px 4px;
      background: #fee2e2;
      color: #991b1b;
      font-weight: 700;
      border-radius: 2px;
      font-size: 6.8pt;
    }
    .tag-should {
      display: inline-block;
      padding: 1px 4px;
      background: #fef3c7;
      color: #92400e;
      font-weight: 700;
      border-radius: 2px;
      font-size: 6.8pt;
    }

    ul, ol {
      margin: 2px 0 4px 0;
      padding-left: 14px;
    }
    li {
      margin-bottom: 1.5px;
      line-height: 1.25;
    }
  </style>
</head>
<body>

  <!-- ================= PAGE 1 ================= -->
  <div class="page">
    <div class="running-header">
      <span>LKPD UI/UX Mobile — Kelas XII (PPLG/RPL) • Pangsit Gusti</span>
      <span>Halaman 1 dari 5</span>
    </div>

    <div class="main-title">LKPD UI/UX MOBILE — KELAS XII (PPLG/RPL)</div>
    <div class="sub-title">FIELD RESEARCH & MOBILE APP DESIGN</div>
    <div class="sub-desc">Mini Project: User Experience Research to High-Fidelity Interactive Prototype</div>
    <div class="badge-bar">
      <span>SMK PUSKOM / PPLG</span>
      <span>Modul Pembelajaran Praktik</span>
    </div>

    <div class="mission-box">
      <strong>MISSION: SOLVE A REAL PROBLEM</strong><br>
      Kalian bukan hanya seorang UI Designer. Kalian berperan sebagai UX Researcher sekaligus UI/UX Designer. Temukan masalah nyata di lapangan. Dengarkan pengguna, amati perilakunya, kumpulkan data, dan analisis secara objektif. Dilarang keras menentukan solusi/aplikasi sebelum melakukan penelitian. Setiap keputusan desain harus berlandaskan fakta lapangan!
    </div>

    <table class="info-table">
      <tr>
        <td class="info-label">BENTUK TUGAS</td>
        <td class="info-value">Kelompok (3 Siswa)</td>
        <td class="info-label">ALOKASI WAKTU</td>
        <td class="info-value">4–6 Pertemuan</td>
      </tr>
      <tr>
        <td class="info-label">TOOLS UTAMA</td>
        <td class="info-value">Figma, Figcraft, G-Docs</td>
        <td class="info-label">METODE</td>
        <td class="info-value">Design Thinking / HCD</td>
      </tr>
    </table>

    <div class="identitas-box">
      <div><strong>Nama Kelompok / Objek:</strong> Pangsit Gusti (UMKM Kuliner Pangsit & Dumpling)</div>
      <div><strong>Anggota Kelompok:</strong> 1. Fabiansyah Putra &nbsp;&nbsp; 2. Hafizh Aimansyah &nbsp;&nbsp; 3. Gusti Ramadhani</div>
    </div>

    <div class="section-title">DESKRIPSI PROYEK</div>
    <p style="margin: 2px 0 4px 0; font-size: 8pt; text-align: justify;">
      Lakukan penelitian langsung di lokasi riil (Kantin, Resto, Cafe, UMKM Kuliner) untuk menemukan <em>pain points</em> pengguna secara nyata dalam alur memesan makanan, memilih varian/level pedas, antrean meja dine-in, dan transaksi pembayaran QRIS.<br>
      <strong>Tantangan Utama:</strong> Dilarang menentukan ide aplikasi sebelum proses Observasi & Wawancara selesai!
    </p>

    <div class="section-title">TUJUAN PEMBELAJARAN</div>
    <ul style="font-size: 8pt;">
      <li>Melakukan field research, observasi, & wawancara riil di gerai kuliner aktif.</li>
      <li>Menyusun Problem Statement & User Persona berbasis fakta dan data lapangan.</li>
      <li>Merancang User Flow, Wireframe, & Design System terstandar di Figma & Figcraft.</li>
      <li>Membuat High-Fidelity Interactive Prototype di Figma yang siap diuji pengguna.</li>
      <li>Melakukan Usability Testing & iterasi desain berdasarkan kendala riil pengguna.</li>
    </ul>

    <div class="section-title">ATURAN FIELD RESEARCH & BUKTI FISIK</div>
    <p style="margin: 2px 0 3px 0; font-size: 7.8pt;">
      <strong>Ketentuan Wajib Lapangan:</strong> Minimal 1 Lokasi • 5 Responden Pengguna • 1 Stakeholder/Informan Utama • Observasi 30–60 Menit • Minimal 5 Pertanyaan Wawancara Terstruktur.
    </p>

    <div style="font-size: 7.8pt; font-weight: bold; color: #1e3a8a; margin-top: 2px;">Checklist Kelengkapan Berkas Riset (Wajib Dilampirkan):</div>
    <div class="check-list">
      <div class="check-item"><span class="check-box">☑</span> Foto Lokasi Penelitian</div>
      <div class="check-item"><span class="check-box">☑</span> Foto Kegiatan Observasi</div>
      <div class="check-item"><span class="check-box">☑</span> Catatan Observasi Lapangan</div>
      <div class="check-item"><span class="check-box">☑</span> Transkrip Hasil Wawancara</div>
      <div class="check-item"><span class="check-box">☑</span> Foto Responden (Izin/Etika)</div>
      <div class="check-item"><span class="check-box">☑</span> Raw Data Hasil Penelitian</div>
    </div>
    <div class="footnote">*Catatan Etika: Hormati privasi responden. Dilarang memotret wajah/data pribadi tanpa izin lisan/tertulis.</div>
  </div>

  <!-- ================= PAGE 2 ================= -->
  <div class="page">
    <div class="running-header">
      <span>LKPD UI/UX Mobile — Kelas XII (PPLG/RPL) • Pangsit Gusti</span>
      <span>Halaman 2 dari 5</span>
    </div>

    <div class="section-title">TAHAP 1 — MENENTUKAN LOKASI PENELITIAN</div>
    <p style="margin: 1px 0 3px 0; font-size: 7.8pt;">Pilih 1 lokasi potensial yang memiliki permasalahan alur/pelayanan nyata:</p>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 25%;">Calon Lokasi</th>
          <th style="width: 40%;">Masalah yang Diduga Awal (Hipotesis)</th>
          <th style="width: 35%;">Lokasi & Alasan Pilihan Kelompok</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>UMKM Kuliner Pangsit & Dumpling "Pangsit Gusti"</strong></td>
          <td>Antrean kasir menumpuk saat jam makan siang, pelanggan bingung memilih level pedas (Level 0–8), nomor meja dine-in sering tertukar, verifikasi bayar QRIS kasir harus bolak-balik cek mutasi HP toko.</td>
          <td>
            <strong>Lokasi:</strong> Gerai Pangsit Gusti Dumpling, Bogor.<br>
            <strong>Alasan:</strong> UMKM kuliner aktif dengan volume pesanan tinggi saat jam makan siang, alur pemesanan dan antrean masih bergantung pada kasir fisik.
          </td>
        </tr>
      </tbody>
    </table>
    <div class="footnote" style="margin-bottom: 5px;">*Pilihlah lokasi yang mudah diakses oleh anggota kelompok demi kelancaran pengumpulan data.</div>

    <div class="section-title">TAHAP 2 — OBSERVASI LAPANGAN & CATATAN DETEKTIF UX</div>
    <table class="data-table" style="margin-bottom: 4px;">
      <tr>
        <td style="width: 33%; background: #f1f5f9;"><strong>Waktu Observasi:</strong><br>20 November 2026 (60 Menit — Jam 12.00–13.00 WIB)</td>
        <td style="width: 33%; background: #f1f5f9;"><strong>Lokasi Spesifik:</strong><br>Area Kasir & Meja Makan Dine-In Gerai Pangsit Gusti</td>
        <td style="width: 34%; background: #f1f5f9;"><strong>Observer:</strong><br>Fabiansyah Putra, Hafizh Aimansyah, Gusti Ramadhani</td>
      </tr>
    </table>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 28%;">Aspek Pengamatan</th>
          <th style="width: 72%;">Hasil Pengamatan Lapangan (Fakta Objektif)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Aktivitas & Proses Pengguna</strong></td>
          <td>Pelanggan datang, berdiri antre di depan kasir, membaca buku menu cetak di meja kasir, memilih varian pangsit/dumpling, menentukan level pedas secara lisan, menyebutkan nomor meja, lalu membayar tunai/QRIS.</td>
        </tr>
        <tr>
          <td><strong>Kesulitan / Masalah Terlihat</strong></td>
          <td>Pelanggan di depan kasir lama berpikir menentukan level pedas dan varian dimsum, membuat antrean di belakangnya mengular. Kasir sering bertanya ulang: <em>"Tadi nomor mejanya berapa kak?"</em> dan <em>"Pedasnya level berapa?"</em>.</td>
        </tr>
        <tr>
          <td><strong>Waktu yang Dibutuhkan Proses</strong></td>
          <td>Waktu pemesanan kasir ±4–8 menit per pelanggan; antrean saat jam sibuk mencapai 15–25 menit.</td>
        </tr>
        <tr>
          <td><strong>Sistem / Teknologi Saat Ini</strong></td>
          <td>Buku menu cetak laminasi di meja kasir, mesin kasir POS manual, lembaran kertas nota kecil ke dapur, dan stiker QRIS statis di etalase kasir.</td>
        </tr>
        <tr>
          <td><strong>Kesalahan yang Sering Terjadi</strong></td>
          <td>Salah catat level pedas (pesan Level 1 tercatat Level 3), pesanan tertukar antar meja karena pelanggan pindah meja tanpa melapor, serta bukti bayar QRIS pelanggan belum tentu dicek kasir secara teliti saat antrean padat.</td>
        </tr>
        <tr>
          <td><strong>Peluang Perbaikan Alur Kerja</strong></td>
          <td>Aplikasi web self-order berbasis scan QR meja (Dine-In) atau Take Away, kustomisasi level pedas interaktif, pembayaran QRIS dinamis otomatis (tanpa ketik nominal manual), antrean pesanan masuk langsung ke dapur secara FIFO.</td>
        </tr>
      </tbody>
    </table>

    <div class="section-title">TUGAS DETEKTIF UX — IDENTIFIKASI PERILAKU PENGGUNA</div>
    <p style="margin: 1px 0 3px 0; font-size: 7.6pt;">Catat minimal 5 perilaku nyata yang Anda amati di lapangan (Contoh: "Pengunjung harus bertanya berulang kali mengenai ketersediaan menu"):</p>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 5%; text-align: center;">No</th>
          <th style="width: 48%;">Perilaku Teramati (Behavior)</th>
          <th style="width: 47%;">Dugaan Masalah Utama (Underlying Issue)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="text-align: center;">1</td>
          <td>Pelanggan berulang kali menanyakan tingkat kepedasan tiap level (<em>"Level 3 itu sepedas apa kak?"</em>)</td>
          <td>Tidak ada indikator visual atau takaran cabai yang informatif pada menu fisik</td>
        </tr>
        <tr>
          <td style="text-align: center;">2</td>
          <td>Pelanggan menengok ke area meja yang kosong saat sedang antre di kasir karena takut kehabisan tempat duduk</td>
          <td>Alur order memaksa antre di kasir dulu sebelum bisa mengamankan tempat dan nomor meja</td>
        </tr>
        <tr>
          <td style="text-align: center;">3</td>
          <td>Kasir memanggil nomor pesanan berkali-kali menggunakan pengeras suara karena pelanggan tidak tahu status masakannya</td>
          <td>Tidak ada sistem pelacakan status pesanan (live tracker) yang bisa dilihat dari ponsel pelanggan</td>
        </tr>
        <tr>
          <td style="text-align: center;">4</td>
          <td>Pelanggan yang ingin menambah minuman/snack malas memesan lagi karena enggan mengantre ulang dari belakang</td>
          <td>Tidak ada mekanisme pemesanan mandiri cepat dari meja tanpa harus kembali ke kasir</td>
        </tr>
        <tr>
          <td style="text-align: center;">5</td>
          <td>Pelanggan membuka aplikasi m-Banking/e-Wallet lalu harus mengetik nominal rupiah secara manual saat scan QRIS</td>
          <td>QRIS di meja kasir berupa QRIS statis tanpa nominal otomatis, rawan salah input angka oleh pelanggan</td>
        </tr>
      </tbody>
    </table>

    <p style="margin: 3px 0 1px 0; font-size: 7.6pt; font-weight: bold; color: #1e3a8a;">
      Pertanyaan Analisis: Perilaku nomor berapa yang paling krusial menunjukkan adanya kendala serius? Mengapa?
    </p>
  </div>

  <!-- ================= PAGE 3 ================= -->
  <div class="page">
    <div class="running-header">
      <span>LKPD UI/UX Mobile — Kelas XII (PPLG/RPL) • Pangsit Gusti</span>
      <span>Halaman 3 dari 5</span>
    </div>

    <div style="background: #f1f5f9; border-left: 3px solid #2562eb; padding: 4px 8px; font-size: 7.8pt; margin-bottom: 6px;">
      <strong>Jawaban:</strong> Perilaku nomor 1 dan 2 paling krusial karena ketidakpastian level pedas membuat pelanggan lama memutuskan pesanan di depan kasir, dan kekhawatiran kehabisan meja memicu antrean berdesakan, menghambat flow operasional restoran secara keseluruhan.
    </div>

    <div class="section-title">TAHAP 3 — WAWANCARA PENGGUNA & MATRIKS HASIL WAWANCARA</div>
    <p style="margin: 1px 0 3px 0; font-size: 7.6pt;">Hasil wawancara langsung bersama Stakeholder Utama (Owner/Kasir Pangsit Gusti) dan Pelanggan:</p>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 18%;">Responden</th>
          <th style="width: 22%;">Masalah Utama</th>
          <th style="width: 20%;">Kebutuhan Nyata</th>
          <th style="width: 20%;">Keluhan Terbesar</th>
          <th style="width: 20%;">Harapan Solusi</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Stakeholder<br>(Owner / Kasir Pangsit Gusti)</strong></td>
          <td>Kewalahan mencatat pesanan lisan saat ramai, salah catat level pedas, dan kasir merangkap verifikasi pembayaran QRIS.</td>
          <td>Pesanan otomatis masuk ke dapur berurutan FIFO, nomor meja terikat akurat, dan verifikasi bayar instan.</td>
          <td><em>"Pusing kalau jam makan siang, orang antre panjang cuma mikir menu di depan kasir, sementara dapur nunggu nota kertas."</em></td>
          <td>Web/App self-order via HP pelanggan terhubung langsung ke dashboard kasir/dapur secara real-time.</td>
        </tr>
        <tr>
          <td><strong>Pelanggan 1<br>(Dimas, Siswa SMK / Pembeli Dine-in)</strong></td>
          <td>Antre lama di kasir hanya untuk pesan 1 porsi pangsit & takut meja keburu diambil orang lain.</td>
          <td>Duduk santai di meja, scan QR meja, langsung pilih menu & bayar.</td>
          <td><em>"Pernah pesan level pedas 2 tapi dikasih level 5 karena kasirnya buru-buru, lidah kebakar."</em></td>
          <td>Menu di HP yang ada tombol pilih level pedas (0–8) dengan jelas.</td>
        </tr>
        <tr>
          <td><strong>Pelanggan 2<br>(Siti Rahma, Karyawati / Take Away)</strong></td>
          <td>Mau pesan take-away cepat tapi terjebak antrean orang yang bingung milih menu dine-in.</td>
          <td>Opsi Take Away langsung bayar QRIS dengan estimasi waktu masak.</td>
          <td><em>"Harus ngetik nominal QRIS manual di m-banking, sering salah masukin angka."</em></td>
          <td>Scan QRIS langsung keluar nominal otomatis dan status langsung terkonfirmasi.</td>
        </tr>
      </tbody>
    </table>

    <div class="section-title">TAHAP 4 — TEMUKAN POLA DATA</div>
    <div style="font-size: 7.8pt; line-height: 1.3; margin-bottom: 4px;">
      <strong>Pola Temuan Kelompok:</strong>
      <ol style="margin: 1px 0 3px 0; padding-left: 14px;">
        <li>Pencatatan pesanan manual di kasir menjadi bottleneck utama penumpukan antrean jam sibuk.</li>
        <li>Pelanggan butuh kejelasan visual level pedas & kepastian nomor meja tanpa harus bolak-balik ke meja kasir.</li>
        <li>Pembayaran QRIS manual memperlambat transaksi karena kasir harus memastikan struk/mutasi satu per satu.</li>
      </ol>
      <div style="background: #e8eefb; padding: 3px 6px; border-radius: 2px; font-size: 7.5pt; color: #1e3a8a;">
        <strong>Data Pendukung Stat:</strong> "Berdasarkan observasi 60 menit & wawancara di Gerai Pangsit Gusti, rata-rata waktu transaksi di kasir memakan ±4–8 menit per orang, dan 80% pelanggan mengeluhkan antrean panjang saat jam makan siang."
      </div>
    </div>

    <div class="section-title">TAHAP 5 — PAIN POINTS PENGGUNA</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 6%; text-align: center;">No</th>
          <th style="width: 44%;">Pain Point</th>
          <th style="width: 50%;">Bukti Riset Lapangan</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="text-align: center;">1</td>
          <td>Antrean kasir panjang & waktu tunggu lama</td>
          <td>Observasi jam 12.00–13.00 mencatat antrean 15–25 menit hanya untuk memesan.</td>
        </tr>
        <tr>
          <td style="text-align: center;">2</td>
          <td>Kesalahan kustomisasi menu & level pedas</td>
          <td>2 dari 5 responden pernah menerima pesanan dengan level pedas yang tidak sesuai nota lisan.</td>
        </tr>
        <tr>
          <td style="text-align: center;">3</td>
          <td>Pembayaran QRIS manual & nomor meja rawan tertukar</td>
          <td>Kasir harus memeriksa layar HP pelanggan untuk verifikasi nominal bayar dan sering bertanya ulang nomor meja.</td>
        </tr>
      </tbody>
    </table>

    <div class="section-title">TAHAP 6 — PROBLEM STATEMENT</div>
    <div style="font-size: 7.6pt; font-style: italic; color: #475569; margin-bottom: 2px;">Format: [User] membutuhkan [Kebutuhan Spesifik] karena [Masalah Utamanya].</div>
    <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-left: 3px solid #2562eb; padding: 4px 8px; font-size: 7.8pt; line-height: 1.35; margin-bottom: 6px;">
      Pelanggan dan Tim Kasir Pangsit Gusti membutuhkan sistem pemesanan mandiri berbasis web mobile dengan fitur scan QR Meja / Take Away, kustomisasi level pedas interaktif, pembayaran QRIS otomatis, serta live order tracker karena alur manual di kasir memicu antrean panjang dan rentan salah catat pesanan.
    </div>

    <div class="section-title">TAHAP 7 — USER PERSONA (BERBASIS DATA RIIL)</div>
    <div class="persona-card">
      <div class="persona-profile">
        <div class="persona-name">Aditya Pratama</div>
        <div class="persona-meta">Usia: 17 Tahun</div>
        <div class="persona-meta">Pekerjaan: Siswa SMK</div>
        <div class="persona-meta">Tipe: Pecinta Kuliner Pedas</div>
      </div>
      <div class="persona-content">
        <strong>Goals & Harapan:</strong>
        <ul style="margin: 0; padding-left: 12px;">
          <li>Pesan pangsit & dumpling langsung dari meja tanpa harus berdiri antre di kasir.</li>
          <li>Memilih level pedas (Level 0–8) dan topping tambahan dengan visual yang jelas.</li>
          <li>Bayar instan via QRIS (nominal otomatis) dan memantau status pesanan (dimasak → siap diantar) dari HP.</li>
        </ul>
      </div>
    </div>
  </div>

  <!-- ================= PAGE 4 ================= -->
  <div class="page">
    <div class="running-header">
      <span>LKPD UI/UX Mobile — Kelas XII (PPLG/RPL) • Pangsit Gusti</span>
      <span>Halaman 4 dari 5</span>
    </div>

    <div class="persona-card" style="margin-bottom: 6px;">
      <div class="persona-profile" style="border-right: 1px solid #e2e8f0;">
        <div style="font-weight: bold; font-size: 8pt; color: #1e3a8a;">Karakter Persona</div>
        <div class="persona-meta">Smartphone User</div>
        <div class="persona-meta">Waktu Istirahat Terbatas</div>
        <div class="persona-meta">Cashless (E-Wallet)</div>
      </div>
      <div class="persona-content">
        <div class="quote-box">
          "Pengennya pas masuk resto bisa langsung duduk di meja yang kosong, scan QR, pilih level pedas favorit tanpa desak-desakan di kasir, bayar QRIS nominal langsung muncul, terus santai nunggu pesanan datang."
        </div>
        <strong>Pain Points Utama:</strong>
        <ul style="margin: 0; padding-left: 12px; font-size: 7.6pt;">
          <li>Malas antre berdiri lama saat lapar di jam istirahat siang yang singkat (30–45 menit).</li>
          <li>Pernah salah dapat level pedas karena kasir salah dengar pesanan saat kondisi bising.</li>
          <li>Ribet harus ketik manual nominal uang saat bayar pakai QRIS statis.</li>
          <li>Bingung kapan makanan selesai dibuat karena kasir memanggil pakai suara tidak jelas.</li>
        </ul>
      </div>
    </div>

    <div class="section-title">TAHAP 8 — USER JOURNEY MAP (EKSISTING)</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 20%;">Tahapan</th>
          <th style="width: 42%;">Aktivitas Pengguna</th>
          <th style="width: 14%; text-align: center;">Perasaan</th>
          <th style="width: 24%;">Masalah Terjadi</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. Pre-Process</strong></td>
          <td>Datang ke gerai Pangsit Gusti, lihat antrean kasir panjang, cari-cari meja kosong sambil antre berdiri.</td>
          <td style="text-align: center; font-size: 11pt;">😐</td>
          <td>Khawatir meja kehabisan, lelah berdiri mengantre lama.</td>
        </tr>
        <tr>
          <td><strong>2. Main Process</strong></td>
          <td>Berdiri di depan kasir, baca menu laminasi, bingung pilih level pedas, sebutkan pesanan lisan, buka m-banking lalu scan QR statis dan ketik nominal manual.</td>
          <td style="text-align: center; font-size: 11pt;">😡</td>
          <td>Bingung takaran pedas, kasir salah dengar nomor meja, nominal QRIS harus diketik manual.</td>
        </tr>
        <tr>
          <td><strong>3. Post-Process</strong></td>
          <td>Duduk di meja, menunggu pesanan tanpa kepastian waktu, menunggu nama/nomor dipanggil secara manual.</td>
          <td style="text-align: center; font-size: 11pt;">😐</td>
          <td>Tidak tahu pesanan sedang dimasak atau tertinggal; pesanan sempat salah antar ke meja sebelah.</td>
        </tr>
      </tbody>
    </table>

    <div class="section-title">TAHAP 9 — IDE SOLUSI</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 30%;">Solusi 1</th>
          <th style="width: 30%;">Solusi 2</th>
          <th style="width: 40%; background: #dbeafe; color: #1e40af;">Solusi Terpilih</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Pemasangan papan menu LED digital besar di atas kasir dan penambahan 1 staf kasir baru.</td>
          <td>Pemesanan via formulir Google Forms / pesan otomatis via WhatsApp Bot.</td>
          <td style="background: #f0fdf4; border-left: 2px solid #16a34a;">
            <strong>Web App Mobile "Pangsit Gusti Self-Order":</strong><br>
            Scan QR Meja (Dine-In) / Take Away, Kustomisasi Menu & Level Pedas Live, Pembayaran QRIS Dinamis Otomatis, Live Order Tracker, dan Dashboard Kasir/Dapur FIFO.
          </td>
        </tr>
      </tbody>
    </table>

    <div class="section-title">TAHAP 10 — PRIORITAS FITUR (MoSCoW)</div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 45%;">Fitur Aplikasi</th>
          <th style="width: 40%;">Masalah Ter-Solve</th>
          <th style="width: 15%; text-align: center;">Prioritas</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Scan QR Meja & Mode Pesanan (Dine-In / Take Away)</strong></td>
          <td>Pelanggan langsung memesan dari meja tanpa antre kasir</td>
          <td style="text-align: center;"><span class="tag-must">Must Have</span></td>
        </tr>
        <tr>
          <td><strong>Kustomisasi Menu & Selector Level Pedas (Level 0–8)</strong></td>
          <td>Memilih varian pangsit/dumpling & level pedas akurat</td>
          <td style="text-align: center;"><span class="tag-must">Must Have</span></td>
        </tr>
        <tr>
          <td><strong>Pembayaran QRIS Dinamis (Nominal Otomatis)</strong></td>
          <td>Menghilangkan salah ketik nominal & auto-redirect saat lunas</td>
          <td style="text-align: center;"><span class="tag-must">Must Have</span></td>
        </tr>
        <tr>
          <td><strong>Live Order Status Tracker (Menunggu → Dimasak → Siap)</strong></td>
          <td>Pelanggan memantau progres pesanan secara real-time</td>
          <td style="text-align: center;"><span class="tag-must">Must Have</span></td>
        </tr>
        <tr>
          <td><strong>Riwayat Pesanan & Fitur Cetak Nota / Download PDF</strong></td>
          <td>Bukti transaksi digital pelanggan & download invoice</td>
          <td style="text-align: center;"><span class="tag-should">Should Have</span></td>
        </tr>
        <tr>
          <td><strong>Fitur Notifikasi Audio Meja Dapur / POS Kasir</strong></td>
          <td>Dapur langsung dengar lonceng saat ada pesanan baru</td>
          <td style="text-align: center;"><span class="tag-should">Should Have</span></td>
        </tr>
      </tbody>
    </table>

    <div class="section-title">TAHAP 11 & 12 — USER FLOW & WIREFRAME</div>
    <div style="font-size: 7.6pt; line-height: 1.35; background: #f8fafc; border: 1px solid #cbd5e1; padding: 4px 6px;">
      <strong>Main Flow:</strong> Buka Kamera HP / Browser → Scan QR Meja → Pilih Menu (Pangsit/Dumpling/Minuman) → Kustomisasi Level Pedas (0–8) & Catatan → Masuk Keranjang (Cart) → Checkout (Konfirmasi Meja & Data) → Scan QRIS (Nominal Otomatis) → Pembayaran Terverifikasi → Live Tracker Pesanan.<br>
      <strong>Alternative Flow:</strong> Pilih Mode Take Away → Masukkan Nama & Nomor WA → Pilih Menu & Level Pedas → Checkout QRIS / Tunai Kasir → Pantau Nomor Antrean Ambil di Layar.
    </div>
  </div>

  <!-- ================= PAGE 5 ================= -->
  <div class="page">
    <div class="running-header">
      <span>LKPD UI/UX Mobile — Kelas XII (PPLG/RPL) • Pangsit Gusti</span>
      <span>Halaman 5 dari 5</span>
    </div>

    <div style="font-size: 7.8pt; font-weight: bold; color: #1e3a8a; margin-bottom: 2px;">Checklist Wireframe (Min 8 Screen):</div>
    <div class="check-list" style="margin-bottom: 6px;">
      <div class="check-item"><span class="check-box">☑</span> Splash & Auth (Login Customer)</div>
      <div class="check-item"><span class="check-box">☑</span> Home Main (Kategori Menu & Banner)</div>
      <div class="check-item"><span class="check-box">☑</span> Search / Catalog (Filter Pedas/Dimsum)</div>
      <div class="check-item"><span class="check-box">☑</span> Detail Screen (Pilih Level Pedas & Notes)</div>
      <div class="check-item"><span class="check-box">☑</span> Form / Action (Keranjang & Modal Order)</div>
      <div class="check-item"><span class="check-box">☑</span> Confirmation (Ringkasan Pesanan & Meja)</div>
      <div class="check-item"><span class="check-box">☑</span> Status / Profile (Payment QRIS Modal)</div>
      <div class="check-item"><span class="check-box">☑</span> History / Success (Live Order Tracker)</div>
    </div>

    <div class="section-title">TAHAP 13 & 14 — UI & PROTOTYPE SETUP</div>
    <div style="font-size: 7.6pt; font-weight: bold; color: #334155; margin-bottom: 2px;">Design System Colors:</div>
    <div class="color-chip-row">
      <div class="color-chip">
        <div class="color-swatch" style="background: #dc2626;"></div>
        <strong>Primary Red:</strong> #DC2626<br><span style="color:#64748b;">Chili Red & Spicy Accent</span>
      </div>
      <div class="color-chip">
        <div class="color-swatch" style="background: #ea580c;"></div>
        <strong>Primary Orange:</strong> #EA580C<br><span style="color:#64748b;">Warm Flame / Spicy Warmth</span>
      </div>
      <div class="color-chip">
        <div class="color-swatch" style="background: #fbbf24;"></div>
        <strong>Secondary:</strong> #FBBF24<br><span style="color:#64748b;">Golden Crisp / Dumpling Crust</span>
      </div>
      <div class="color-chip">
        <div class="color-swatch" style="background: #18181b;"></div>
        <strong>Neutral Dark:</strong> #18181B<br><span style="color:#64748b;">Deep Slate / High Contrast</span>
      </div>
      <div class="color-chip">
        <div class="color-swatch" style="background: #ffffff; border: 1px solid #cbd5e1;"></div>
        <strong>Background:</strong> #FAFAFA / #FFF<br><span style="color:#64748b;">Clean Canvas & Cards</span>
      </div>
    </div>

    <div style="font-size: 7.6pt; margin-bottom: 6px;">
      <strong>Micro-Interactions Wajib:</strong> Slider/badge interaktif pemilih level pedas (warna cabai menyala bertahap dari hijau ke merah tua), counter item di keranjang dengan transisi bounce halus, QRIS modal dengan auto-polling status bayar real-time yang langsung redirect otomatis saat lunas, dan timeline status pesanan dengan animasi pulsing dot.
    </div>

    <div class="section-title">TAHAP 15 & 16 — USABILITY TESTING & ITERASI DESAIN</div>
    <p style="margin: 1px 0 2px 0; font-size: 7.5pt;">Kembali ke lapangan & uji prototype kepada minimal 3 pengguna asli dengan tugas nyata (Task Scenario):</p>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 22%;">Responden</th>
          <th style="width: 15%; text-align: center;">Status Task</th>
          <th style="width: 31%;">Kendala UX yang Ditemukan</th>
          <th style="width: 32%;">Rencana Iterasi (Before → After)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>User 1 (Asli)<br>Pelanggan Dine-in</strong></td>
          <td style="text-align: center;"><span style="color:#16a34a; font-weight:bold;">☑ Sukses</span> &nbsp; ☐ Gagal</td>
          <td>Sempat ragu apakah level pedas 3 sangat pedas atau sedang saat memesan.</td>
          <td>Menambahkan label penjelas pedas ("Sedang", "Pedas Gurih", "Ekstra Pedas") di bawah indikator level.</td>
        </tr>
        <tr>
          <td><strong>User 2 (Asli)<br>Pelanggan Take Away</strong></td>
          <td style="text-align: center;"><span style="color:#16a34a; font-weight:bold;">☑ Sukses</span> &nbsp; ☐ Gagal</td>
          <td>Bingung cara bayar kalau nominal QRIS harus diketik manual di m-banking.</td>
          <td>Menerapkan QRIS Dinamis (Tag 54) sehingga saat scan, nominal langsung terisi otomatis di e-wallet pengguna.</td>
        </tr>
        <tr>
          <td><strong>User 3 (Asli)<br>Kasir / Owner Gerai</strong></td>
          <td style="text-align: center;"><span style="color:#16a34a; font-weight:bold;">☑ Sukses</span> &nbsp; ☐ Gagal</td>
          <td>Khawatir ada pesanan belum bayar yang sudah terlanjur dimasak dapur.</td>
          <td>Pesanan berstatus PENDING dipisahkan di tab khusus, hanya pesanan PAID / Terkonfirmasi Kasir yang masuk antrean dapur.</td>
        </tr>
      </tbody>
    </table>

    <div class="section-title">RUBRIK PENILAIAN (100%)</div>
    <div style="font-size: 7.4pt; color: #475569; margin-bottom: 2px;">
      <strong>TAHAP W & X — Laporan UX Case Study & Presentasi:</strong> Susun UX Case Study PDF/Figma dengan urutan: Cover → Background → Research → Findings → Persona & Journey → Flow → Wireframe → UI System → Prototype → UT Result → Before/After Iteration.
    </div>
    <div style="font-size: 7.4pt; color: #475569; margin-bottom: 3px;">
      <strong>Urutan Presentasi Final (10–15 Menit):</strong> Masalah → Field Research → Temuan → Solusi → Demo Prototype → Hasil Testing → Iterasi.
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 80%;">Komponen Penilaian</th>
          <th style="width: 20%; text-align: center;">Bobot</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Field Research & Dokumentasi Riset Lapangan</td>
          <td style="text-align: center; font-weight: bold;">20%</td>
        </tr>
        <tr>
          <td>Wawancara, Data Pengguna, & Analisis Masalah</td>
          <td style="text-align: center; font-weight: bold;">20%</td>
        </tr>
        <tr>
          <td>User Persona, Journey, & User Flow</td>
          <td style="text-align: center; font-weight: bold;">15%</td>
        </tr>
        <tr>
          <td>Wireframe, UI Design System, & Interactive Prototype</td>
          <td style="text-align: center; font-weight: bold;">30%</td>
        </tr>
        <tr>
          <td>Usability Testing, Iterasi, & Presentasi Case Study</td>
          <td style="text-align: center; font-weight: bold;">15%</td>
        </tr>
      </tbody>
    </table>
  </div>

</body>
</html>
`;

fs.writeFileSync('lkpd_pangsit_gusti.html', htmlContent);

const htmlFilePath = path.resolve('lkpd_pangsit_gusti.html');
const outputPdfPath = path.resolve('C:/Users/FABIAN/Downloads/LKPD_UI_UX_Pangsit_Gusti.pdf');
const chromePath = 'C:\\\\Program Files\\\\Google\\\\Chrome\\\\Application\\\\chrome.exe';

console.log('Generating PDF via Headless Chrome...');
execFileSync(chromePath, [
  '--headless',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--print-to-pdf=' + outputPdfPath,
  url.pathToFileURL(htmlFilePath).href
]);

console.log('PDF Generated successfully at:', outputPdfPath);
