// Centralized Projects Data
export type ProjectVisual = {
  icon: string;
  gradient: string;
};

export type FeatureModule = {
  icon: string;
  module: string;
  features: { name: string; desc: string }[];
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  category: string;
  desc: string;
  longDesc: string;
  stack: string[];
  visuals: ProjectVisual[];
  screenshot?: string;
  screenshots?: string[];
  featureModules?: FeatureModule[];
  demoUrl?: string;
  repoUrl?: string;
  statusBadge?: string;
};

export const categories = ["All", "AI & Data", "Full Stack", "Web Dev", "Network Security", "Education"];

export const projects: Project[] = [
  // ═══ TOP 6 FLAGSHIP PROJECTS (SHOWN FIRST ON HOMEPAGE) ═══
  {
    slug: "ouners-ai-platform",
    title: "OUNERS AI — Multi-Tenant AI Agent, Omnichannel CRM & Mini ERP",
    type: "AI & SaaS",
    category: "AI & Data",
    desc: "Platform SaaS Multi-Tenant AI Agent untuk Sales & CS 24/7: Omnichannel One Inbox (WA, IG, TikTok, Web), RAG pgvector Knowledge Base, OpenAI Realtime WebRTC Voice, CRM Pipeline otomatis, dan Mini ERP.",
    longDesc:
      "Platform SaaS enterprise multi-tenant OUNERS AI yang dirancang agar siap disewakan ke berbagai perusahaan dengan isolasi data penuh berbasis Supabase PostgreSQL Row Level Security (RLS) dan pencarian dokumen berbasis pgvector RAG. Menghadirkan Multi-Model AI Brain Router (Google Gemini 2.5 Flash/Pro, GPT-4o, DeepSeek V3, dan Kimi via BYOK/OpenRouter), OpenAI Realtime WebRTC Voice Agent, Omnichannel One Inbox (WhatsApp, Instagram, TikTok, Web, Shopee, Telegram) dengan sakelar instan AI ACTIVE ↔ HUMAN TAKEOVER & Ringkas Chat otomatis, Agentic CRM Pipeline (penangkapan leads, penjadwalan Google Calendar/iCal, split DP), Meta Conversions API (CAPI), serta Mini ERP terintegrasi (katalog stok real-time & pembuatan invoice langsung dari percakapan).",
    stack: [
      "Next.js 16 (App Router)",
      "TypeScript 5",
      "Tailwind CSS v4",
      "Supabase PostgreSQL (RLS & pgvector)",
      "Google Gemini AI (@google/genai)",
      "OpenAI Realtime WebRTC Voice",
      "OpenRouter Multi-Model Router",
      "Meta CAPI & Omnichannel Webhook",
      "Framer Motion",
      "Vercel Serverless",
    ],
    demoUrl: "https://ai-stelar-ouners.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/ai-stelar-ouners",
    statusBadge: "Flagship AI SaaS",
    screenshot: "/projects/screenshots/ouners-ai-1.webp",
    screenshots: [
      "/projects/screenshots/ouners-ai-1.webp",
      "/projects/screenshots/ouners-ai-2.webp",
      "/projects/screenshots/ouners-ai-3.webp",
    ],
    visuals: [
      { icon: "🤖", gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0284c7 100%)" },
      { icon: "🎙️", gradient: "linear-gradient(135deg, #1e3a8a 0%, #0284c7 50%, #06b6d4 100%)" },
      { icon: "⚡", gradient: "linear-gradient(135deg, #0284c7 0%, #06b6d4 50%, #0f172a 100%)" },
    ],
    featureModules: [
      {
        icon: "🏢",
        module: "Multi-Tenant Workspace & Multi-Model AI Brain",
        features: [
          { name: "Isolasi Multi-Tenant & Kuota Paket", desc: "Pemisahan data per perusahaan penyewa (RLS Supabase) dengan manajemen kuota AI Credits, Human Agents, dan paket Core hingga Enterprise" },
          { name: "Multi-Model Brain Router + BYOK", desc: "Mendukung Google Gemini, GPT-4o, DeepSeek V3, dan Kimi (Moonshot AI) lengkap dengan Guardrails & SOP Accuracy Control" },
          { name: "OpenAI Realtime WebRTC Voice", desc: "Interaksi suara real-time latensi rendah berbasis WebRTC ephemeral token & SDP GA endpoints" },
        ],
      },
      {
        icon: "💬",
        module: "Omnichannel One Inbox, RAG & Agentic CRM/ERP",
        features: [
          { name: "Knowledge Base RAG (PDF & pgvector)", desc: "Unggah SOP penjualan, katalog produk, dan FAQ per tenant untuk memperkaya konteks jawaban AI secara akurat" },
          { name: "AI Active ↔ Human Takeover", desc: "Satu dashboard percakapan WhatsApp, IG, TikTok, Web, dan Telegram dengan ringkasan chat otomatis saat eskalasi ke staf manusia" },
          { name: "Built-in CRM Pipeline & Mini ERP", desc: "AI otomatis mencatat leads, menjadwalkan demo (Google Calendar/iCal), mengurus split DP, memotong stok, hingga menerbitkan invoice" },
        ],
      },
    ],
  },
  {
    slug: "karsatigo-ecommerce",
    title: "Karsatigo Official — Streetwear E-Commerce & Biteship Logistics",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Platform e-commerce produksi komersial brand streetwear Karsatigo (Laravel 13 & PHP 8.3): Preorder/rilis terbatas, dual payment gateway (Midtrans & Xendit), kalkulasi ongkir & tracking webhook Biteship, Google OAuth, dan proteksi Cloudflare Turnstile.",
    longDesc:
      "Platform e-commerce produksi penuh untuk brand streetwear & pakaian kreatif Karsatigo Official (#banggahidupdidesa) oleh Tigo Kreatip yang dibangun dengan Laravel 13 dan PHP 8.3. Mendukung katalog varian ukuran/koleksi, wishlist tersinkronisasi akun, kupon & promosi, proses checkout terproteksi Cloudflare Turnstile dan rate limiting ketat, integrasi pembayaran multi-gateway (Midtrans, Xendit, serta konfirmasi transfer manual), perhitungan ongkir wilayah otomatis + pembuatan pengiriman & pelacakan resi real-time via Biteship Webhook, ulasan produk pasca-pembelian, serta dasbor admin lengkap (keuangan, manajemen pesanan, notifikasi real-time, banner, dan talent).",
    stack: [
      "Laravel 13 & PHP 8.3",
      "Tailwind CSS & Vite",
      "Biteship Shipping & Webhook API",
      "Midtrans & Xendit Payment Gateway",
      "Cloudflare Turnstile Security",
      "Google OAuth (Laravel Socialite)",
      "MySQL / Relational DB",
      "PHPUnit 12 Testing",
    ],
    demoUrl: "https://karsatigo.com/",
    repoUrl: "https://github.com/firstian1000/karsatigo",
    statusBadge: "Live Commercial Brand",
    screenshot: "/projects/screenshots/karsatigo-1.webp",
    screenshots: [
      "/projects/screenshots/karsatigo-1.webp",
      "/projects/screenshots/karsatigo-2.webp",
      "/projects/screenshots/karsatigo-3.webp",
      "/projects/screenshots/karsatigo-4.webp",
    ],
    visuals: [
      { icon: "👕", gradient: "linear-gradient(135deg, #09090b 0%, #27272a 50%, #52525b 100%)" },
      { icon: "📦", gradient: "linear-gradient(135deg, #18181b 0%, #3f3f46 50%, #09090b 100%)" },
      { icon: "🛡️", gradient: "linear-gradient(135deg, #27272a 0%, #09090b 50%, #3f3f46 100%)" },
    ],
    featureModules: [
      {
        icon: "🛍️",
        module: "Storefront, Varian Koleksi & Checkout Aman",
        features: [
          { name: "Katalog Rilisan Terbatas & Preorder", desc: "Halaman koleksi, varian ukuran/stok, wishlist tersinkronisasi akun, ulasan terverifikasi, dan kupon diskon dinamis" },
          { name: "Multi-Gateway Payment (Midtrans & Xendit)", desc: "Mendukung pembayaran otomatis via webhook Midtrans & Xendit, pembatalan pembayaran aman, serta konfirmasi transfer manual" },
          { name: "Keamanan Cloudflare Turnstile & Throttle", desc: "Proteksi anti-bot Turnstile dan rate limiting khusus pada checkout, pelacakan pesanan, serta endpoint webhook" },
        ],
      },
      {
        icon: "🚚",
        module: "Otomasi Logistik Biteship & Admin Keuangan",
        features: [
          { name: "Biteship Shipping & Verified Webhook", desc: "Cek ongkir wilayah dinamis, pembuatan pickup kurir langsung dari panel admin, serta pembaruan status resi real-time" },
          { name: "Panel Admin Komprehensif", desc: "Dashboard penjualan, manajemen produk/kategori/banner/promosi, notifikasi pesanan, laporan keuangan, dan modul talent" },
        ],
      },
    ],
  },
  {
    slug: "alvin-swalayan",
    title: "Alvin Swalayan — Grocery Delivery E-Commerce & Admin POS",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Platform e-commerce supermarket lokal terpadu di Banda Aceh: Katalog 109 produk & 14 kategori, checkout multi-metode (Midtrans QRIS/VA, Transfer Bank, COD), panel kasir cerdas berfitur Text-to-Speech audio notification, optimasi 0ms optimistic UI, dan ekspor pembukuan Excel.",
    longDesc:
      "Aplikasi web e-commerce supermarket lokal full-stack untuk jaringan ritel fisik Alvin Swalayan (Banda Aceh) yang dibangun dengan Next.js 15.5.26 App Router (Server Components & Route Handlers), React 19.1.0, TypeScript 5, dan Tailwind CSS v4. Menghadirkan katalog dinamis 14 kategori dan 109 produk dengan pencarian cerdas multi-keyword & fuzzy matching, perhitungan otomatis subtotal, voucher promo, dan proteksi batas stok toko. Dilengkapi 3 alur pembayaran fleksibel (Midtrans Snap untuk QRIS & Virtual Account Bank, Transfer Manual dengan verifikasi bukti bayar kasir, serta COD tunai), integrasi WhatsApp Gateway (Fonnte API) untuk broadcast pesanan otomatis, sistem suara pengumuman kasir Text-to-Speech (Web Audio API & SpeechSynthesis), arsitektur dual-layer storage (Optimistic UI 0ms + Supabase PostgreSQL Cloud Sync with pending queue), manajemen banner dan voucher diskon dinamis, serta ekspor pembukuan omset kasir otomatis ke format spreadsheet Microsoft Excel (.xlsx).",
    stack: [
      "Next.js 15.5 (App Router)",
      "React 19.1 & TypeScript 5",
      "Tailwind CSS v4",
      "Supabase PostgreSQL",
      "Midtrans Payment Gateway (QRIS & VA)",
      "WhatsApp Gateway (Fonnte API)",
      "Web Audio & SpeechSynthesis TTS",
      "Vercel Serverless Edge",
      "Vercel Web Analytics",
      "write-excel-file (.xlsx)",
      "Lucide React Icons",
      "Optimistic UI & BroadcastChannel",
    ],
    demoUrl: "https://ecomerce-swalayan.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/ecomerce-swalayan",
    statusBadge: "Live Production",
    screenshot: "/projects/screenshots/alvin-swalayan-1.webp",
    screenshots: [
      "/projects/screenshots/alvin-swalayan-1.webp",
      "/projects/screenshots/alvin-swalayan-2.webp",
      "/projects/screenshots/alvin-swalayan-3.webp",
      "/projects/screenshots/alvin-swalayan-4.webp",
      "/projects/screenshots/alvin-swalayan-5.webp",
    ],
    visuals: [
      { icon: "🛒", gradient: "linear-gradient(135deg, #E5391B 0%, #C62818 50%, #FF6D00 100%)" },
      { icon: "🛍️", gradient: "linear-gradient(135deg, #FF6D00 0%, #E5391B 50%, #991B1B 100%)" },
      { icon: "💳", gradient: "linear-gradient(135deg, #10B981 0%, #059669 50%, #047857 100%)" },
    ],
    featureModules: [
      {
        icon: "🛒",
        module: "Etalase Pelanggan: Katalog, Pencarian Cerdas & Detail Produk",
        features: [
          { name: "Grid 14 Kategori & 109 Produk", desc: "Navigasi cepat kategori sembako, minuman, mie instan, bumbu masak, personal care, perlengkapan bayi, produk segar, frozen food, hingga pet care" },
          { name: "Pencarian Multi-Keyword & Fuzzy", desc: "Pencarian cerdas yang memecah kata kunci majemuk dan menampilkan saran pencarian populer dengan sinkronisasi live real-time" },
          { name: "Filter Dinamis & Pengurutan", desc: "Filter kategori, filter merek/brand yang stoknya tersedia, filter diskon khusus, serta sortir berdasarkan terlaris, harga termurah, harga termahal, dan produk terbaru" },
          { name: "Detail Produk Komprehensif", desc: "Galeri foto jernih dengan fallback gambar anti-rusak, SKU unik, brand, satuan kemasan, indikator stok jujur real-time, dan rekomendasi produk terkait" },
        ],
      },
      {
        icon: "🛍️",
        module: "Transaksi & Checkout: Keranjang Belanja, Kupon & Multi-Metode Bayar",
        features: [
          { name: "Keranjang Belanja Persistent", desc: "Kontrol kuantitas instan, perhitungan otomatis subtotal & penghematan diskon, batas kuantitas sesuai stok rak toko, dan fitur pesan ulang cepat" },
          { name: "Checkout Fleksibel & Ongkir Otomatis", desc: "Opsi pengantaran kurir swalayan ke alamat rumah di Banda Aceh atau ambil mandiri di toko (pickup)" },
          { name: "Voucher Diskon & Kupon Promosi", desc: "Sistem validasi kode voucher untuk potongan harga nominal (Rp) maupun persen (%) dengan proteksi minimal belanja" },
          { name: "Jalur Pembayaran Lengkap", desc: "Terintegrasi Midtrans Snap untuk QRIS (GoPay, ShopeePay, OVO, Dana) & Virtual Account, Transfer Bank Manual (BCA, BRI, BSI, Bank Aceh Syariah), serta opsi COD tunai" },
        ],
      },
      {
        icon: "📦",
        module: "Pelacakan Pesanan & Akun Pembeli: Tracking, Bukti Bayar & SSO Google",
        features: [
          { name: "Stepper Pelacakan 5 Tahap", desc: "Timeline interaktif status pesanan dari Menunggu Pembayaran ➔ Verifikasi Bukti ➔ Diproses Toko ➔ Dikirim Kurir ➔ Selesai" },
          { name: "Unggah & Verifikasi Bukti Transfer", desc: "Upload bukti transfer interaktif langsung dari HP/laptop dengan status verifikasi kasir dan tampilan penolakan tegas jika mutasi belum masuk" },
          { name: "WhatsApp Order Tracker", desc: "Tautan chat langsung ke WhatsApp kasir toko swalayan dengan format pesan otomatis memuat nomor pesanan dan rincian item" },
          { name: "Autentikasi & Multi-Alamat", desc: "Login resmi Google OAuth (Gmail SSO), 1-Tap Quick Demo Login, serta buku alamat pengiriman tersimpan dengan fitur jadikan alamat utama" },
        ],
      },
      {
        icon: "🏪",
        module: "Admin & POS Kasir: Notifikasi Suara (TTS) & Verifikasi Pesanan",
        features: [
          { name: "Pengumuman Suara Kasir (TTS)", desc: "Web Audio & SpeechSynthesis cerdas yang otomatis berbicara mengumumkan pesanan baru masuk dan bukti transfer baru berbahasa Indonesia" },
          { name: "Dashboard Statistik Omset", desc: "Kartu ringkasan omset penjualan harian/mingguan/bulanan, total transaksi, antrean pesanan perlu diproses, dan peringatan stok menipis (≤ 5 unit)" },
          { name: "Verifikasi Pembayaran & Bukti Struk", desc: "Modal pratinjau bukti bayar resolusi tinggi dengan tombol zoom, verifikasi 1-klik, dan modal penolakan bukti dengan alasan custom" },
          { name: "Pemberitahuan WhatsApp Otomatis (Fonnte)", desc: "Pengiriman pesan WhatsApp otomatis ke pelanggan saat bukti bayar diterima, ditolak, atau pesanan mulai dikirim kurir" },
        ],
      },
      {
        icon: "📊",
        module: "Manajemen Toko: Optimistic 0ms UI, Import CSV & Ekspor Excel",
        features: [
          { name: "Manajemen Produk Instan (0ms)", desc: "Penyimpanan optimistik tanpa jeda, upload foto file/Google Drive/URL internet, validasi SKU unik, dan tool pembersih data ganda" },
          { name: "Import CSV Produk Massal", desc: "Unggah ratusan katalog produk sekaligus via template CSV dengan pratinjau baris valid dan deteksi duplikasi sebelum simpan" },
          { name: "Kelola Kategori, Banner & Voucher", desc: "Pengaturan mandiri 14 kategori utama swalayan, slider banner promosi beranda, dan kupon potongan harga" },
          { name: "Laporan Penjualan & Ekspor Excel (.xlsx)", desc: "Analisis performa produk terlaris dan unduh rekap pembukuan penjualan kasir langsung ke format spreadsheet Excel resmi" },
        ],
      },
    ],
  },
  {
    slug: "grand-tamansari-wimala-land",
    title: "Grand Tamansari (Wimala-Land) — Kumala Cluster",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Sistem terpadu tata kelola klaster perumahan: Peta siteplan SVG interaktif, portal warga, sistem tagihan IPL & meteran air, gateway Midtrans, otomasi Fonnte/Nodemailer, PWA mobile native, dan isolasi dual-session anti-bentrok.",
    longDesc:
      "Aplikasi web enterprise full-stack Sistem Pengelolaan Kawasan Perumahan Kumala Cluster (Grand Tamansari / Wimala-Land) yang dibangun dengan Next.js 15.5.25 App Router (Server Components & Route Handlers), React 19.3.0, TypeScript 5, dan Tailwind CSS v4. Menghadirkan sinkronisasi 100% data warga dengan peta siteplan SVG interaktif berfitur drag-and-drop marker kavling (koordinat X% & Y%). Dilengkapi portal mandiri warga untuk tagihan terpadu (IPL, meteran air m³, denda fleksibel), pembayaran online Midtrans Snap (QRIS, VA Bank) & verifikasi transfer manual, generator invoice bulanan otomatis, broadcast selektif via WhatsApp (Fonnte API) & Email (Nodemailer SMTP), pusat pengaduan berstatus transparan, Progressive Web App (PWA) dengan custom Service Worker & fitur Double Back to Exit, isolasi dual-session (gt_admin_session & gt_warga_session) anti-bentrok multi-tab, auto-logout 5 menit inactivity timeout, antarmuka ramah orang tua (Elderly-Friendly UI), serta arsitektur dual-database real-time Google Firebase Cloud Firestore (v12.19.0) & Supabase PostgreSQL.",
    stack: [
      "Next.js 15.5 (App Router)",
      "React 19.3 & TypeScript 5",
      "Tailwind CSS v4",
      "Firebase Cloud Firestore",
      "Supabase SSR & Client",
      "Midtrans Payment Gateway",
      "Interactive SVG Engine",
      "WhatsApp Gateway (Fonnte API)",
      "Nodemailer (SMTP Service)",
      "PWA & Custom Service Worker",
      "Recharts Analytics",
      "SheetJS (Excel .xlsx)",
      "Radix UI & Lucide React",
      "Vercel Serverless Edge",
    ],
    demoUrl: "https://wimala-land.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/siteplan-clustert",
    statusBadge: "Live Production",
    screenshot: "/projects/screenshots/wimala-land-1.webp",
    screenshots: [
      "/projects/screenshots/wimala-land-1.webp",
      "/projects/screenshots/wimala-land-2.webp",
      "/projects/screenshots/wimala-land-3.webp",
      "/projects/screenshots/wimala-land-4.webp",
      "/projects/screenshots/wimala-land-5.webp",
    ],
    visuals: [
      { icon: "🏡", gradient: "linear-gradient(135deg, #1e3a8a 0%, #2067A1 50%, #1F7D4E 100%)" },
      { icon: "🗺️", gradient: "linear-gradient(135deg, #2067A1 0%, #1F7D4E 50%, #047857 100%)" },
      { icon: "📱", gradient: "linear-gradient(135deg, #1F7D4E 0%, #1e3a8a 50%, #2067A1 100%)" },
    ],
    featureModules: [
      {
        icon: "🏢",
        module: "Super Admin: Peta Siteplan SVG & Master Data Warga",
        features: [
          { name: "Peta SVG Interaktif Multi-Cluster", desc: "Denah vektor visual klaster (Kamala, Lily, Bougenvile) dengan indikator warna status pembayaran (Hijau = Lunas, Merah = Belum Bayar, Biru = Menunggu Verifikasi, Abu-abu = Kosong)" },
          { name: "Drag-and-Drop Titik Rumah", desc: "Mode edit memindahkan marker kavling langsung di atas denah peta SVG dengan kalkulasi koordinat posisi X% & Y% tersimpan secara real-time" },
          { name: "Paritas 100% Data Warga & Siteplan", desc: "Formulir Tambah & Edit Warga terintegrasi penuh dengan titik peta: Nama, Blok Kavling (D-01), Cluster, WhatsApp, Email, Tipe Rumah (Ebony/Angsana), Status Hunian, Status Pembayaran & Posisi Koordinat" },
          { name: "Import & Export Massal Excel (.xlsx)", desc: "Pendaftaran massal ratusan data warga sekaligus via upload spreadsheet SheetJS serta download rekapitulasi data klaster" },
          { name: "Pencarian & Multi-Filter Cepat", desc: "Pencarian nama konsumen/pemilik, nomor blok, filter per cluster perumahan, dan klasifikasi status hunian (Terhuni, Booking, Tersedia)" },
        ],
      },
      {
        icon: "💵",
        module: "Super Admin: Keuangan, Tagihan Rutin & Denda Fleksibel",
        features: [
          { name: "Tagihan Rutin Terpadu", desc: "Pengelolaan tagihan IPL (keamanan & kebersihan taman), tagihan pemakaian air meteran m³, dan iuran sampah bulanan" },
          { name: "Tagihan Kustom & Insidental", desc: "Pembuatan tagihan khusus tambahan untuk kegiatan warga, iuran renovasi, atau donasi sarana insidental" },
          { name: "Bulk Generator Tagihan 1-Klik", desc: "Pembuatan tagihan massal untuk seluruh kavling berpenghuni dalam 1 kali klik setiap awal periode penagihan" },
          { name: "Pengaturan Denda Fleksibel (% & Rp)", desc: "Konfigurasi denda keterlambatan dalam persentase (%) atau nominal angka langsung (Rp) disertai simulasi live kalkulasi sebelum disimpan" },
          { name: "Pencatatan Meteran Air Bersih", desc: "Input dinamis angka meter awal, meter akhir, volume kubikasi pemakaian (m³), dan kalkulasi tarif otomatis" },
        ],
      },
      {
        icon: "💳",
        module: "Super Admin: Verifikasi Pembayaran & Laporan Arus Kas",
        features: [
          { name: "Notifikasi Otomatis Gateway Midtrans", desc: "Sinkronisasi pelunasan real-time via Midtrans Webhook Handler untuk transaksi QRIS (GoPay, OVO, Dana, ShopeePay) dan Virtual Account Bank" },
          { name: "Verifikasi Pembayaran Manual & Tunai", desc: "Antrean verifikasi transfer bank dengan preview screenshot bukti bayar, opsi Setujui (Approve) atau Tolak (Reject) disertai catatan verifikasi" },
          { name: "Laporan Arus Kas & Analisis Recharts", desc: "Grafik keuangan interaktif penerimaan iuran IPL, pembukuan pengeluaran operasional, laba/rugi, dan status kolektibilitas iuran warga bulanan" },
        ],
      },
      {
        icon: "📢",
        module: "Super Admin: Broadcast Selektif & Pusat Aspirasi Warga",
        features: [
          { name: "Broadcast Umum & Pesan Khusus Target", desc: "Kirim pengumuman ke seluruh klaster atau kirim pesan peringatan tertuju ke blok/warga tertentu dengan seleksi interaktif klik baris/kartu warga" },
          { name: "Integrasi WhatsApp Fonnte & Nodemailer SMTP", desc: "Pengiriman otomatis via WhatsApp Gateway tanpa footer pihak ketiga serta pengiriman kwitansi digital, notifikasi tagihan jatuh tempo, dan reset password via email" },
          { name: "Manajemen Pengaduan & Aspirasi Warga", desc: "Pelacakan tiket keluhan (kerusakan fasilitas, keamanan, sampah) dengan status bertahap (Baru ➡️ Diproses ➡️ Selesai) dan fitur tanggapan resmi pengelola" },
          { name: "Manajemen Akun & Log Aktivitas (Audit Trail)", desc: "Pembuatan akun warga baru, fitur reset password mandiri/manual ke default 'Warga123!', dan rekam jejak digital aktivitas lengkap dengan waktu dan pelakunya" },
        ],
      },
      {
        icon: "🏡",
        module: "Role Warga: Portal Mandiri Penghuni Cluster (/warga/*)",
        features: [
          { name: "Dashboard Pribadi & Status Kavling", desc: "Ringkasan kepemilikan unit kavling, notifikasi status tagihan bulan berjalan (Lunas / Belum Lunas), peringatan jatuh tempo, dan pop-up pengumuman penting terbaru" },
          { name: "Pembayaran Tagihan Multi-Metode", desc: "Pembayaran online Midtrans Snap (QRIS & VA Bank BCA/Mandiri/BNI/BRI/Permata) dan pembayaran manual transfer bank dengan fitur upload struk bukti bayar" },
          { name: "Arsip Kwitansi Digital Lunas", desc: "Riwayat kwitansi digital sah berstatus lunas yang dapat diakses dan diunduh sewaktu-waktu sebagai arsip pribadi" },
          { name: "Layanan Pengaduan & Unggah Foto Bukti", desc: "Formulir pelaporan kendala sarana/fasilitas lengkap dengan unggahan foto kerusakan serta pemantauan progres penanganan transparan" },
          { name: "Peta Siteplan Warga & Profil Mandiri", desc: "Tampilan visual denah lingkungan kavling dari sudut pandang warga serta kemudahan pembaruan profil kontak dan ubah password mandiri" },
        ],
      },
      {
        icon: "📱",
        module: "PWA (Progressive Web App) & Mobile Native Feel",
        features: [
          { name: "Web App Manifest Terstandarisasi", desc: "Konfigurasi manifest.json dengan ikon multi-resolusi (192px, 512px, Apple Touch), orientasi potret responsif, dan tema warna #2067A1" },
          { name: "Custom Service Worker (public/sw.js)", desc: "Penerapan strategi caching Network-First untuk halaman navigasi dan Network-Only untuk endpoint transaksi API agar data selalu mutakhir" },
          { name: "Auto-Update Engine Tanpa Re-download APK", desc: "Deteksi otomatis versi rilis baru dengan dialog pop-up ramah 'Perbarui Sekarang' atau 'Nanti' langsung di browser HP/desktop" },
          { name: "Fitur 'Tekan 2x Tombol Back untuk Keluar'", desc: "Meniru perilaku alami aplikasi Android native: 1x tekan memunculkan toast '👋 Tekan sekali lagi untuk keluar', 2x tekan dalam 2 detik langsung menutup/minimize aplikasi" },
        ],
      },
      {
        icon: "🛡️",
        module: "Keamanan Enterprise, Isolasi Sesi & Aksesibilitas Modern",
        features: [
          { name: "Isolasi Dual-Session (Anti-Bentrok Multi-Tab)", desc: "Sesi Admin (gt_admin_session) dan Warga (gt_warga_session) dipisah independen di tingkat cookie dan middleware sehingga admin & warga dapat dibuka di browser yang sama tanpa saling logout" },
          { name: "Auto-Logout 5 Menit Inactivity Timeout", desc: "Otomatis mengunci sesi jika tidak aktif selama 5 menit, dilengkapi dialog santun di menit ke-4 (sisa 60 detik) dengan tombol 'Tetap Masuk', sinkronisasi multi-tab localStorage, dan proteksi sleep mode" },
          { name: "Antarmuka Ramah Orang Tua (Elderly-Friendly UI)", desc: "Tombol 'Keluar Aplikasi' berada tepat di bawah 'Masuk ke Akun' di halaman login, input teks lega (py-3) berdaya kontras tinggi, dan modal konfirmasi keluar 1 baris tombol besar" },
          { name: "Dukungan Tema Gelap & Terang (Dark & Light Mode)", desc: "Toggle tema instan di semua halaman dengan rasio kontras visual terkalibrasi demi kenyamanan mata di segala kondisi cahaya" },
        ],
      },
      {
        icon: "⚡",
        module: "Arsitektur Backend, Dual-Database & Cloud Infra",
        features: [
          { name: "Dual-Database Real-Time Engine", desc: "Kolaborasi Firebase Cloud Firestore (v12.19.0 NoSQL document store) untuk operasional real-time dan Supabase SSR/Client untuk PostgreSQL & storage berkas bukti bayar" },
          { name: "Next.js 15.5 Route Handlers & REST API", desc: "Arsitektur endpoint API modular internal (/api/admin/*, /api/warga/*, /api/auth/*, /api/cron/*) dengan TypeScript 5 Strict Type-Safety" },
          { name: "Cloud Edge Deployment di Vercel", desc: "Hosting Vercel Serverless Edge dengan auto-build branch main GitHub, pemantauan Vercel Analytics real-time, dan 100% kredensial sensitif diamankan di Environment Variables" },
        ],
      },
    ],
  },
  {
    slug: "bylumenia-booking",
    title: "Bylumenia — Cinematic Wedding & Prewedding Booking System",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Sistem reservasi sinematik Dark Luxury untuk butik fotografi pernikahan (Semarang, Solo, Yogyakarta): Anti double-booking hold slot 30 menit, kalkulasi DP 30% + kode unik, QRIS, otomasi WhatsApp Fonnte, Google Calendar/iCal, dan Post-Production Tracker.",
    longDesc:
      "Bylumenia Booking System mentransformasi formulir reservasi konvensional menjadi ruang temu sinematik bernuansa Obsidian Black & Champagne Gold dengan storytelling video autoplay dan galeri lightbox 'Kisah Kamu'. Dibangun menggunakan Next.js 14 App Router, TypeScript, Prisma ORM, dan Neon Serverless PostgreSQL. Mencakup alur reservasi 3 sesi interaktif dengan mesin anti double-booking (hold slot 30 menit + countdown), kalkulasi DP 30% otomatis + 3 digit unik, integrasi QRIS & rekening bank, unggah bukti transfer, notifikasi WhatsApp otomatis (Fonnte API), ekspor jadwal ke Google Calendar & Apple/Outlook (.ics), serta dasbor kurator PIN-protected lengkap dengan pelacak pasca-produksi foto/video, simulator margin add-on, grafik SVG, dan ekspor Excel/PDF.",
    stack: [
      "Next.js 14 (App Router)",
      "TypeScript",
      "Prisma ORM & Neon PostgreSQL",
      "Tailwind CSS & Glassmorphism",
      "Framer Motion & Confetti",
      "WhatsApp Automation (Fonnte)",
      "Google Calendar & iCal (.ics)",
      "QRIS & Audit Logs",
      "Vercel Analytics & Speed Insights",
    ],
    demoUrl: "https://bylumenia-booking.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/bylumenia-booking",
    statusBadge: "Live Production",
    screenshot: "/projects/screenshots/bylumenia-2.webp",
    screenshots: [
      "/projects/screenshots/bylumenia-2.webp",
      "/projects/screenshots/bylumenia-1.webp",
      "/projects/screenshots/bylumenia-3.webp",
      "/projects/screenshots/bylumenia-4.webp",
    ],
    visuals: [
      { icon: "💍", gradient: "linear-gradient(135deg, #0a0a0a 0%, #422006 50%, #a16207 100%)" },
      { icon: "🎬", gradient: "linear-gradient(135deg, #422006 0%, #a16207 50%, #0a0a0a 100%)" },
      { icon: "✨", gradient: "linear-gradient(135deg, #a16207 0%, #0a0a0a 50%, #422006 100%)" },
    ],
    featureModules: [
      {
        icon: "🎬",
        module: "Pengalaman Sinematik & Alur Booking 3 Sesi",
        features: [
          { name: "Dark Luxury Glassmorphism & Video Hero", desc: "Latar Obsidian Black (#0A0A0A), aksen Warm Champagne Gold (#D4AF37), video teaser autoplay, dan galeri lightbox terkurasi" },
          { name: "Mesin Anti Double-Booking (Hold 30 Menit)", desc: "Kalender ketersediaan real-time yang menahan jadwal selama 30 menit + kalkulasi DP 30% dan 3 digit unik otomatis" },
          { name: "Pembayaran QRIS, Bank & Sinkronisasi Kalender", desc: "Integrasi QRIS, salin rekening 1-klik, unggah bukti DP, konfeti perayaan, serta tombol 1-klik Google Calendar & file .ics" },
        ],
      },
      {
        icon: "📊",
        module: "Dasbor Kurator PIN-Protected & Otomasi",
        features: [
          { name: "Verifikasi Jadwal & Post-Production Tracker", desc: "Pratinjau bukti transfer zoomable, pelacakan progres editing foto/video, simulator margin add-on, dan grafik donat/batang SVG" },
          { name: "WhatsApp Fonnte & Audit Trail", desc: "Notifikasi WA otomatis saat hold slot, verifikasi DP, dan dispatch rundown, lengkap dengan ekspor Excel/PDF serta log audit" },
        ],
      },
    ],
  },
  {
    slug: "rekap-meteran-air-pdam-wimala-land",
    title: "Rekap Meteran Air PDAM • Wimala Land",
    type: "AI & Vision",
    category: "AI & Data",
    desc: "Aplikasi cerdas pencatatan meteran air PDAM: Deteksi ganda Google Gemini AI Vision (angka hitam m³ & stiker kavling), sinkronisasi real-time Cloud Firestore, skema tarif bertingkat 4-tier & live simulator, cetak stiker A4, dan export Excel.",
    longDesc:
      "Aplikasi web modern pencatatan dan tata kelola konsumsi air PDAM kawasan perumahan Wimala Land berbasis mobile-first PWA dan Web Dashboard Admin yang dibangun dengan React 18, TypeScript, Vite 6, dan Tailwind CSS 3. Menghadirkan teknologi Photo-First Dual Detection berbasis Google Gemini Multimodal Vision API (gemini-3.5-flash-lite, gemini-flash-lite-latest, dan fallback gemini-3.8-flash) yang mampu mendeteksi digit angka hitam meteran kubikasi (m³) sekaligus membaca teks stiker fisik boks meteran (Cluster, Blok, dan Pengguna) hanya dalam 1 jepretan foto. Dilengkapi sinkronisasi data real-time Google Cloud Firestore via event stream WebSocket (onSnapshot) tanpa reload browser, penanganan unit baru otomatis di lapangan, normalisasi pencarian blok pintar, deteksi anomali cerdas (angka mundur & lonjakan pemakaian ekstrem), sistem penyimpanan failover Base64 anti-gagal, panel Super Admin untuk monitoring dan koreksi angka, skema tarif air bertingkat 4-tier dengan simulator kalkulasi interaktif, cetak lembar stiker teks siap print A4 (grid 3 kolom), manajemen akun petugas lapangan (kuota terkontrol 2 worker), import-export spreadsheet Excel (SheetJS), serta proteksi serverless endpoint Vercel dan Firestore Security Rules.",
    stack: [
      "React 18 & TypeScript",
      "Vite 6",
      "Google Gemini Vision API",
      "Firebase Cloud Firestore",
      "Firebase Authentication",
      "Firebase Storage & Base64 Failover",
      "Vercel Serverless Functions",
      "Tailwind CSS 3",
      "SheetJS (Excel .xlsx)",
      "Lucide React",
      "Canvas Confetti",
    ],
    demoUrl: "https://scan-meteran-wimala.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/scan-meteran-wimala",
    statusBadge: "Live AI Production",
    screenshot: "/projects/screenshots/scan-meteran-1.webp",
    screenshots: [
      "/projects/screenshots/scan-meteran-1.webp",
      "/projects/screenshots/scan-meteran-2.webp",
      "/projects/screenshots/scan-meteran-3.webp",
      "/projects/screenshots/scan-meteran-4.webp",
    ],
    visuals: [
      { icon: "💧", gradient: "linear-gradient(135deg, #042f2e 0%, #0d9488 50%, #14b8a6 100%)" },
      { icon: "📷", gradient: "linear-gradient(135deg, #064e3b 0%, #059669 50%, #10b981 100%)" },
      { icon: "📊", gradient: "linear-gradient(135deg, #0f172a 0%, #334155 50%, #0d9488 100%)" },
    ],
    featureModules: [
      {
        icon: "📷",
        module: "Petugas Lapangan: Photo-First AI Vision & Deteksi Ganda",
        features: [
          { name: "Photo-First Dual Detection (1 Foto untuk Semua)", desc: "Petugas cukup mengambil 1 foto yang memuat dial meteran air sekaligus stiker boks, AI mengekstrak nomor unit rumah dan angka meteran secara bersamaan" },
          { name: "Standar Meteran PDAM Otomatis", desc: "Model AI dilatih khusus hanya membaca digit angka hitam (m³) dan secara akurat mengabaikan angka merah serta jarum putar merah (liter)" },
          { name: "Auto-Tambah Unit Baru di Lapangan", desc: "Jika stiker terbaca namun unit kavling belum ada di database, sistem langsung memunculkan formulir pra-terisi agar petugas bisa langsung menambahkan dan lanjut mencatat" },
          { name: "Pencarian & Normalisasi Blok Pintar", desc: "Mendukung pencarian manual toleran variasi (misal D-15, D15, Unit D-15, atau 15) dengan normalisasi string otomatis dan aksi Enter dari keyboard ponsel" },
          { name: "Tombol Konfirmasi Cepat ('Sesuai')", desc: "Aksi satu-klik untuk memverifikasi kebenaran angka jika foto buram, seketika membersihkan label anomali 'OCR rendah'" },
        ],
      },
      {
        icon: "🚨",
        module: "Petugas Lapangan: Deteksi Anomali Cerdas & Failover Penyimpanan",
        features: [
          { name: "Peringatan Dini Angka Mundur", desc: "Pencegahan kesalahan catat otomatis jika angka meter saat ini terdeteksi lebih kecil dari stand pemakaian bulan sebelumnya" },
          { name: "Deteksi Lonjakan Konsumsi Ekstrem", desc: "Peringatan dini otomatis jika pemakaian air melonjak drastis di luar batas toleransi rata-rata historis unit rumah" },
          { name: "Dual Storage Failover (Anti-Gagal Simpan)", desc: "Jika koneksi internet lambat atau storage cloud terkendala, foto otomatis disimpan dalam format Base64 sehingga data pencatatan tidak pernah macet atau hilang" },
          { name: "Riwayat Pencatatan Harian Worker", desc: "Tab riwayat khusus petugas untuk meninjau kavling mana saja yang sudah dicatat hari ini beserta timestamp jam pencatatan dan status validasinya" },
        ],
      },
      {
        icon: "💻",
        module: "Super Admin: Monitoring Real-Time & Koreksi Tagihan",
        features: [
          { name: "Sinkronisasi Real-Time Tanpa Refresh (onSnapshot)", desc: "Stream data Firestore WebSocket menampilkan catatan petugas secara instan di layar Admin tanpa reload browser F5, zero-polling, hemat memori & kuota, disertai indikator visual 'Real-time Aktif'" },
          { name: "Tabel Rekapitulasi Pemakaian Komprehensif", desc: "Menampilkan Blok, Nama Pemilik, Stand Bulan Lalu, Stand Bulan Ini, Selisih Pemakaian (m³), dan Total Tagihan (Rp) terhitung otomatis" },
          { name: "Modal Preview Foto Fisik & Koreksi Angka", desc: "Admin dapat melihat foto bukti fisik meteran di tempat dan mengoreksi angka kubikasi dengan kalkulasi ulang tagihan secara otomatis" },
          { name: "Penyaringan & Pencarian Multi-Kriteria", desc: "Filter pencatatan berdasarkan nomor blok, nama petugas pencatat, dan status validasi (Normal, Perlu Cek, Valid)" },
        ],
      },
      {
        icon: "🏘️",
        module: "Super Admin: Manajemen Pelanggan & Cetak Stiker A4",
        features: [
          { name: "CRUD Master Data Pelanggan Lengkap", desc: "Tambah, ubah, dan hapus data kavling pelanggan lengkap dengan Cluster, Blok, Nama Pemilik, No. Meteran, Stand Awal, dan Status Rumah (Terhuni, Renovasi, Dibangun, Booking, Kosong)" },
          { name: "Verifikasi Cepat Unit Baru dari Petugas", desc: "Filter khusus 'Perlu Disesuaikan (N)' untuk menyaring rumah yang dibuat oleh worker di lapangan dengan badge status dan tombol centang 'Tandai Sesuai'" },
          { name: "Cetak Lembar Stiker Teks Siap Print A4", desc: "Desain stiker teks bersih (Cluster, Blok tebal, Nama Pengguna) berformat grid 3 kolom yang teroptimasi presisi untuk cetak stiker/kertas A4 via dialog Ctrl+P" },
        ],
      },
      {
        icon: "💵",
        module: "Super Admin: Tarif Air Bertingkat (4 Tier) & Excel Engine",
        features: [
          { name: "Pengaturan Skema Tarif Progresif 4 Tier", desc: "Nilai tarif bertingkat dapat diubah dan disimpan langsung dari antarmuka Admin (Tier 1: 0-10 m³, Tier 2: 10-20 m³, Tier 3: 20-30 m³, Tier 4: >30 m³)" },
          { name: "Simulator Kalkulasi Pemakaian Interaktif", desc: "Kalkulator interaktif simulasi input volume kubikasi air untuk memverifikasi kalkulasi rincian biaya per tier dan total tagihan sebelum disimpan" },
          { name: "Import & Export Massal Spreadsheet (SheetJS)", desc: "Unduh template resmi pelanggan, impor massal database kavling via file Excel (.xlsx/.xls/.csv), serta ekspor laporan rekapitulasi bulanan ke Excel dan CSV" },
        ],
      },
      {
        icon: "🛡️",
        module: "Super Admin: Manajemen Petugas & Keamanan Enterprise",
        features: [
          { name: "Kelola Akun Worker (Kuota Terkontrol 2 Petugas)", desc: "Edit nama tampilan worker, aktifkan/nonaktifkan hak akses login seketika, hapus akun, buat akun baru, dan kirim tautan reset kata sandi ke email" },
          { name: "Perlindungan Kredensial AI Serverless", desc: "Endpoint Vercel Serverless Function (/api/baca-meteran.ts) memproses AI Vision Gemini di sisi server sehingga Google API Key tidak pernah bocor ke browser client" },
          { name: "Multi-Role Route Guard & Firestore Security Rules", desc: "Pembatasan navigasi ProtectedRoute (Admin langsung ke dashboard pengelola, Worker langsung ke kamera scanner) dan aturan Firestore berbasis UID" },
        ],
      },
    ],
  },
  {
    slug: "semarang-survival-guide",
    title: "Semarang Survival Guide — Language & Culture MALL PWA",
    type: "PWA & EdTech",
    category: "Education",
    desc: "Aplikasi buku saku digital PWA 100% Offline-First untuk riset S3 UNNES: Bilingual ID/EN, 5 modul budaya Semarang, Local Emotional Prosody Speech Engine (6 profil intonasi lokal + dual speed), kuis skenario, Mode Evaluator Pakar (PIN), dan Admin CMS.",
    longDesc:
      "Aplikasi buku saku digital berbasis Mobile-Assisted Language Learning (MALL) & Progressive Web App (PWA) 100% Offline-First (Workbox) yang dikembangkan bersama tim riset program Doktoral (S3) Ilmu Pendidikan Bahasa Universitas Negeri Semarang (UNNES) untuk membantu adaptasi sosial-linguistik mahasiswa internasional di Kota Semarang. Dilengkapi Local Emotional Prosody Speech Engine dengan 6 profil intonasi pragmatis lokal (Seruan Angkot, Santun Jawa, Darurat Medis, Pesan Warung, Bertanya Sopan, Santai), pembersihan artefak TTS, kecepatan ganda 1.0x/0.8x, pencarian pintar & bookmark, kuis skenario budaya, Mode Evaluator Dosen/Pakar terproteksi PIN, serta Web Admin CMS interaktif untuk manajemen responden, validator, dan frasa.",
    stack: [
      "React & TypeScript",
      "Vite & Tailwind CSS",
      "PWA Offline-First (Workbox)",
      "Local Emotional Prosody Speech Engine",
      "Bilingual System (ID / EN)",
      "Admin CMS & Validator Mode",
      "Vercel",
    ],
    demoUrl: "https://language-survival-semarang.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/language-survival-semarang",
    statusBadge: "Live Research PWA",
    screenshot: "/projects/screenshots/semarang-survival-1.webp",
    screenshots: [
      "/projects/screenshots/semarang-survival-1.webp",
    ],
    visuals: [
      { icon: "🌏", gradient: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #0284c7 100%)" },
      { icon: "🔊", gradient: "linear-gradient(135deg, #2563eb 0%, #0284c7 50%, #0d9488 100%)" },
      { icon: "📱", gradient: "linear-gradient(135deg, #0284c7 0%, #1d4ed8 50%, #1e3a8a 100%)" },
    ],
    featureModules: [
      {
        icon: "🔊",
        module: "Local Emotional Prosody Speech Engine & 5 Modul Budaya",
        features: [
          { name: "6 Profil Intonasi Pragmatis Lokal", desc: "Sintesis suara emosi lokal (Seruan Angkot, Santun Jawa, Darurat Medis, Pesan Warung, Bertanya Sopan, Santai) + mode kecepatan 1.0x & 0.8x" },
          { name: "5 Modul Tematik Semarang & Bilingual ID/EN", desc: "Transportasi Trans Semarang, Kuliner & Info Halal, Etiket Jawa, Darurat 112/RSUP Kariadi, dan Culture Shock dengan panduan fonetik" },
        ],
      },
      {
        icon: "🎓",
        module: "PWA Offline-First, Kuis Riset & Evaluator CMS",
        features: [
          { name: "100% Offline-First PWA", desc: "Pemasangan instan ke homescreen Android/iPhone dengan Workbox cache sehingga tetap berfungsi tanpa kuota internet" },
          { name: "Mode Pakar PIN & Admin CMS", desc: "Lembar validasi ahli skala 1–5 bintang terproteksi PIN, kuis skenario budaya, dan CMS responden/validator/frasa" },
        ],
      },
    ],
  },
  {
    slug: "ouners-v2-enterprise",
    title: "OUNERS v2 Enterprise — 3D Interactive Agency & AI Suite",
    type: "AI & 3D Web",
    category: "AI & Data",
    desc: "Platform web interaktif generasi ke-2 OUNERS dengan 3D GLB Sculpture Viewer (Three.js), simulator live AI Trainer & OUNERS Pulse Inbox, kalkulator ROI/P&L, dan asisten chatbot Google Gemini 3.8 Flash.",
    longDesc:
      "Multi-Page SPA kelas enterprise untuk OUNERS System Development and Digital Solution yang menggabungkan visualisasi objek 3D GLB interaktif (Crescent, Star, Realistic Hourglass, Precision Clock Dial berbasis Three.js), Live Workspace Mockup (OUNERS Pulse Inbox & Customer Revenue Dashboard), Interactive Custom AI Trainer Simulator (konfigurasi persona agen, gaya bahasa, dan SOP Knowledge Base), 8 modul CRM/ERP interaktif, configurator paket harga (Core hingga Enterprise), serta Floating OUNERS Digital Assistant bertenaga Google Gemini 3.8 Flash di endpoint Vercel Serverless Function.",
    stack: [
      "React & TypeScript",
      "Vite & Tailwind CSS",
      "Three.js (3D GLB Viewers)",
      "Framer Motion",
      "Google Gemini 3.8 Flash API",
      "Vercel Serverless Functions",
    ],
    demoUrl: "https://ouners-v2.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/ouners-v2",
    statusBadge: "Live 3D + AI",
    screenshot: "/projects/screenshots/ouners-v2-1.webp",
    screenshots: [
      "/projects/screenshots/ouners-v2-1.webp",
      "/projects/screenshots/ouners-v2-2.webp",
    ],
    visuals: [
      { icon: "🧊", gradient: "linear-gradient(135deg, #312e81 0%, #4f46e5 50%, #7c3aed 100%)" },
      { icon: "🤖", gradient: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #0ea5e9 100%)" },
      { icon: "📈", gradient: "linear-gradient(135deg, #0f172a 0%, #312e81 50%, #4f46e5 100%)" },
    ],
    featureModules: [
      {
        icon: "🧊",
        module: "Spatial 3D GLB Viewers & Live AI Simulators",
        features: [
          { name: "Interactive 3D GLB Models (Three.js)", desc: "Empat model 3D interaktif drag-to-rotate (Crescent, Star, Hourglass, Clock Dial) terintegrasi mulus pada tiap halaman solusi" },
          { name: "Custom AI Trainer & Pulse Inbox Simulator", desc: "Pengunjung dapat mencoba merancang persona AI Agent, SOP Knowledge Base, dan fitur Take Over percakapan secara langsung" },
          { name: "Gemini 3.8 Flash Assistant & WA Summary", desc: "Chatbot serverless dengan kalkulator estimasi paket otomatis yang merangkum kebutuhan klien langsung ke WhatsApp" },
        ],
      },
    ],
  },
  {
    slug: "simpul-academy",
    title: "Simpul Academy — Academic Publication & AI Title Generator",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Platform produksi resmi CV Simpul Project Academy (domain .pro): Layanan konversi skripsi ke jurnal SINTA/Scopus, Generator Ide Judul Jurnal berbasis Google Genkit & Gemini AI, order terintegrasi WhatsApp, dan SEO JSON-LD lengkap.",
    longDesc:
      "Platform web resmi CV Simpul Project Academy (NIB terdaftar, Banda Aceh) yang dibangun dengan Next.js 15 App Router, TypeScript, Tailwind CSS, Shadcn/Radix UI, Framer Motion, dan Google Genkit AI (`@genkit-ai/googleai`). Menyediakan katalog layanan akademik lengkap (konversi skripsi/tesis ke jurnal, academic proofreading ID/EN, pendampingan publikasi SINTA 1–6 & Scopus Q1–Q4), alat bantu AI Generator Ide Judul Jurnal otomatis, bar jaringan mitra strategis, portal artikel ilmiah, formulir order terintegrasi WhatsApp, serta optimasi SEO tingkat produksi (Google Search Console verification, JSON-LD, dynamic sitemap & robots.txt).",
    stack: [
      "Next.js 15 (App Router)",
      "TypeScript & Tailwind CSS",
      "Google Genkit & Gemini AI",
      "Radix UI & Shadcn UI",
      "Framer Motion & Embla Carousel",
      "SEO JSON-LD & Dynamic Sitemap",
      "Vercel",
    ],
    demoUrl: "https://www.simpulacademy.pro/",
    repoUrl: "https://github.com/naufal-angkasah/tes-studio",
    statusBadge: "Live Production (.pro)",
    screenshot: "/projects/screenshots/simpul-academy-2.webp",
    screenshots: [
      "/projects/screenshots/simpul-academy-2.webp",
      "/projects/screenshots/simpul-academy-1.webp",
    ],
    visuals: [
      { icon: "🎓", gradient: "linear-gradient(135deg, #0f172a 0%, #1e40af 50%, #0284c7 100%)" },
      { icon: "📝", gradient: "linear-gradient(135deg, #1e40af 0%, #0284c7 50%, #0ea5e9 100%)" },
      { icon: "✨", gradient: "linear-gradient(135deg, #0284c7 0%, #0f172a 50%, #1e40af 100%)" },
    ],
    featureModules: [
      {
        icon: "✨",
        module: "Google Genkit AI Tools & Layanan Publikasi Ilmiah",
        features: [
          { name: "AI Generator Ide Judul Jurnal", desc: "Didukung Google Genkit & Gemini API untuk membantu peneliti merumuskan judul artikel ilmiah terpublikasi" },
          { name: "Layanan Akademik & Direct Order WA", desc: "Katalog layanan konversi skripsi, proofreading, pendampingan SINTA/Scopus, dan pengiriman draf langsung via WhatsApp" },
          { name: "Technical SEO & Partner Ecosystem", desc: "Verifikasi Google Search Console, JSON-LD terstruktur, sitemap dinamis, serta integrasi 5 mitra akademik strategis" },
        ],
      },
    ],
  },
  {
    slug: "roti-manis-bahagia",
    title: "Roti Manis Bahagia",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Website toko roti artisan modern dengan pemesanan instan WhatsApp & Custom Cake Builder.",
    longDesc:
      "Website e-commerce & katalog toko roti modern 'Roti Manis Bahagia' (Artisan Bakery & Pastry) yang dibangun dengan Svelte 5 (Runes) dan SvelteKit 2. Dilengkapi sistem pemesanan otomatis via WhatsApp (One-Click Order), formulir kustom kue (Custom Cake Builder) dengan live order preview, pencarian & filter reaktif, integrasi Google Maps, jam buka toko real-time, serta antarmuka elegan berkinerja tinggi (0 error, 0 warning).",
    stack: ["Svelte 5 (Runes)", "SvelteKit 2", "TypeScript", "Tailwind CSS v4", "Vite 8", "WhatsApp API", "Vercel"],
    demoUrl: "https://tokoroti-rho.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/nama1",
    statusBadge: "Live Production",
    screenshot: "/projects/screenshots/roti-manis-1.webp",
    screenshots: [
      "/projects/screenshots/roti-manis-1.webp",
      "/projects/screenshots/roti-manis-2.webp",
      "/projects/screenshots/roti-manis-3.webp",
      "/projects/screenshots/roti-manis-4.webp",
      "/projects/screenshots/roti-manis-5.webp",
    ],
    visuals: [
      { icon: "🍞", gradient: "linear-gradient(135deg, #451a03 0%, #78350f 50%, #b45309 100%)" },
      { icon: "🎂", gradient: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #f59e0b 100%)" },
      { icon: "🥐", gradient: "linear-gradient(135deg, #b45309 0%, #f59e0b 50%, #451a03 100%)" },
    ],
    featureModules: [
      {
        icon: "🍞",
        module: "Pemesanan Otomatis WhatsApp (One-Click Order)",
        features: [
          { name: "Pesan Produk Sekali Klik", desc: "Setiap produk memiliki tombol direct-order WhatsApp dengan pesan terformat otomatis (Nama Produk, Kategori, Harga, Jumlah)" },
          { name: "Format Rupiah Otomatis", desc: "Format mata uang Rupiah standar perbankan Indonesia menggunakan JavaScript Intl.NumberFormat" },
        ],
      },
      {
        icon: "🎂",
        module: "Formulir Pemesanan Kue Custom (Custom Cake Builder)",
        features: [
          { name: "Input Pesanan & Validasi Lengkap", desc: "Input nama, WhatsApp, date picker validasi min H+1, pilihan rasa (6 varian), dan ukuran (16cm-2 tingkat)" },
          { name: "Live Order Preview Panel", desc: "Panel interaktif samping form yang menampilkan preview teks ringkasan pesanan WA secara real-time" },
          { name: "Catatan Khusus & Reset Form", desc: "Kolom instruksi tulisan kue/dekorasi lilin serta tombol reset form instan" },
        ],
      },
      {
        icon: "🔍",
        module: "Katalog Reaktif, Filter & Modal Quick-View",
        features: [
          { name: "Filter Kategori Dinamis", desc: "Pill filter kategori (Semua, Roti Manis, Roti Tawar, Pastry, Kue Ulang Tahun, Snack Box) dengan badge counter" },
          { name: "Pencarian Real-Time & Quick View", desc: "Pencarian instan tanpa reload + modal detail pop-up foto besar, masa simpan & info kehalalan 100%" },
        ],
      },
      {
        icon: "🧭",
        module: "Navbar Modern, Status Toko & Hero Banner",
        features: [
          { name: "Sticky Glassmorphic Header", desc: "Header dengan backdrop-blur, smooth scrolling, status aktif 'Buka: 07.00 - 21.00 WIB', & mobile drawer" },
          { name: "Hero Banner & Review Badge", desc: "Tagline 'Roti Segar Setiap Hari, Dibuat dengan Cinta', floating review badge 4.9/5.0, & tombol CTA cepat" },
        ],
      },
      {
        icon: "📖",
        module: "Story Toko, Galeri Lightbox & Testimoni Carousel",
        features: [
          { name: "Cerita Toko & 4 Pilar Kualitas", desc: "Sejarah berdiri sejak 2015 di Banda Aceh, bahan alami tanpa pengawet buatan, & dipanggang jam 05.00 WIB" },
          { name: "Galeri Interaktif & Carousel Ulasan", desc: "Grid foto dapur & produk dengan modal lightbox zoom, plus slider ulasan pelanggan dengan navigasi Prev/Next" },
        ],
      },
      {
        icon: "📍",
        module: "Lokasi Google Maps, Floating WA & Tech Excellence",
        features: [
          { name: "Google Maps Embed & Kontak CS", desc: "Embed peta interaktif Jl. Melati No. 12 Banda Aceh + tombol chat customer service" },
          { name: "Floating WhatsApp Button", desc: "Tombol melayang tetap di sudut kanan bawah dengan efek radar pulse dan tooltip interaktif" },
          { name: "Arsitektur Svelte 5 Runes & Vite 8", desc: "Performa ultra cepat, ukuran bundle sangat ringan, 100% strict TypeScript (0 error, 0 warning)" },
        ],
      },
    ],
  },
  {
    slug: "ouners-brand-web",
    title: "OUNERS Brand Web (v1) — Digital Partner Showcase",
    type: "Web Dev",
    category: "Web Dev",
    desc: "Website korporat & katalog layanan software house OUNERS (Deep Nebula Dark/Light Mode, Three.js, Bento UI, perbandingan fitur AI, dan katalog paket 2026).",
    longDesc:
      "Website profil dan etalase produk resmi generasi pertama OUNERS — Your Integrated Digital Partner (System Development and Digital Solution). Dibangun menggunakan React, TypeScript, Vite, Three.js, Framer Motion, dan Tailwind CSS dengan desain SoftSync/Nova Glass/Bento UI berfitur Dark & Light mode, matriks perbandingan AI Sales CRM, toggle harga bulanan/tahunan, mockup WhatsApp & ERP 6 tahap, serta integrasi 8 live deployed portfolio showcase.",
    stack: ["React & TypeScript", "Vite", "Three.js", "Framer Motion", "Tailwind CSS", "Vercel"],
    demoUrl: "https://ouners-brand.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/Ouners-brand",
    statusBadge: "Live Production",
    screenshot: "/projects/screenshots/ouners-brand-1.webp",
    screenshots: [
      "/projects/screenshots/ouners-brand-1.webp",
      "/projects/screenshots/ouners-brand-2.webp",
    ],
    visuals: [
      { icon: "🌌", gradient: "linear-gradient(135deg, #020617 0%, #1e1b4b 50%, #312e81 100%)" },
      { icon: "⚡", gradient: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #0284c7 100%)" },
      { icon: "💎", gradient: "linear-gradient(135deg, #0f172a 0%, #0284c7 50%, #1e1b4b 100%)" },
    ],
  },
  {
    slug: "playcourt-telkom",
    title: "PlayCourt — Telkom Indonesia PaaS Landing Page",
    type: "Web Dev",
    category: "Web Dev",
    desc: "Landing page resmi platform PaaS PlayCourt (Divisi Digital Infrastructure & Security PT Telkom Indonesia) yang dibangun saat magang Kampus Merdeka menggunakan Vue.js 3, Docker & Kubernetes.",
    longDesc:
      "Proyek pengembangan antarmuka dan landing page platform Platform-as-a-Service (PaaS) PlayCourt milik Divisi Digital Service PT Telekomunikasi Indonesia (Telkom Indonesia) selama program magang Full Stack Engineer Intern (Kampus Merdeka Batch 5). Dibangun dengan Vue.js 3, BootstrapVue 3, Vue Router, konfigurasi container Docker & Kubernetes (`k8s`), serta unit testing Jest.",
    stack: ["Vue.js 3", "BootstrapVue 3", "Vue Router", "Docker & Kubernetes", "Jest", "Netlify"],
    demoUrl: "https://playcourt.netlify.app/",
    repoUrl: "https://github.com/naufal-angkasah/cv-simpul-project-academy",
    statusBadge: "Telkom Intern Project",
    screenshot: "/projects/screenshots/playcourt-live-1.webp",
    screenshots: [
      "/projects/screenshots/playcourt-live-1.webp",
      "/projects/screenshots/playcourt.jpg",
      "/projects/screenshots/playcourt-2.webp",
      "/projects/screenshots/playcourt-3.webp",
    ],
    visuals: [
      { icon: "☁️", gradient: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #ef4444 100%)" },
      { icon: "🐳", gradient: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 50%, #38bdf8 100%)" },
      { icon: "🚀", gradient: "linear-gradient(135deg, #1e293b 0%, #dc2626 50%, #0284c7 100%)" },
    ],
  },
  {
    slug: "kawaii-animal-sticker-studio",
    title: "Kawaii Animal Sticker Studio",
    type: "AI & Generative",
    category: "AI & Data",
    desc: "Studio pembuat stiker hewan kawaii otomatis bertenaga AI Gemini.",
    longDesc:
      "Aplikasi web full-stack pembuat stiker hewan lucu (Kawaii Animal Sticker Studio) bertenaga AI Google Gemini. Dilengkapi generator multi-model, fallback vektor SVG otomatis, pilihan palet warna estetis, tema kustom, manajemen riwayat lokal, serta ekspor tunggal & paket ZIP.",
    stack: ["Next.js", "TypeScript", "Gemini AI Engine", "Node.js Proxy", "Tailwind CSS", "Vercel"],
    demoUrl: "https://kawaii-animal-sticker-studio.ai.studio",
    screenshot: "/projects/screenshots/kawaii-sticker-1.jpg",
    screenshots: [
      "/projects/screenshots/kawaii-sticker-1.jpg",
      "/projects/screenshots/kawaii-sticker-2.jpg",
      "/projects/screenshots/kawaii-sticker-3.jpg",
      "/projects/screenshots/kawaii-sticker-4.jpg",
      "/projects/screenshots/kawaii-sticker-5.jpg",
    ],
    visuals: [
      { icon: "🎨", gradient: "linear-gradient(135deg, #831843 0%, #be185d 50%, #db2777 100%)" },
      { icon: "🐾", gradient: "linear-gradient(135deg, #be185d 0%, #db2777 50%, #831843 100%)" },
      { icon: "✨", gradient: "linear-gradient(135deg, #db2777 0%, #831843 50%, #be185d 100%)" },
    ],
    featureModules: [
      {
        icon: "🎨",
        module: "AI Generator & Vector Fallback",
        features: [
          { name: "Multi-Model Gemini AI", desc: "Menggunakan AI Gemini (gemini-2.5-flash-image & 3.1-flash-image) untuk pemrosesan instruksi visual rasio 1:1" },
          { name: "Automatic Vector Fallback", desc: "Sistem pencadangan cerdas yang menggambar stiker Kawaii SVG jika API AI mencapai batas kuota" },
        ],
      },
      {
        icon: "🐾",
        module: "Pilihan Hewan & Gaya Visual",
        features: [
          { name: "Koleksi Hewan Lengkap", desc: "Mendukung Panda, Kucing, Kelinci, Rubah, Katak, Axolotl, Burung Hantu, Hamster, Meerkat (batch 3 hewan)" },
          { name: "Preset Tema & Custom Prompt", desc: "Pilihan tema siap pakai (Tea Party, French Patisserie, Cosmic Wizard) & input tema kustom bebas" },
          { name: "Aesthetic Color Palette", desc: "Pilihan 5 palet warna estetis (Sakura Pink, Ocean Breeze, Matcha Mint, Lavender Dream, Sunset Peach)" },
        ],
      },
      {
        icon: "📂",
        module: "Manajemen Koleksi & Riwayat",
        features: [
          { name: "Sesi & Riwayat Penyimpanan", desc: "Setiap set stiker tersimpan otomatis di Local Storage browser untuk diakses kembali kapan saja" },
          { name: "Katalog Stiker Interaktif", desc: "Tampilan antarmuka katalog kartu dengan efek bayangan dan border die-cut putih khas stiker fisik" },
        ],
      },
      {
        icon: "💾",
        module: "Ekspor & Keamanan API Proxy",
        features: [
          { name: "Ekspor PNG, ZIP & Clipboard", desc: "Unduh stiker individu PNG transparan, batch download paket .ZIP, dan copy langsung ke clipboard" },
          { name: "Server-Side API Proxy & Anti-Limit", desc: "API key Gemini tersimpan aman di server backend Node.js/Express + retry delay otomatis" },
        ],
      },
    ],
  },
  {
    slug: "kokorof-reviewer-cv-v2",
    title: "Kokorof Reviewer CV v2",
    type: "AI & Career",
    category: "AI & Data",
    desc: "ATS Resume Scanner & AI Career Co-Pilot bertenaga AI untuk analisis CV kandidat.",
    longDesc:
      "Aplikasi web full-stack ATS Resume Scanner & AI Career Co-Pilot. Mampu menganalisis kesesuaian CV dengan kualifikasi pekerjaan, mendeteksi kata kunci ATS, memberikan saran perbaikan format, serta rekomendasi jalur belajar interaktif. (Link Utama: AI Studio, Link Alternatif: Vercel).",
    stack: ["Next.js", "TypeScript", "Gemini 2.5 Flash AI", "Tailwind CSS", "Vercel"],
    demoUrl: "https://kokorof-reviewer-cv.ai.studio",
    repoUrl: "https://github.com/naufal-angkasah/koko-reviewer-cv-v2",
    screenshot: "/projects/screenshots/koko-reviewer-cv-v2-1.jpg",
    screenshots: [
      "/projects/screenshots/koko-reviewer-cv-v2-1.jpg",
      "/projects/screenshots/koko-reviewer-cv-v2-2.jpg",
      "/projects/screenshots/koko-reviewer-cv-v2-3.jpg",
    ],
    visuals: [
      { icon: "📄", gradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0369a1 100%)" },
      { icon: "🤖", gradient: "linear-gradient(135deg, #0284c7 0%, #0369a1 50%, #0f172a 100%)" },
      { icon: "✨", gradient: "linear-gradient(135deg, #0f172a 0%, #0284c7 50%, #1e293b 100%)" },
    ],
    featureModules: [
      {
        icon: "🔐",
        module: "Auth, Workspace & Multi-Language",
        features: [
          { name: "Sistem Otentikasi Multi-User", desc: "Login akun lokal & integrasi Google OAuth 2.0 dengan ruang kerja terisolasi" },
          { name: "Impor & Ekspor Workspace JSON", desc: "Backup & restore data CV, riwayat pindaian, & pelacak lamaran file JSON" },
          { name: "Dukungan Multi-Bahasa (ID & EN)", desc: "Sakelar instan Bahasa Indonesia & Inggris untuk UI & respon AI" },
        ],
      },
      {
        icon: "🤖",
        module: "AI ATS Scanner & Translation",
        features: [
          { name: "Multimodal ATS Scanner v2", desc: "Pemindaian PDF/DOCX base64 tingkat tinggi menggunakan Gemini 2.5 Flash" },
          { name: "CV Auto-Translation (ID ↔ EN)", desc: "Penerjemah otomatis seluruh isi CV ke bahasa target mempertahankan struktur" },
          { name: "Dual Score Indicators", desc: "Skor Keterbacaan ATS (0-100%) & Skor Kecocokan Kualifikasi (0-100%)" },
          { name: "Formatter & Layout Auditor", desc: "Deteksi otomatis masalah layout, tabel rumit & karakter pemisah" },
        ],
      },
      {
        icon: "💼",
        module: "Career Co-Pilot & Tools",
        features: [
          { name: "Job Roadmap & Salary Tracker", desc: "Pelacak lamaran kerja + kalkulator perbandingan gaji vs offering" },
          { name: "ATS Parsing Sandbox", desc: "Visualisasi penguraian teks mentah robot ATS (single vs multi-column)" },
          { name: "AI Cover Letter & STAR Prep", desc: "Generator surat lamaran & simulasi wawancara teknis STAR multi-bahasa" },
          { name: "LinkedIn Bio Strategist", desc: "Generator headline profesional, storytelling profil & skill endorsement" },
        ],
      },
    ],
  },
  {
    slug: "essensia-koffie-app",
    title: "Essensia Koffie App",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Sistem aplikasi web manajemen pesanan QR Code meja, POS kasir & inventaris Essensia Koffie (Laravel + Docker).",
    longDesc:
      "Aplikasi web Full-Stack berbasis Laravel (PHP 8.3) dan Docker untuk pengelolaan kedai kopi Essensia Koffie. Mencakup pemesanan mandiri berbasis QR Code per meja, layar POS Kasir, pembayaran QRIS Midtrans & tunai, notifikasi suara Bahasa Indonesia (Web Audio API & TTS), cetak struk termal, dashboard analitik, serta ekspor pembukuan CSV/Excel.",
    stack: ["Laravel & PHP 8.3", "Tailwind CSS & Vite", "Midtrans QRIS", "Web Audio TTS", "Docker", "Render"],
    demoUrl: "https://essensia-koffie.onrender.com/login",
    repoUrl: "https://github.com/naufal-angkasah/pos-caffe",
    screenshot: "/projects/screenshots/essensia-koffie-showcase-1.jpg",
    screenshots: [
      "/projects/screenshots/essensia-koffie-showcase-1.jpg",
      "/projects/screenshots/essensia-koffie-showcase-2.jpg",
      "/projects/screenshots/essensia-koffie-showcase-3.jpg",
      "/projects/screenshots/essensia-koffie-showcase-4.jpg",
      "/projects/screenshots/essensia-koffie-showcase-5.jpg",
    ],
    featureModules: [
      {
        icon: "🛒",
        module: "Customer Ordering",
        features: [
          { name: "QR Code Table Order", desc: "Pemesanan via scan QR Code unik per meja (`/order/{token}`)" },
          { name: "Katalog & Filter Menu", desc: "Filter kategori, pencarian cepat, badge rekomendasi & stok" },
          { name: "Keranjang Belanja", desc: "Tambah/kurang item, hapus, proteksi stok habis" },
          { name: "Checkout & Metode Bayar", desc: "Dine-in/Takeaway, Tunai atau QRIS Midtrans" },
          { name: "Live Order Tracking", desc: "Pelacakan status pesanan real-time setelah checkout" },
        ],
      },
      {
        icon: "🖥️",
        module: "Kasir / POS",
        features: [
          { name: "Antarmuka POS Kasir", desc: "Layar cepat khusus kasir untuk pelanggan takeaway (/cashier)" },
          { name: "Pembayaran QRIS & Tunai", desc: "Integrasi gateway QRIS Midtrans + konfirmasi tunai" },
          { name: "Cetak Struk", desc: "Format cetak struk fisik/termal transaksi (/cashier/receipt)" },
        ],
      },
      {
        icon: "📋",
        module: "Manajemen Pesanan",
        features: [
          { name: "Tabel Pesanan Terpusat", desc: "Ringkasan seluruh pesanan meja & kasir + filter & paginasi" },
          { name: "Order Lifecycle Buttons", desc: "Tombol Proses, Sampai, Batal Proses, Batal, & Bayar" },
          { name: "Occupancy Auto-Reset", desc: "Otomatis ubah status meja occupied→available saat selesai" },
        ],
      },
      {
        icon: "🔔",
        module: "Notifikasi & Suara",
        features: [
          { name: "Voice Alert Bahasa Indonesia", desc: "Ucapan otomatis: \"Pesanan dari meja nomor X telah masuk\"" },
          { name: "Audio Chime (Ding-Dong)", desc: "Nada bel kafe via Web Audio API sebelum ucapan suara" },
          { name: "Polling 2s & Tab Wake-Up", desc: "Cek pesanan baru setiap 2 detik + pemicu saat tab dibuka" },
          { name: "Floating Toast Banner", desc: "Pop-up melayang dengan info meja, nama, total & tombol detail" },
          { name: "Sakelar Suara ON/OFF", desc: "Kontrol audio di Navbar Topbar Admin" },
        ],
      },
      {
        icon: "⚙️",
        module: "Pengaturan Operasional",
        features: [
          { name: "Real-time Clock & Timer", desc: "Jam digital & countdown tutup kafe di topbar" },
          { name: "Peringatan Otomatis", desc: "Pop-up ganti shift, kafe akan tutup, & batas order" },
          { name: "Pengaturan Kafe (/settings)", desc: "Atur jam buka/tutup, durasi shift, & menit peringatan" },
        ],
      },
      {
        icon: "📦",
        module: "Katalog & Data",
        features: [
          { name: "Manajemen Kategori", desc: "CRUD kategori + toggle aktif/non-aktif" },
          { name: "Manajemen Menu", desc: "CRUD menu, harga, deskripsi, foto, & toggle rekomendasi" },
          { name: "Manajemen Meja & QR", desc: "CRUD meja, generator token QR, download PNG/SVG, cetak massal" },
        ],
      },
      {
        icon: "📊",
        module: "Laporan & System",
        features: [
          { name: "Dashboard Analytics", desc: "Grafik tren penjualan, omzet harian/bulanan, status meja" },
          { name: "Ekspor CSV/Excel", desc: "Download laporan transaksi untuk pembukuan keuangan" },
          { name: "Auth & Security", desc: "Login Admin/Kasir, proteksi rute, CSRF, & HTTPS paksa" },
          { name: "Docker Production Ready", desc: "Dockerfile PHP 8.3 Apache + docker-entrypoint.sh otomatis" },
        ],
      },
    ],
    visuals: [
      { icon: "☕", gradient: "linear-gradient(135deg, #3b0764 0%, #581c87 50%, #7e22ce 100%)" },
      { icon: "🔐", gradient: "linear-gradient(135deg, #581c87 0%, #7e22ce 50%, #3b0764 100%)" },
      { icon: "📋", gradient: "linear-gradient(135deg, #7e22ce 0%, #3b0764 50%, #581c87 100%)" },
    ],
  },
  {
    slug: "kasir-cafe-pos-system",
    title: "Kasir Cafe POS System",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Sistem Kasir & Point of Sale (POS) Cafe interaktif berbasis web.",
    longDesc:
      "Aplikasi web Point of Sale (POS) interaktif untuk pengelolaan transaksi cafe dan restoran. Dilengkapi fitur manajemen menu, kalkulasi transaksi real-time, cetak struk digital, serta pencatatan stok dan laporan penjualan.",
    stack: ["React", "TypeScript", "POS Engine", "Gemini AI", "Tailwind CSS", "Vercel"],
    demoUrl: "https://kasir-cafe-iota.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/kasir-cafe",
    screenshot: "/projects/screenshots/kasir-cafe.jpg",
    screenshots: [
      "/projects/screenshots/kasir-cafe.jpg",
      "/projects/screenshots/kasir-cafe-2.jpg",
      "/projects/screenshots/kasir-cafe-3.jpg",
      "/projects/screenshots/kasir-cafe-4.jpg",
    ],
    visuals: [
      { icon: "☕", gradient: "linear-gradient(135deg, #451a03 0%, #78350f 50%, #9a3412 100%)" },
      { icon: "🛒", gradient: "linear-gradient(135deg, #78350f 0%, #9a3412 50%, #451a03 100%)" },
      { icon: "💳", gradient: "linear-gradient(135deg, #9a3412 0%, #451a03 50%, #78350f 100%)" },
    ],
    featureModules: [
      {
        icon: "🖥️",
        module: "Point of Sale (POS) & Denah Meja",
        features: [
          { name: "Point of Sale (POS) Kasir", desc: "Transaksi cepat, kalkulasi diskon & pajak, cetak struk, Tunai / QRIS" },
          { name: "Denah Meja Visual (Interactive)", desc: "Tata letak meja drag & drop, status terisi/kosong/reservasi & order langsung" },
          { name: "Rekap Shift Kasir (Cash Reconciliation)", desc: "Buka/tutup shift kasir, pencatatan kas awal vs akhir & selisih kas" },
        ],
      },
      {
        icon: "🍳",
        module: "Dapur & Inventaris Bahan Baku",
        features: [
          { name: "Kitchen Display System (KDS)", desc: "Layar dapur real-time (Preparing, Ready, Served) & order timer" },
          { name: "Manajemen Menu & Stok Bahan", desc: "Pengelolaan HPP menu & pemotongan otomatis stok bahan saat terjual" },
        ],
      },
      {
        icon: "📊",
        module: "Analytics, AI Consult & Audit",
        features: [
          { name: "Konsultan Bisnis AI Gemini", desc: "Analisis omset, menu terlaris, bahan kritis & rekomendasi bundling promo" },
          { name: "Dashboard & Laporan Keuangan", desc: "Grafik omset harian/mingguan, statistik metode bayar & rekap audit" },
          { name: "Audit Trail & Offline Sync", desc: "Log histori aktivitas pengguna, mode offline & sinkronisasi Cloud SQL" },
        ],
      },
    ],
  },
  {
    slug: "monitoring-terpadu-dapil-jatim-vii",
    title: "Monitoring Terpadu Dapil Jatim VII",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Dashboard monitoring terpadu perolehan suara & kegiatan Senayan.",
    longDesc:
      "Dashboard analytics dan sistem pemantauan data terpadu untuk Daerah Pemilihan Jatim VII serta koordinasi kegiatan Senayan. Menyajikan visualisasi data real-time, peta persebaran lokasi program, grafik tren giat, dan rekapitulasi data aspirasi.",
    stack: ["Next.js", "React", "Data Analytics", "Interactive Map", "Vercel"],
    demoUrl: "https://dashboard-monitor-dapil-dan-giat-se.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/dashboard-monitor-dapil-dan-giat-senayan",
    screenshot: "/projects/screenshots/dapil-giat-senayan-1.jpg",
    screenshots: [
      "/projects/screenshots/dapil-giat-senayan-1.jpg",
      "/projects/screenshots/dapil-giat-senayan-2.jpg",
      "/projects/screenshots/dapil-giat-senayan-3.jpg",
      "/projects/screenshots/dapil-giat-senayan-4.jpg",
      "/projects/screenshots/dapil-giat-senayan-5.jpg",
    ],
    visuals: [
      { icon: "📊", gradient: "linear-gradient(135deg, #064e3b 0%, #047857 50%, #065f46 100%)" },
      { icon: "🏛️", gradient: "linear-gradient(135deg, #047857 0%, #065f46 50%, #064e3b 100%)" },
      { icon: "📈", gradient: "linear-gradient(135deg, #065f46 0%, #064e3b 50%, #047857 100%)" },
    ],
    featureModules: [
      {
        icon: "🗺️",
        module: "Modul Monitoring Dapil Jatim VII",
        features: [
          { name: "Overview & Peta Sebaran", desc: "KPI summary, peta sebaran polygon 5 kabupaten (Leaflet), filter komisi/tahun/lokasi & tabel detail" },
          { name: "Analytic Distribution", desc: "Visualisasi grafik statistik alokasi anggaran, status program, & distribusi kabupaten" },
          { name: "Daftar Program (Card Directory)", desc: "Direktori kartu seluruh program dapil dengan status, komisi, anggaran & tooltip" },
        ],
      },
      {
        icon: "🏛️",
        module: "Modul Giat Senayan & EBY Connect",
        features: [
          { name: "Overview Giat Senayan", desc: "Ringkasan eksekutif kegiatan nasional (MPR & DPR), grafik komparasi & tabel direktori" },
          { name: "Giat MPR RI & DPR RI", desc: "Filter khusus Sosialisasi 4 Pilar, Temu Tokoh, RDP, Kunker, Serapan Aspirasi & Bimtek" },
          { name: "EBY Connect", desc: "Monitoring 7.293 penerima manfaat (KIP-K, LPDP, Bus Mudik, Alsintan, Santri)" },
          { name: "Daftar Hadir Real-Time", desc: "Rekapitulasi 1.895+ presensi digital peserta terhubung Firebase Firestore cloud" },
        ],
      },
      {
        icon: "🛡️",
        module: "Hak Akses (Role Management)",
        features: [
          { name: "Akses Admin", desc: "Akses penuh: Tambah/Edit/Hapus program, Master Data, Upload Excel, QR Generator, Ekspor" },
          { name: "Akses Pimpinan", desc: "View dashboard, filter, QR generator, & ekspor data (tanpa tombol edit/hapus/upload)" },
          { name: "Akses Publik", desc: "Mode ringkasan publik, pencarian, & filter data" },
        ],
      },
      {
        icon: "🛠️",
        module: "Otomatisasi, Modals & Ekspor/Impor",
        features: [
          { name: "Custom Tooltip Viewport", desc: "Teks melayang utuh saat hover, otomatis membalik posisi di tepi layar" },
          { name: "Generator Link & QR Presensi", desc: "Generate QR & link presensi otomatis + Live Search Bar 1.895 kegiatan (`qrcode` engine)" },
          { name: "Database & Cloud Sync", desc: "Firebase Firestore Cloud DB + Auto-Sync Google Spreadsheet API eksternal" },
          { name: "Ekspor & Cetak Laporan", desc: "Unduh Excel (`.xlsx`) & cetak PDF ber-kop resmi (`jspdf` & `jspdf-autotable`)" },
          { name: "Impor Massal & Keamanan Sesi", desc: "Impor file Excel data baru + Proteksi timeout sesi 30 menit otomatis" },
        ],
      },
    ],
  },
  {
    slug: "portal-monitoring-dapil-jatim",
    title: "Portal Monitoring Dapil Jatim",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Portal geo-intelligence & monitoring aspirasi Dapil Jawa Timur.",
    longDesc:
      "Sistem portal monitoring berbasis geo-intelligence untuk agregasi data aspirasi masyarakat, presensi digital kegiatan Senayan, sinkronisasi otomatis Google Sheets API (cron 15 menit), generator link & QR absen, serta overlay demografis peta Jawa Timur.",
    stack: ["Next.js", "TypeScript", "Google Sheets API", "Geo-Intelligence", "Vercel"],
    demoUrl: "https://portal-monitoring-dapil-jatim.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/portal-monitoring-dapil-jatim",
    screenshot: "/projects/screenshots/portal-dapil-jatim-1.jpg",
    screenshots: [
      "/projects/screenshots/portal-dapil-jatim-1.jpg",
      "/projects/screenshots/portal-dapil-jatim-2.jpg",
      "/projects/screenshots/portal-dapil-jatim-3.jpg",
      "/projects/screenshots/portal-dapil-jatim-4.jpg",
    ],
    visuals: [
      { icon: "🗺️", gradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0369a1 100%)" },
      { icon: "⚡", gradient: "linear-gradient(135deg, #0284c7 0%, #0369a1 50%, #0f172a 100%)" },
      { icon: "📱", gradient: "linear-gradient(135deg, #0f172a 0%, #0284c7 50%, #1e293b 100%)" },
    ],
  },
  {
    slug: "sistem-informasi-program-aspirasi",
    title: "Sistem Informasi Program Aspirasi",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Sistem informasi pemantauan program bantuan & aspirasi Dapil Jatim VII.",
    longDesc:
      "Aplikasi web manajemen & pemantauan program bantuan aspirasi masyarakat (Pacitan, Ponorogo, Trenggalek, Magetan, Ngawi). Dilengkapi autentikasi multi-role (Admin/Pimpinan), pemetaan titik koordinat program, analisis statistik, serta filter komisi.",
    stack: ["Next.js", "TypeScript", "Analytics", "Leaflet Map", "Vercel"],
    demoUrl: "https://dashboard-monitoring-program-dapil.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/Dashboard-Monitoring-Program-Dapil",
    screenshot: "/projects/screenshots/monitoring-program-dapil-1.jpg",
    screenshots: [
      "/projects/screenshots/monitoring-program-dapil-1.jpg",
      "/projects/screenshots/monitoring-program-dapil-2.jpg",
      "/projects/screenshots/monitoring-program-dapil-3.jpg",
      "/projects/screenshots/monitoring-program-dapil-4.jpg",
    ],
    visuals: [
      { icon: "🏛️", gradient: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%)" },
      { icon: "📍", gradient: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #1e3a8a 100%)" },
      { icon: "📈", gradient: "linear-gradient(135deg, #2563eb 0%, #1e3a8a 50%, #1d4ed8 100%)" },
    ],
  },
  {
    slug: "monitoring-giat-nasional-senayan",
    title: "Monitoring Giat Nasional Senayan",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Dashboard monitoring nasional pemantauan kegiatan anggota Senayan.",
    longDesc:
      "Sistem dashboard monitoring nasional skala besar untuk tracking laporan dan presensi digital kegiatan Senayan. Dilengkapi generator QR/Link presensi otomatis ke Firestore & Google Sheets, audit presensi konstituen, dan filter kategori kegiatan.",
    stack: ["Next.js", "TypeScript", "Firebase Firestore", "Google Sheets", "Vercel"],
    demoUrl: "https://dashboard-monitoring-giat-nasional.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/Dashboard-Monitoring-Giat-Nasional-Senayan",
    screenshot: "/projects/screenshots/monitoring-giat-nasional-1.jpg",
    screenshots: [
      "/projects/screenshots/monitoring-giat-nasional-1.jpg",
      "/projects/screenshots/monitoring-giat-nasional-2.jpg",
      "/projects/screenshots/monitoring-giat-nasional-3.jpg",
      "/projects/screenshots/monitoring-giat-nasional-4.jpg",
    ],
    visuals: [
      { icon: "🇮🇩", gradient: "linear-gradient(135deg, #7f1d1d 0%, #991b1b 50%, #b91c1c 100%)" },
      { icon: "📋", gradient: "linear-gradient(135deg, #991b1b 0%, #b91c1c 50%, #7f1d1d 100%)" },
      { icon: "📡", gradient: "linear-gradient(135deg, #b91c1c 0%, #7f1d1d 50%, #991b1b 100%)" },
    ],
  },
  {
    slug: "ns3-csma-ca-simulation",
    title: "Analisis Performa CSMA/CA NS-3 (Skripsi S1)",
    type: "Network Research",
    category: "Network Security",
    desc: "Simulasi protokol jaringan nirkabel CSMA/CA (1-Persistent, p-Persistent, n-Persistent) menggunakan NS-3 (C++) dengan pipeline analisis metrik QoS Python (Throughput, Delay, Jitter, PDR, Packet Loss).",
    longDesc:
      "Proyek riset Skripsi S1 Informatika Universitas Syiah Kuala berupa pemodelan topologi grid jaringan CSMA/CA (1-persistent, p-persistent, n-persistent, serta skenario wired/wireless) di Network Simulator 3 (NS-3) berbasis C++. Dilengkapi skrip Python otomatis untuk mengekstrak file trace FlowMonitor XML dan Wireshark PCAP menjadi grafik komparasi metrik QoS (Throughput, End-to-End Delay, Jitter, Packet Delivery Ratio, dan Packet Loss) serta visualisasi animasi paket NetAnim.",
    stack: ["C++ (NS-3 Simulator)", "Python QoS Analytics", "CSMA/CA Protocol", "Wireshark PCAP", "NetAnim"],
    repoUrl: "https://github.com/naufal-angkasah/naufalCsma",
    statusBadge: "Thesis Research",
    screenshot: "/projects/screenshots/ns3-csma-1.webp",
    screenshots: [
      "/projects/screenshots/ns3-csma-1.webp",
      "/projects/screenshots/ns3-csma-2.webp",
      "/projects/screenshots/ns3-csma-3.webp",
      "/projects/screenshots/ns3-csma-4.webp",
      "/projects/screenshots/ns3-csma-5.webp",
    ],
    visuals: [
      { icon: "📡", gradient: "linear-gradient(135deg, #0f172a 0%, #0e7490 50%, #06b6d4 100%)" },
      { icon: "📊", gradient: "linear-gradient(135deg, #0e7490 0%, #06b6d4 50%, #0f172a 100%)" },
      { icon: "🔬", gradient: "linear-gradient(135deg, #06b6d4 0%, #0f172a 50%, #0e7490 100%)" },
    ],
  },
  {
    slug: "sgu-multi-campus-soc-dashboard",
    title: "SGU Multi-Campus SOC Alert Dashboard",
    type: "Cybersecurity SOC",
    category: "Network Security",
    desc: "Dashboard pemantauan dan penyelesaian insiden keamanan lintas kampus (SGU / Pradita) berbasis Next.js, Prisma ORM, PostgreSQL, dan ClickHouse log analytics.",
    longDesc:
      "Aplikasi web Security Operations Center (SOC) untuk memantau log ancaman siber bervolume tinggi lintas institusi kampus. Menggunakan arsitektur dual-engine: ClickHouse untuk penyimpanan & kueri analitik log keamanan skala besar secara cepat, dipadukan dengan PostgreSQL + Prisma ORM untuk manajemen akun analis per kampus (`Kampus`, `User`) dan pelacakan status penyelesaian alert (`SolvedAlert`) yang dijalankan dalam container Docker Compose.",
    stack: ["Next.js & TypeScript", "ClickHouse Analytics", "Prisma ORM & PostgreSQL", "Docker Compose", "Tailwind CSS", "SOC Threat Monitoring"],
    statusBadge: "SOC Research App",
    visuals: [
      { icon: "🚨", gradient: "linear-gradient(135deg, #450a0a 0%, #991b1b 50%, #0f172a 100%)" },
      { icon: "🛡️", gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #991b1b 100%)" },
      { icon: "⚡", gradient: "linear-gradient(135deg, #991b1b 0%, #0f172a 50%, #1e3a8a 100%)" },
    ],
  },
  {
    slug: "esthetico-derma-institute-security",
    title: "Esthetico Derma Institute Security",
    type: "Network Security",
    category: "Network Security",
    desc: "Testing keamanan web & perbaikan kerentanan platform medis estetika.",
    longDesc:
      "Pengujian keamanan web (Web Penetration Testing & Vulnerability Assessment) serta perbaikan kerentanan sistem pada platform Esthetico Derma Institute — institusi pelatihan kedokteran estetika terakreditasi Kemenkes RI & CIBTAC UK. Menjamin perlindungan data alumni, pendaftaran masterclass, dan katalog kursus medis.",
    stack: ["Web Security", "Penetration Testing", "Vulnerability Patching", "OWASP", "Security Audit"],
    statusBadge: "Security Audit Case Study",
    screenshot: "/projects/screenshots/esthetico-derma-1.jpg",
    screenshots: [
      "/projects/screenshots/esthetico-derma-1.jpg",
      "/projects/screenshots/esthetico-derma-2.jpg",
      "/projects/screenshots/esthetico-derma-3.jpg",
      "/projects/screenshots/esthetico-derma-4.jpg",
      "/projects/screenshots/esthetico-derma-5.jpg",
    ],
    visuals: [
      { icon: "🛡️", gradient: "linear-gradient(135deg, #881337 0%, #9f1239 50%, #be123c 100%)" },
      { icon: "🔒", gradient: "linear-gradient(135deg, #9f1239 0%, #be123c 50%, #881337 100%)" },
      { icon: "⚕️", gradient: "linear-gradient(135deg, #be123c 0%, #881337 50%, #9f1239 100%)" },
    ],
  },
  {
    slug: "bmlp-machine-learning-pipeline",
    title: "Dicoding BMLP — Clustering & Classification ML Pipeline",
    type: "Machine Learning",
    category: "AI & Data",
    desc: "Pipeline end-to-end Machine Learning (Unsupervised Clustering dengan PCA + Supervised Classification Decision Tree & Random Forest dengan hyperparameter tuning).",
    longDesc:
      "Proyek submission akhir Dicoding 'Belajar Machine Learning untuk Pemula' yang membangun pipeline analitik end-to-end menggunakan Python dan Jupyter Notebook: pra-pemrosesan data, reduksi dimensi PCA, segmentasi Clustering beserta evaluasi metrik & inverse transform, dilanjutkan pelatihan model Klasifikasi (Decision Tree & Random Forest) dengan hyperparameter tuning dan persistensi model `.h5`.",
    stack: ["Python", "Scikit-Learn", "PCA & Clustering", "Random Forest & Decision Tree", "Jupyter Notebook"],
    statusBadge: "ML Pipeline & Models",
    visuals: [
      { icon: "🧠", gradient: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 50%, #06b6d4 100%)" },
      { icon: "📊", gradient: "linear-gradient(135deg, #4338ca 0%, #06b6d4 50%, #10b981 100%)" },
      { icon: "⚙️", gradient: "linear-gradient(135deg, #06b6d4 0%, #1e1b4b 50%, #4338ca 100%)" },
    ],
  },
  {
    slug: "teman-tumbuh-web",
    title: "Teman Tumbuh Web Platform",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Platform web komunitas dan pengembangan diri 'Teman Tumbuh' berbasis Next.js, TypeScript, Framer Motion, dan Tailwind CSS dengan halaman profil member interaktif.",
    longDesc:
      "Pengembangan antarmuka web modern dan arsitektur front-end platform komunitas Teman Tumbuh ('Lingkungan yang tepat bisa mengubah segalanya') menggunakan Next.js App Router, React Compiler, TypeScript, Tailwind CSS, dan Framer Motion, dilengkapi halaman autentikasi, profil member dengan visual mockup khusus, serta rancangan backend Laravel + React Query + Recharts.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Laravel Backend Draft"],
    repoUrl: "https://github.com/TemanTumbuh/TemanTumbuhWeb",
    statusBadge: "GitHub Repository",
    screenshot: "/projects/screenshots/teman-tumbuh-1.webp",
    screenshots: [
      "/projects/screenshots/teman-tumbuh-1.webp",
      "/projects/screenshots/teman-tumbuh-2.webp",
      "/projects/screenshots/teman-tumbuh-3.webp",
    ],
    visuals: [
      { icon: "🌱", gradient: "linear-gradient(135deg, #064e3b 0%, #059669 50%, #34d399 100%)" },
      { icon: "🤝", gradient: "linear-gradient(135deg, #059669 0%, #34d399 50%, #064e3b 100%)" },
      { icon: "✨", gradient: "linear-gradient(135deg, #14532d 0%, #16a34a 50%, #064e3b 100%)" },
    ],
  },
  {
    slug: "bpma-online-exam-platform",
    title: "BPMA Online Examination Platform",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Platform ujian daring & manajemen konten berbasis Laravel + Inertia.js + Vue 3 (TypeScript) dengan autentikasi Sanctum dan dasbor admin dinamis.",
    longDesc:
      "Aplikasi Single Page Application (SPA) ujian online untuk BPMA yang menggabungkan kehandalan backend Laravel (Sanctum Auth) dengan antarmuka reaktif Inertia.js, Vue 3, TypeScript, Vuex, SweetAlert2, dan Tailwind CSS. Dilengkapi manajemen kategori ujian, pengguna, dan panel admin terpusat.",
    stack: ["Laravel & Sanctum", "Vue.js 3 & TypeScript", "Inertia.js", "Tailwind CSS", "SweetAlert2"],
    repoUrl: "https://github.com/naufal-angkasah/tesbpma",
    statusBadge: "GitHub Repository",
    visuals: [
      { icon: "📝", gradient: "linear-gradient(135deg, #1e3a8a 0%, #0284c7 50%, #0f172a 100%)" },
      { icon: "🖥️", gradient: "linear-gradient(135deg, #0284c7 0%, #0f172a 50%, #1e3a8a 100%)" },
      { icon: "🔐", gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0284c7 100%)" },
    ],
  },
  {
    slug: "kokorof-reviewer-cv-v1",
    title: "Kokorof Reviewer CV v1",
    type: "AI & Career",
    category: "AI & Data",
    desc: "ATS Resume Scanner & AI Career Co-Pilot generasi pertama.",
    longDesc:
      "Aplikasi web versi awal dari Kokorof Reviewer CV. Membantu pelamar kerja menguji skor ATS resume mereka, memverifikasi ketersediaan elemen kunci CV, serta memberikan rekomendasi perbaikan sebelum melamar kerja.",
    stack: ["React", "JavaScript", "ATS Evaluator", "Vercel"],
    demoUrl: "https://reviewer-cv-v1.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/Reviewer-cv-v1",
    screenshot: "/projects/screenshots/reviewer-cv-v1.jpg",
    visuals: [
      { icon: "📋", gradient: "linear-gradient(135deg, #312e81 0%, #3730a3 50%, #4338ca 100%)" },
      { icon: "🔍", gradient: "linear-gradient(135deg, #3730a3 0%, #4338ca 50%, #312e81 100%)" },
      { icon: "💡", gradient: "linear-gradient(135deg, #4338ca 0%, #312e81 50%, #3730a3 100%)" },
    ],
    featureModules: [
      {
        icon: "📋",
        module: "ATS Scanner & Evaluator",
        features: [
          { name: "ATS Resume Scanner", desc: "Pindai dokumen PDF, DOCX, atau teks mentah terhadap Job Description target" },
          { name: "Dual Score Indicators", desc: "Skor Keterbacaan ATS (0-100%) dan Skor Kecocokan Kualifikasi (0-100%)" },
          { name: "Formatter & Layout Auditor", desc: "Deteksi otomatis tabel rumit, karakter pemisah & struktur header" },
          { name: "Skill Gap & Learning Path", desc: "Rekomendasi kata kunci yang hilang & panduan belajar mengisi kesenjangan" },
        ],
      },
      {
        icon: "✍️",
        module: "Live Editor & AI Career Tools",
        features: [
          { name: "Live CV Editor & PDF", desc: "Editor teks interaktif real-time dengan tombol download PDF standar ATS" },
          { name: "AI Cover Letter Builder", desc: "Menghasilkan surat lamaran kustom Markdown dengan poin keunggulan" },
          { name: "AI Mock Interview STAR", desc: "5–7 pertanyaan wawancara teknis & perilaku dengan metode STAR" },
          { name: "LinkedIn Optimizer", desc: "3 opsi headline, ringkasan About storytelling & kalimat pengalaman" },
          { name: "Job Application Tracker", desc: "Pelacak status lamaran (Interested, Applied, Interview, Offered, Rejected)" },
          { name: "ATS Parsing Sandbox", desc: "Tampilan teks mentah hasil ekstraksi mesin ATS untuk verifikasi layout" },
        ],
      },
    ],
  },
  {
    slug: "tes-modul-ui-component-showcase",
    title: "Tes Modul & UI Component Showcase",
    type: "Web Dev",
    category: "Web Dev",
    desc: "Showcase pengujian modul UI interaktif dan eksplorasi komponen web.",
    longDesc:
      "Environment laboratorium pengujian untuk eksperimen komponen UI modular, pengujian integrasi widget, serta pengujian logika antarmuka sebelum diimplementasikan pada aplikasi skala besar.",
    stack: ["React", "JavaScript", "Modular UI", "Vercel"],
    demoUrl: "https://tes-modul-aja.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/tes-modul-aja",
    screenshot: "/projects/screenshots/tes-modul.jpg",
    visuals: [
      { icon: "🧩", gradient: "linear-gradient(135deg, #581c87 0%, #6b21a8 50%, #7e22ce 100%)" },
      { icon: "⚡", gradient: "linear-gradient(135deg, #6b21a8 0%, #7e22ce 50%, #581c87 100%)" },
      { icon: "🛠️", gradient: "linear-gradient(135deg, #7e22ce 0%, #581c87 50%, #6b21a8 100%)" },
    ],
  },
  {
    slug: "zaitun-ludni-creative-portfolio",
    title: "Zaitun Ludni — Creative Portfolio",
    type: "Web Dev",
    category: "Web Dev",
    desc: "Website portofolio kreatif personal berbasis React, Vite, dan React Router dengan navigasi multi-halaman ringan dan responsif.",
    longDesc:
      "Website portofolio kreatif yang dirancang untuk menampilkan profil, karya, dan layanan Zaitun Ludni dengan performa bundling super cepat menggunakan React + Vite + React Router DOM.",
    stack: ["React", "Vite", "React Router", "JavaScript", "Responsive UI"],
    repoUrl: "https://github.com/naufal-angkasah/ai-portofolio",
    statusBadge: "GitHub Repository",
    visuals: [
      { icon: "🎨", gradient: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #c084fc 100%)" },
      { icon: "✨", gradient: "linear-gradient(135deg, #7c3aed 0%, #c084fc 50%, #4c1d95 100%)" },
      { icon: "🌐", gradient: "linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #7c3aed 100%)" },
    ],
  },

  // ═══ EXISTING FEATURED PROJECTS ═══
  {
    slug: "ecoliteration-hydrological-cycle-app",
    title: "Ecoliteration — Hydrological Cycle App",
    type: "Full Stack",
    category: "Full Stack",
    desc: "Aplikasi web pembelajaran ekoliterasi & pemahaman spiritual siklus hidrologi.",
    longDesc:
      "Aplikasi web e-modul ECOLITERATION untuk pembelajaran pemahaman spiritual siklus hidrologi terintegrasi ayat Al-Qur'an (Tahun 2024). Bertujuan menyadarkan pentingnya konservasi air dan penerapannya dalam kehidupan sehari-hari. Dibangun menggunakan Vue.js, arsitektur REST API, dan pengelolaan data tidak terstruktur (unstructured data).",
    stack: ["Vue.js", "JavaScript", "REST API", "MongoDB", "Full Stack"],
    repoUrl: "https://github.com/naufal-angkasah/Siklus-Hidrologi",
    statusBadge: "GitHub Repository",
    screenshot: "/projects/screenshots/ecoliteration-1.jpg",
    screenshots: [
      "/projects/screenshots/ecoliteration-1.jpg",
      "/projects/screenshots/ecoliteration-2.jpg",
      "/projects/screenshots/ecoliteration-3.jpg",
      "/projects/screenshots/ecoliteration-4.jpg",
    ],
    visuals: [
      { icon: "💧", gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0d4f72 100%)" },
      { icon: "📖", gradient: "linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e3a5f 100%)" },
      { icon: "🌱", gradient: "linear-gradient(135deg, #1e3a5f 0%, #0d4f72 50%, #0f172a 100%)" },
    ],
    featureModules: [
      {
        icon: "💧",
        module: "Ekoliterasi & Pemahaman Spiritual",
        features: [
          { name: "E-Modul Siklus Hidrologi", desc: "Pembelajaran ilmiah siklus air terintegrasi dengan pemahaman spiritual & ayat Al-Qur'an" },
          { name: "Konservasi & Kepedulian Air", desc: "Penanaman kesadaran konservasi air dan penerapan sikap peduli lingkungan sehari-hari" },
        ],
      },
      {
        icon: "⚙️",
        module: "Arsitektur REST API & Data",
        features: [
          { name: "Integrasi RESTful API", desc: "Implementasi REST API untuk pertukaran data asynchronous yang cepat berbasis Vue.js" },
          { name: "Unstructured Data Management", desc: "Pengelolaan data materi tidak terstruktur, media video, artikel fenomena & modul interaktif" },
        ],
      },
      {
        icon: "📊",
        module: "Portal Admin & Rekap Evaluasi",
        features: [
          { name: "Halaman Administrator", desc: "Direktori data pengguna/siswa dari MAN 1, SMA, dan USK lengkap dengan tabel pencarian" },
          { name: "Tracking Pretest & Posttest", desc: "Pelacakan status penyelesaian ujian pretest & posttest peserta secara real-time" },
        ],
      },
    ],
  },
  {
    slug: "soc-lab-server-configuration",
    title: "SOC Lab Server Configuration",
    type: "Network Security",
    category: "Network Security",
    desc: "Configured VMs and network allocation for Security Operations Center Lab.",
    longDesc:
      "Konfigurasi lengkap server SOC Lab di Swiss German University. Meliputi setup Virtual Machines, alokasi jaringan, dan integrasi tools keamanan: Wazuh untuk threat detection, Zabbix untuk monitoring, Splunk untuk log analysis, Iris untuk incident response, dan Honeypots untuk threat intelligence. Semua berjalan di environment Linux.",
    stack: ["Wazuh", "Splunk", "Zabbix", "Honeypots", "Linux", "Redis"],
    statusBadge: "Lab Infrastructure",
    visuals: [
      { icon: "🛡️", gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" },
      { icon: "🖥️", gradient: "linear-gradient(135deg, #0f3460 0%, #1a1a2e 50%, #16213e 100%)" },
      { icon: "🚨", gradient: "linear-gradient(135deg, #16213e 0%, #0f3460 50%, #1a1a2e 100%)" },
    ],
  },
  {
    slug: "vulnerability-scanner-tool",
    title: "Vulnerability Scanner Tool",
    type: "Cybersecurity",
    category: "Network Security",
    desc: "Custom tool untuk mendeteksi kerentanan web seperti SQL injection dan XSS.",
    longDesc:
      "Script dan tool kustom untuk melakukan vulnerability assessment pada aplikasi web. Mendeteksi kerentanan umum seperti SQL injection, Cross-Site Scripting (XSS), dan konfigurasi keamanan yang lemah. Dibangun mengikuti standar OWASP Top 10 dan best practices penetration testing.",
    stack: ["Python", "PenTest", "OWASP", "Security Scanning"],
    statusBadge: "Security CLI Tool",
    visuals: [
      { icon: "🔍", gradient: "linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #1a1a3e 100%)" },
      { icon: "🐞", gradient: "linear-gradient(135deg, #2d1b4e 0%, #1a1a3e 50%, #1a0a2e 100%)" },
      { icon: "🔐", gradient: "linear-gradient(135deg, #1a1a3e 0%, #1a0a2e 50%, #2d1b4e 100%)" },
    ],
  },
  {
    slug: "web-absensi-sekolah",
    title: "Web Absensi Sekolah Full-Stack (3 Role)",
    type: "Education",
    category: "Education",
    desc: "Aplikasi presensi sekolah berbasis web dengan 3 peran (Admin, Guru/Dosen, dan Siswa) menggunakan Express.js + bcryptjs dan React + Vite.",
    longDesc:
      "Sistem absensi sekolah full-stack yang dibangun sebagai proyek praktik pemrograman web bersama siswa MAN 1 Banda Aceh. Memisahkan arsitektur REST API backend (Express.js & hashing password bcryptjs) dengan frontend SPA (React + Vite + React Router) untuk 3 hak akses peran: Admin, Guru, dan Siswa.",
    stack: ["React & Vite", "Express.js", "bcryptjs Auth", "React Router", "REST API"],
    statusBadge: "Teaching Project",
    visuals: [
      { icon: "🏫", gradient: "linear-gradient(135deg, #065f46 0%, #0d9488 50%, #0284c7 100%)" },
      { icon: "✅", gradient: "linear-gradient(135deg, #0d9488 0%, #0284c7 50%, #065f46 100%)" },
      { icon: "📋", gradient: "linear-gradient(135deg, #0284c7 0%, #065f46 50%, #0d9488 100%)" },
    ],
  },
  {
    slug: "naufal-angkasah-portfolio",
    title: "Naufal Angkasah — Deep Ocean Portfolio",
    type: "Web Dev",
    category: "Web Dev",
    desc: "Website portfolio personal bertema penyelaman laut dalam dengan 60-frame scroll image sequence, Live Depth HUD, bioluminescent particles, dan custom cursor gurita.",
    longDesc:
      "Website portfolio pribadi generasi terbaru yang dibangun dengan Next.js 16 & TypeScript. Menampilkan 35+ karya nyata di bidang AI & Data, Full Stack Enterprise, Web Development, Network Security, dan Education. Dilengkapi latar belakang Deep Ocean Scroll-Driven Image Sequence (60 frame WebP dari zona Sunlight 0m hingga Hadal Trench 6.500m), Live Depth Telemetry HUD, partikel plankton bioluminesen, habitat hewan laut dalam, custom cursor gurita, efek glassmorphism & claymorphism, serta optimasi performa 60 FPS.",
    stack: ["Next.js 16", "TypeScript", "Canvas Image Sequence", "Framer Motion", "Tailwind CSS v4", "Vercel"],
    demoUrl: "https://portfolio-naufal-angkasah.vercel.app/",
    repoUrl: "https://github.com/naufal-angkasah/Portfolio-Naufal-Angkasah",
    statusBadge: "Live Production",
    screenshot: "/projects/screenshots/portfolio-naufal.jpg",
    visuals: [
      { icon: "🌊", gradient: "linear-gradient(135deg, #031226 0%, #08284d 50%, #0c4a6e 100%)" },
      { icon: "🐙", gradient: "linear-gradient(135deg, #08284d 0%, #0c4a6e 50%, #031226 100%)" },
      { icon: "✨", gradient: "linear-gradient(135deg, #0c4a6e 0%, #031226 50%, #08284d 100%)" },
    ],
  },
  {
    slug: "coding-education-module",
    title: "Coding Education Module",
    type: "Education",
    category: "Education",
    desc: "Kurikulum mengajar 280+ siswa tentang web development dan deployment.",
    longDesc:
      "Merancang dan menyampaikan kurikulum pengajaran coding kepada 280+ siswa di MAN 1 Banda Aceh. Materi mencakup web development flow, penggunaan repository (Git/GitHub), front-end development (HTML, CSS, JavaScript), back-end development, database management, dan proses deployment. Pendekatan hands-on dengan proyek nyata.",
    stack: ["Teaching", "Web Dev", "Curriculum Design", "Git", "Deployment"],
    demoUrl: "https://docs.google.com/document/d/1dZhV8GB3I2ND9uEE85hBc8B-G67IB5gSQmYzOE74VxA/edit?usp=sharing",
    screenshot: "/projects/edu-module-1.jpg",
    screenshots: [
      "/projects/edu-module-1.jpg",
      "/projects/edu-module-3.jpg",
    ],
    visuals: [
      { icon: "📚", gradient: "linear-gradient(135deg, #1a2332 0%, #2d3748 50%, #1a365d 100%)" },
      { icon: "👨‍🏫", gradient: "linear-gradient(135deg, #2d3748 0%, #1a365d 50%, #1a2332 100%)" },
      { icon: "🎓", gradient: "linear-gradient(135deg, #1a365d 0%, #1a2332 50%, #2d3748 100%)" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
