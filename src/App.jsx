import React, { useState, useEffect } from "react";
import {
  Cpu,
  ShoppingBag,
  MapPin,
  Globe,
  Database,
  CheckCircle2,
  ExternalLink,
  X,
  Send,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  Code2,
  Smartphone,
  ShieldCheck,
  Layers,
  Menu,
  Mail,
  Terminal,
  Zap,
  Coffee,
  Building2,
  Recycle,
  Store,
  User,
  MessageCircle,
} from "lucide-react";

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// Data Layanan Utama ThumbDigitalize
const SERVICES = [
  {
    id: 1,
    title: "Web Katalog & Order WA Otomatis",
    description:
      "Pelanggan tinggal klik menu & varian rasa, total harga terhitung otomatis, dan rekap pesanan langsung masuk ke WhatsApp admin tanpa potongan komisi aplikasi.",
    icon: ShoppingBag,
    accent: "cyan",
    highlights: [
      "Kalkulator Total Otomatis",
      "Bebas Potongan Komisi",
      "Format Rekap WA Rapi",
    ],
  },
  {
    id: 2,
    title: "Optimasi Google Maps & QR Meja",
    description:
      "Pendaftaran titik resmi Google Business Profile agar mudah ditemukan pelanggan baru + desain stiker QR katalog siap tempel di meja maupun meja kasir.",
    icon: MapPin,
    accent: "amber",
    highlights: [
      "Verifikasi Titik Maps",
      "Desain Stiker QR Meja",
      "Integrasi Navigasi Langsung",
    ],
  },
  {
    id: 3,
    title: "Landing Page & Web Profil Instansi",
    description:
      "Tampilan elegan, responsif di semua ukuran layar HP, loading super cepat, dan siap dipasang di bio Instagram maupun profil resmi instansi desa/lembaga.",
    icon: Globe,
    accent: "cyan",
    highlights: [
      "Mobile-First & Cepat",
      "Siap Pasang di Bio IG",
      "Struktur Informasi Jelas",
    ],
  },
  {
    id: 4,
    title: "Sistem Kasir, Stok & Mini-ERP Custom",
    description:
      "Aplikasi pencatatan transaksi harian, manajemen inventaris, pembukuan keuangan multi-toko, hingga laporan penjualan otomatis sesuai alur operasional Anda.",
    icon: Database,
    accent: "amber",
    highlights: [
      "Pembukuan Multi-Toko",
      "Pantau Stok Real-Time",
      "Laporan Keuangan Rapi",
    ],
  },
];

// Data Portofolio Proyek ThumbDigitalize
const PROJECTS = [
  {
    id: "sanggraloka",
    title: "Sanggraloka Specialty Coffee",
    category: "Katalog & F&B",
    clientType: "UMKM Kopi Lokal — Mojokerto",
    summary:
      "Web katalog & kalkulator pre-order otomatis WhatsApp untuk kopi lokal Mojokerto dengan fitur deteksi jadwal lokasi buka otomatis (Kantin Pemkot & CFD Pasar Ketidur).",
    fullDescription:
      "Dirancang khusus untuk menjawab pertanyaan pelanggan yang sering menanyakan jadwal lokasi lapak berpindah. Sistem secara otomatis mendeteksi hari dan jam operasional (Kantin Pemkot Mojokerto pada hari kerja & CFD Pasar Ketidur saat akhir pekan), memungkinkan pelanggan memilih varian Kopsu Gularen atau Cheese Cutiest, menghitung total, dan mengirim rekap pesanan langsung ke WhatsApp admin.",
    liveUrl: "https://sanggraloka.edgeone.dev/",
    tech: ["HTML5", "Tailwind CSS", "JavaScript", "EdgeOne"],
    features: [
      "Deteksi jadwal & lokasi lapak buka otomatis berdasarkan hari",
      "Kalkulator keranjang belanja & pilihan varian rasa instan",
      "Checkout langsung ke format pesan WhatsApp admin tanpa komisi",
      "Tampilan luxury dark-gold selaras identitas visual merek",
    ],
    gradient: "from-amber-500/20 via-yellow-600/10 to-slate-900",
    borderAccent: "border-amber-500/40",
    badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    image: "/images/projects/sanggraloka.jpg",
    icon: Coffee,
  },
  {
    id: "koleo",
    title: "Koleo Coffee & Eatery",
    category: "Katalog & F&B",
    clientType: "Kafe & Eatery — Mojokerto",
    summary:
      "Purwarupa landing page & menu digital interaktif untuk kafe dan eatery di Mojokerto guna meningkatkan konversi pengunjung media sosial.",
    fullDescription:
      "Solusi menu digital modern yang menggantikan daftar menu gambar statis di Instagram. Pengunjung dari media sosial dapat langsung menelusuri kategori makanan dan minuman, melihat rekomendasi signature menu, mengecek jam buka, dan melakukan pemesanan atau reservasi meja dengan cepat melalui perangkat mobile.",
    liveUrl: "https://koleo-coffee-eatery.ai.studio/",
    tech: ["React", "Tailwind CSS", "AI Studio"],
    features: [
      "Filter kategori menu makanan, minuman, dan signature",
      "Antarmuka interaktif yang ringan diakses lewat browser IG/TikTok",
      "Tombol aksi cepat untuk arah lokasi & pemesanan WhatsApp",
      "Tata letak visual yang menonjolkan fotografi produk kuliner",
    ],
    gradient: "from-cyan-500/20 via-teal-500/10 to-slate-900",
    borderAccent: "border-cyan-500/40",
    badgeColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    image: "/images/projects/koleo.jpg",
    icon: Coffee,
  },
  {
    id: "sidomulyo",
    title: "Website Profil Desa Sidomulyo",
    category: "Web Profil & AI",
    clientType: "Pemerintahan Desa — Pemdes Sidomulyo",
    summary:
      "Website profil resmi pemerintahan desa (Pemdes Sidomulyo) dengan navigasi dropdown layanan publik, informasi desa, dan pelaporan data.",
    fullDescription:
      "Platform informasi digital resmi untuk Pemerintahan Desa Sidomulyo yang memudahkan warga maupun masyarakat umum mengakses profil desa, struktur organisasi, transparansi informasi publik, serta panduan administrasi layanan masyarakat dalam satu pintu yang terstruktur.",
    liveUrl: "https://sidomojo.my.id/",
    tech: ["Laravel", "PHP 8.4", "Tailwind CSS", "MySQL"],
    features: [
      "Struktur navigasi dropdown terorganisir untuk layanan publik",
      "Manajemen konten berita, profil wilayah, dan data desa dinamis",
      "Performa tinggi menggunakan arsitektur Laravel & PHP 8.4",
      "Desain responsif yang mudah dibaca di perangkat warga",
    ],
    gradient: "from-blue-500/20 via-cyan-500/10 to-slate-900",
    borderAccent: "border-blue-500/40",
    badgeColor: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    image: "/images/projects/sidomulyo.jpg",
    icon: Building2,
  },
  {
    id: "mini-erp",
    title: "Mini-ERP & Pembukuan Multi-Toko",
    category: "Sistem & Mini-ERP",
    clientType: "Seller E-Commerce Peralatan Elektronik Custom",
    summary:
      "Aplikasi web manajemen inventaris, rekap penjualan, dan pembukuan keuangan multi-toko untuk seller e-commerce peralatan elektronik custom.",
    fullDescription:
      "Sistem operasional internal yang dibangun untuk menyederhanakan pencatatan arus barang komponen elektronik custom, memisahkan laporan laba-rugi antar cabang/toko online, serta meminimalkan selisih stok saat pesanan sedang melonjak.",
    liveUrl: null,
    tech: ["Laravel", "MySQL", "Tailwind CSS"],
    features: [
      "Pencatatan stok masuk/keluar komponen & barang jadi real-time",
      "Rekap transaksi penjualan dan laporan laba-rugi multi-toko",
      "Riwayat pembukuan terpusat dengan filter periode otomatis",
      "Antarmuka admin ringkas untuk mempercepat input harian",
    ],
    gradient: "from-amber-500/20 via-orange-500/10 to-slate-900",
    borderAccent: "border-amber-500/40",
    badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    image: "/images/projects/mini-erp.jpg",
    icon: Database,
  },
  {
    id: "ecosort",
    title: "EcoSort — AI Waste Detection & Bank Sampah",
    category: "Web Profil & AI",
    clientType: "Sistem Cerdas Pengelolaan Lingkungan",
    summary:
      "Aplikasi web multi-role berbasis Computer Vision AI untuk deteksi jenis sampah otomatis dan manajemen transaksi bank sampah di Google Cloud.",
    fullDescription:
      "Menggabungkan model kecerdasan buatan Computer Vision untuk mengklasifikasikan kategori sampah melalui kamera dengan sistem pencatatan tabungan nasabah bank sampah, dilengkapi pembagian hak akses (multi-role) untuk nasabah dan pengelola.",
    liveUrl: null,
    tech: ["Python", "TensorFlow", "Flask", "Google Cloud Run"],
    features: [
      "Deteksi & klasifikasi jenis sampah otomatis berbasis TensorFlow",
      "Sistem multi-role untuk nasabah, petugas sortir, dan admin",
      "Pencatatan saldo setoran sampah terintegrasi",
      "Deployment cloud skalabel menggunakan Google Cloud Run",
    ],
    gradient: "from-emerald-500/20 via-cyan-500/10 to-slate-900",
    borderAccent: "border-emerald-500/40",
    badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    image: "/images/projects/ecosort.jpg",
    icon: Recycle,
  },
  {
    id: "parfumes",
    title: "E-Commerce Katalog Parfum",
    category: "Katalog & F&B",
    clientType: "Brand Retail & Lifestyle",
    summary:
      "Storefront e-commerce modern berbasis React dengan katalog varian aroma, keranjang belanja interaktif, dan checkout instan.",
    fullDescription:
      "Etalase toko online modern yang dirancang untuk mempermudah pelanggan memilih karakter aroma parfum, membandingkan ukuran botol, mengelola keranjang belanja secara interaktif, dan menyelesaikan pemesanan tanpa alur pendaftaran yang rumit.",
    liveUrl: "https://reactparfumes.edgeone.dev/",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    features: [
      "Katalog produk elegan dengan detail notes & varian ukuran",
      "Keranjang belanja slide-over interaktif dengan kalkulasi otomatis",
      "Alur checkout ringkas dan responsif di mobile maupun desktop",
      "Arsitektur komponen React + TypeScript yang cepat & stabil",
    ],
    gradient: "from-cyan-500/20 via-indigo-500/10 to-slate-900",
    borderAccent: "border-cyan-500/40",
    badgeColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    image: "/images/projects/parfumes.jpg",
    icon: Store,
  },
];

// Data Paket Harga Transparan
const PRICING_PACKAGES = [
  {
    id: "hemat",
    name: "Paket Hemat Siap Pakai",
    price: "Rp100.000",
    period: "Sekali Bayar",
    description:
      "Cocok untuk UMKM kuliner, kedai kopi, atau toko yang ingin segera punya katalog online rapi.",
    popular: false,
    accent: "cyan",
    features: [
      "Link aktif siap pakai (subdomain cepat & gratis selamanya)",
      "Input foto produk & daftar menu/layanan lengkap",
      "Kalkulator order WhatsApp otomatis tanpa potongan komisi",
      "Gratis revisi / update harga ringan sampai 2x",
      "Sistem bayar setelah web jadi & sudah dicek cocok",
    ],
    ctaLabel: "Pilih Paket Hemat",
  },
  {
    id: "custom-domain",
    name: "Paket Custom Domain",
    price: "Rp150.000",
    period: "Aktif 1 Tahun",
    description:
      "Tampil makin profesional dan terpercaya di mata pelanggan dengan nama domain usaha sendiri.",
    popular: true,
    badge: "Paling Laris",
    accent: "amber",
    features: [
      "Semua fitur lengkap pada Paket Hemat Siap Pakai",
      "Nama domain khusus usaha Anda (.my.id / .site)",
      "Integrasi tombol Google Maps & siap pasang di Bio IG",
      "Optimasi tampilan mobile super ringan di semua HP",
      "Sistem bayar setelah web jadi & siap dipublikasikan",
    ],
    ctaLabel: "Pilih Paket Custom Domain",
  },
  {
    id: "mini-erp",
    name: "Paket Custom Sistem / Mini-ERP",
    price: "Mulai Rp350.000+",
    period: "Sesuai Kebutuhan",
    description:
      "Solusi khusus untuk usaha berkembang atau instansi yang butuh alur pencatatan & sistem internal.",
    popular: false,
    accent: "cyan",
    features: [
      "Aplikasi kasir, manajemen stok, atau pembukuan keuangan",
      "Website profil instansi / desa dengan panel admin dinamis",
      "Alur fitur & laporan dirancang menyesuaikan bisnis Anda",
      "Konsultasi gratis & pembuatan purwarupa alur sistem",
      "Panduan penggunaan lengkap sampai tim Anda lancar memakai",
    ],
    ctaLabel: "Konsultasi Sistem Custom",
  },
];

const CATEGORIES = [
  "Semua",
  "Katalog & F&B",
  "Sistem & Mini-ERP",
  "Web Profil & AI",
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // State Form Konsultasi Interaktif
  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "Kafe / Kuliner",
    selectedPackage: "Paket Custom Domain (Rp150.000 - Aktif 1 Tahun)",
    notes: "",
  });
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [copied, setCopied] = useState(false);

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter proyek berdasarkan kategori aktif
  const filteredProjects =
    activeCategory === "Semua"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  // Handler memilih paket dari kartu harga dan scroll ke form konsultasi
  const handleSelectPackageFromPricing = (pkgName, pkgPrice) => {
    const packageValues = {
      "Paket Hemat Siap Pakai":
        "Paket Hemat Siap Pakai (Rp100.000 - Sekali Bayar)",
      "Paket Custom Domain": "Paket Custom Domain (Rp150.000 - Aktif 1 Tahun)",
      "Paket Custom Sistem / Mini-ERP":
        "Paket Custom Sistem / Mini-ERP (Mulai Rp350.000+)",
    };

    setFormData((prev) => ({
      ...prev,
      selectedPackage: packageValues[pkgName] || `${pkgName} (${pkgPrice})`,
    }));
    const consultSection = document.getElementById("konsultasi");
    if (consultSection) {
      consultSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handler generate ringkasan pesan konsultasi dan buka WhatsApp
  const handleGenerateConsultation = (e) => {
    e.preventDefault();
    const namaUsaha =
      formData.businessName.trim() || "[Nama Usaha Belum Diisi]";
    const catatan =
      formData.notes.trim() ||
      "Ingin konsultasi pembuatan katalog / sistem untuk usaha saya.";

    const formattedText = `Halo Kak Haikal (ThumbDigitalize), salam kenal! 👋

Saya tertarik konsultasi digitalisasi untuk usaha saya dengan detail berikut:
• Nama Usaha: ${namaUsaha}
• Jenis Usaha: ${formData.businessType}
• Pilihan Paket: ${formData.selectedPackage}
• Catatan Kebutuhan: ${catatan}

Mohon info langkah selanjutnya ya Kak. Terima kasih!`;

    setGeneratedMessage(formattedText);
    setCopied(false);

    const whatsappUrl = `https://wa.me/62882010515207?text=${encodeURIComponent(formattedText)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // Salin pesan ke clipboard
  const handleCopyMessage = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback jika clipboard API dibatasi di iframe
      const textArea = document.createElement("textarea");
      textArea.value = generatedMessage;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  // Buka client email dengan subject dan body terisi otomatis
  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      `Konsultasi Website UMKM - ${formData.businessName.trim() || "Klien Baru ThumbDigitalize"}`,
    );
    const body = encodeURIComponent(generatedMessage);
    window.open(
      `mailto:thumbdigitalize@gmail.com?subject=${subject}&body=${body}`,
      "_blank",
    );
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Dekorasi Latar Belakang Circuit & Grid Tech */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #06B6D4 1px, transparent 1px), linear-gradient(to bottom, #06B6D4 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px]" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#0B1120]/80 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/logo.PNG"
              alt="ThumbDigitalize Logo"
              className="w-9 h-9 object-contain rounded-lg transition-transform group-hover:scale-105"
            />

            <div>
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Thumb<span className="text-cyan-400">Digitalize</span>
              </span>
              <span className="hidden sm:block text-[11px] text-slate-400 tracking-wider uppercase">
                by Haikal Firmansyah
              </span>
            </div>
          </a>

          {/* Navigasi Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a
              href="#layanan"
              className="hover:text-cyan-400 transition-colors"
            >
              Layanan
            </a>
            <a
              href="#portofolio"
              className="hover:text-cyan-400 transition-colors"
            >
              Portofolio Proyek
            </a>
            <a href="#harga" className="hover:text-cyan-400 transition-colors">
              Paket Harga
            </a>
            <a
              href="#tentang"
              className="hover:text-cyan-400 transition-colors"
            >
              Tim & Founder
            </a>
            <a
              href="#konsultasi"
              className="px-4 py-2.5 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500 hover:text-slate-950 font-semibold transition-all"
            >
              Konsultasi Gratis
            </a>
          </nav>

          {/* Tombol Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2.5 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-200 hover:text-cyan-400"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Dropdown Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0F172A] border-b border-slate-800 px-4 pt-3 pb-5 space-y-2">
            <a
              href="#layanan"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800/80 hover:text-cyan-400 font-medium"
            >
              Layanan Utama
            </a>
            <a
              href="#portofolio"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800/80 hover:text-cyan-400 font-medium"
            >
              Portofolio Proyek
            </a>
            <a
              href="#harga"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800/80 hover:text-cyan-400 font-medium"
            >
              Paket Harga Transparan
            </a>
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800/80 hover:text-cyan-400 font-medium"
            >
              Tim & Founder
            </a>
            <a
              href="#konsultasi"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center mt-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold"
            >
              Konsultasi Gratis Sekarang
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="pt-14 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs sm:text-sm text-cyan-300 mb-6 shadow-lg shadow-cyan-500/5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Partner Digital UMKM Mojokerto, Bangkalan & Surabaya</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Digitalisasi UMKM{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-400">
                Tanpa Ribet & Tanpa Potongan Aplikasi
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Jasa pembuatan{" "}
              <strong className="text-white font-semibold">Web Katalog</strong>,{" "}
              <strong className="text-white font-semibold">
                Kalkulator Order WhatsApp
              </strong>
              ,{" "}
              <strong className="text-white font-semibold">
                Integrasi Google Maps
              </strong>
              , hingga{" "}
              <strong className="text-white font-semibold">
                Sistem Mini-ERP
              </strong>{" "}
              dengan harga ramah UMKM. Tanpa risiko di awal —{" "}
              <span className="text-amber-400 font-semibold underline decoration-amber-500/40 underline-offset-4">
                sistem bayar setelah jadi!
              </span>
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#portofolio"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all"
              >
                <span>Lihat Proyek Kami</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#konsultasi"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 hover:border-amber-400/50 font-semibold text-base flex items-center justify-center gap-2 transition-all"
              >
                <Zap className="w-5 h-5 text-amber-400" />
                <span>Konsultasi Gratis</span>
              </a>
            </div>

            {/* Trust Indicators / Value Bar */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
              {[
                {
                  icon: ShieldCheck,
                  label: "Bayar Setelah Jadi",
                  sub: "Tanpa DP berisiko di awal",
                },
                {
                  icon: Smartphone,
                  label: "100% Mobile Friendly",
                  sub: "Ringan dibuka dari Bio IG & WA",
                },
                {
                  icon: Terminal,
                  label: "0% Potongan Komisi",
                  sub: "Order masuk langsung ke WA Anda",
                },
                {
                  icon: Code2,
                  label: "Support Lokal Cepat",
                  sub: "Mojokerto, Bangkalan & Surabaya",
                },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-slate-800/90 text-left flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* LAYANAN UTAMA SECTION */}
        <section
          id="layanan"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Solusi Praktis Untuk Bisnis Anda
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
                Layanan Utama ThumbDigitalize
              </h2>
              <p className="mt-3 text-slate-400 text-sm sm:text-base">
                Dirancang khusus agar mudah digunakan pemilik usaha kuliner,
                kafe, bengkel, toko retail, hingga instansi tanpa perlu pusing
                urusan teknis server.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {SERVICES.map((service) => {
                const IconComp = service.icon;
                const isAmber = service.accent === "amber";
                return (
                  <div
                    key={service.id}
                    className="group relative rounded-2xl bg-slate-900/65 backdrop-blur-md border border-slate-800 hover:border-cyan-500/40 p-6 sm:p-8 transition-all duration-300 shadow-xl"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3.5 rounded-2xl shrink-0 border ${
                          isAmber
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                            : "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                        }`}
                      >
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.highlights.map((tag, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-slate-800/90 text-slate-300 border border-slate-700/80"
                            >
                              <CheckCircle2
                                className={`w-3.5 h-3.5 ${
                                  isAmber ? "text-amber-400" : "text-cyan-400"
                                }`}
                              />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PORTOFOLIO PROYEK SECTION */}
        <section
          id="portofolio"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70 bg-slate-950/40"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Karya & Purwarupa Teruji
                </span>
                <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
                  Proyek yang Pernah Dikerjakan
                </h2>
                <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl">
                  Klik pada kartu proyek untuk melihat detail fitur, teknologi
                  yang digunakan, serta tautan demo langsung.
                </p>
              </div>

              {/* Filter Kategori Interaktif */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25"
                          : "bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid Kartu Portofolio */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const ProjectIcon = project.icon;
                return (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className={`group cursor-pointer rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:${project.borderAccent} overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl`}
                  >
                    <div>
                      {/* Visual Header Card */}
                      <div
                        className={`h-40 bg-gradient-to-br ${project.gradient} p-5 border-b border-slate-800/80 flex flex-col justify-between relative overflow-hidden`}
                      >
                        {project.image && (
                          <>
                            <img
                              src={project.image}
                              alt={project.title}
                              loading="lazy"
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/45" />
                          </>
                        )}

                        <div className="flex items-center justify-between gap-2 relative z-10">
                          <span
                            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${project.badgeColor}`}
                          >
                            {project.category}
                          </span>
                          {project.liveUrl && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 backdrop-blur-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Live Demo
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 relative z-10">
                          <div className="p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-sm border border-slate-700/70 text-white">
                            <ProjectIcon className="w-5 h-5 text-cyan-400" />
                          </div>
                          <p className="text-xs font-medium text-slate-200 line-clamp-1 drop-shadow-sm">
                            {project.clientType}
                          </p>
                        </div>
                      </div>

                      {/* Konten Card */}
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>

                        {/* Tech Stack Tags */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tech.map((techItem, index) => (
                            <span
                              key={index}
                              className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-800/90 text-cyan-300 border border-slate-700/70"
                            >
                              {techItem}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Action Card */}
                    <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-xs font-semibold text-cyan-400 group-hover:underline flex items-center gap-1">
                        Detail Proyek
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500 text-slate-200 hover:text-slate-950 transition-colors"
                        >
                          <span>Kunjungi Web</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500 italic">
                          Sistem Internal
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PAKET HARGA TRANSPARAN SECTION */}
        <section
          id="harga"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Investasi Terjangkau Untuk UMKM
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
                Paket Harga Transparan
              </h2>
              <p className="mt-3 text-slate-400 text-sm sm:text-base">
                Tanpa biaya tersembunyi. Khusus paket katalog UMKM, Anda cukup
                kirim daftar menu & foto produk—pengerjaan dilakukan lebih dulu,
                bayar setelah hasilnya cocok.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {PRICING_PACKAGES.map((pkg) => {
                const isPopular = pkg.popular;
                return (
                  <div
                    key={pkg.id}
                    className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between backdrop-blur-md transition-all ${
                      isPopular
                        ? "bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/20 border-2 border-amber-400/70 shadow-2xl shadow-amber-500/10 lg:-translate-y-2"
                        : "bg-slate-900/65 border border-slate-800 hover:border-cyan-500/40 shadow-xl"
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider shadow-lg">
                        {pkg.badge}
                      </div>
                    )}

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {pkg.description}
                      </p>

                      <div className="mt-6 pb-6 border-b border-slate-800">
                        <span
                          className={`text-3xl sm:text-4xl font-extrabold ${
                            isPopular ? "text-amber-400" : "text-cyan-400"
                          }`}
                        >
                          {pkg.price}
                        </span>
                        <span className="block sm:inline sm:ml-2 text-xs font-medium text-slate-400 mt-1 sm:mt-0">
                          / {pkg.period}
                        </span>
                      </div>

                      <ul className="mt-6 space-y-3.5">
                        {pkg.features.map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm text-slate-200"
                          >
                            <CheckCircle2
                              className={`w-5 h-5 shrink-0 mt-0.5 ${
                                isPopular ? "text-amber-400" : "text-cyan-400"
                              }`}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleSelectPackageFromPricing(pkg.name, pkg.price)
                      }
                      className={`mt-8 w-full py-3.5 px-5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        isPopular
                          ? "bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 shadow-lg shadow-amber-500/20"
                          : "bg-slate-800 hover:bg-cyan-500 text-white hover:text-slate-950 border border-slate-700 hover:border-cyan-400"
                      }`}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TENTANG / ORANG DI BALIK THUMBDIGITALIZE */}
        <section
          id="tentang"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Di Balik Layar
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
                Siapa di Balik ThumbDigitalize?
              </h2>
              <p className="mt-3 text-slate-400 text-sm sm:text-base">
                Dikerjakan langsung oleh praktisi IT lokal yang paham kondisi
                lapangan UMKM—komunikasi santai, transparan, dan bertanggung
                jawab penuh dari desain sampai sistem siap dipakai.
              </p>
            </div>

            {/* Jajaran Inti: Founder/Owner & Lead Developer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mb-6">
              {/* Kartu Founder / Owner (Placeholder Foto & Nama) */}
              <div className="rounded-3xl bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-amber-950/30 border border-amber-500/30 p-7 sm:p-8 flex flex-col justify-between shadow-xl">
                <div>
                  <div className="flex items-center gap-4">
                    <div
                      aria-label="Foto Founder & Owner belum tersedia"
                      className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-600/20 border-2 border-dashed border-amber-400/50 text-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/10 shrink-0"
                    >
                      <User className="w-9 h-9" />
                    </div>
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 mb-1">
                        Founder & Owner
                      </span>
                      <h3 className="text-xl font-bold text-white">
                        Muhammad Hafif Al-Firdaus
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        Manajemen Tim & Operasional Proyek
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                    Bertanggung jawab memanajemen keseluruhan tim, mengoordinasi
                    alur kerja proyek dari tahap konsultasi hingga serah terima,
                    serta menjaga komunikasi dan kualitas layanan agar setiap
                    klien UMKM mendapat hasil terbaik.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap gap-2">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-amber-300 border border-slate-700/70">
                    Team Management
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-cyan-300 border border-slate-700/70">
                    Project Coordination
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-emerald-300 border border-slate-700/70">
                    Client Relations
                  </span>
                </div>
              </div>

              {/* Kartu Lead Developer */}
              <div className="rounded-3xl bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 p-7 sm:p-8 flex flex-col justify-between shadow-xl">
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src="/images/profile/foto-profile.png"
                      alt="Haikal Firmansyah — Lead Developer ThumbDigitalize"
                      className="w-20 h-20 rounded-full object-cover object-top border-2 border-cyan-400/50 shadow-lg shadow-cyan-500/20 shrink-0 bg-slate-800"
                    />
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 mb-1">
                        Lead Developer
                      </span>
                      <h3 className="text-xl font-bold text-white">
                        Haikal Firmansyah
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        Lead Developer & IT Operate
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                    Memimpin pengembangan teknis di ThumbDigitalize. Fokus
                    merancang web katalog cepat, kalkulator order WhatsApp,
                    sistem Mini-ERP, hingga integrasi AI yang praktis dipakai
                    pemilik usaha.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap gap-2">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-cyan-300 border border-slate-700/70">
                    Full-Stack Web
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-amber-300 border border-slate-700/70">
                    UMKM Digitalization
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/90 text-emerald-300 border border-slate-700/70">
                    AI & Automation
                  </span>
                </div>
              </div>
            </div>

            {/* Kartu Peran & Divisi Tim */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 p-6 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white">
                    UI/UX & Visual Produk
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Menata foto menu, hierarki harga, dan tampilan mobile-first
                    agar pengunjung langsung paham dan tertarik order.
                  </p>
                </div>
                <span className="mt-5 text-[11px] font-semibold text-cyan-400">
                  Divisi Desain & Katalog
                </span>
              </div>

              <div className="rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 p-6 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white">
                    Engineering & Sistem
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Membangun kalkulator order WhatsApp, web profil instansi,
                    hingga dashboard pembukuan & stok multi-toko.
                  </p>
                </div>
                <span className="mt-5 text-[11px] font-semibold text-amber-400">
                  Divisi Web & Mini-ERP
                </span>
              </div>

              <div className="rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 p-6 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white">
                    Pendampingan & Maps
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Setup Google Maps bisnis, panduan pakai untuk admin toko,
                    dan dukungan revisi hingga website benar-benar siap jalan.
                  </p>
                </div>
                <span className="mt-5 text-[11px] font-semibold text-emerald-400">
                  Support & Optimasi Lokal
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FORM KONSULTASI / PEMESANAN CEPAT INTERAKTIF */}
        <section
          id="konsultasi"
          className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70 bg-slate-950/50"
        >
          <div className="max-w-6xl mx-auto">
            <div className="rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-6 sm:p-10 lg:p-12 shadow-2xl">
              <div className="max-w-3xl mb-8">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Mulai Digitalisasi Sekarang
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                  Form Konsultasi & Pemesanan Cepat via WhatsApp
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300">
                  Isi detail singkat usaha Anda, lalu pesan akan langsung dibuka
                  di WhatsApp sebagai format konsultasi yang siap dikirim.
                </p>
              </div>

              <div className="grid grid-cols-1 items-start">
                {/* Form Input */}
                <form
                  onSubmit={handleGenerateConsultation}
                  className="w-full space-y-5"
                >
                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Nama Usaha / Instansi
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      required
                      placeholder="Contoh: Bakso Daging Sapi Dhemitra / Kedai Kopi Senja"
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          businessName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="businessType"
                        className="block text-sm font-medium text-slate-200 mb-1.5"
                      >
                        Jenis Usaha
                      </label>
                      <select
                        id="businessType"
                        value={formData.businessType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            businessType: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                      >
                        <option value="Kafe / Kuliner">Kafe / Kuliner</option>
                        <option value="Toko / Retail">Toko / Retail</option>
                        <option value="Bengkel / Jasa">Bengkel / Jasa</option>
                        <option value="Instansi / Desa">Instansi / Desa</option>
                      </select>
                    </div>

                    <div className="sm:col-span-8">
                      <label
                        htmlFor="selectedPackage"
                        className="block text-sm font-medium text-slate-200 mb-1.5"
                      >
                        Pilihan Paket
                      </label>
                      <select
                        id="selectedPackage"
                        value={formData.selectedPackage}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            selectedPackage: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                      >
                        <option value="Paket Hemat Siap Pakai (Rp100.000 - Sekali Bayar)">
                          Paket Hemat (Rp100.000)
                        </option>
                        <option value="Paket Custom Domain (Rp150.000 - Aktif 1 Tahun)">
                          Paket Custom Domain (Rp150.000)
                        </option>
                        <option value="Paket Custom Sistem / Mini-ERP (Mulai Rp350.000+)">
                          Paket Custom Sistem / Mini-ERP
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-sm font-medium text-slate-200 mb-1.5"
                    >
                      Catatan Kebutuhan (Opsional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Contoh: Belum punya Google Maps, punya sekitar 15 menu makanan & minuman, butuh kalkulator order WA."
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Konsultasi via WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-slate-800/90 bg-[#070B14] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Kolom 1: Identitas */}
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.PNG"
                alt="ThumbDigitalize Logo"
                className="w-9 h-9 object-contain rounded-lg transition-transform group-hover:scale-105"
              />
              <span className="text-lg font-bold text-white">
                Thumb<span className="text-cyan-400">Digitalize</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              Agensi IT freelance oleh{" "}
              <strong className="text-slate-200">Haikal Firmansyah</strong>.
              Membantu UMKM naik kelas lewat katalog digital, optimasi Google
              Maps, dan sistem operasional berbasis web.
            </p>
          </div>

          {/* Kolom 2: Wilayah Layanan */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Wilayah Layanan
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mojokerto (Kota & Kabupaten)</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Bangkalan, Madura & Sekitarnya</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Surabaya & Layanan Remote Seluruh Indonesia</span>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Kontak & Tautan */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Kontak & Portofolio Resmi
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="https://wa.me/62882010515207?text=Halo%20Kak%20Haikal%20(ThumbDigitalize)%2C%20saya%20ingin%20konsultasi%20layanan%20digitalisasi%20UMKM."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp: +62 882-0105-15207</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/thumbdigitalize"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-amber-400" />
                  <span>Instagram: @thumdigitalize</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:thumbdigitalize@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>thumbdigitalize@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://thumbdigitalize.edgeone.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
                >
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span>thumbdigitalize.edgeone.dev</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} ThumbDigitalize by Haikal Firmansyah.
            All rights reserved.
          </p>
          <p>
            Solusi Web Katalog, Google Maps & Sistem UMKM Tanpa Potongan
            Aplikasi.
          </p>
        </div>
      </footer>

      {/* MODAL PREVIEW DETAIL PROYEK */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#0F172A] border border-slate-700/90 shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Header Modal */}
            <div
              className={`p-6 sm:p-7 bg-gradient-to-br ${selectedProject.gradient} border-b border-slate-800 flex items-start justify-between gap-4 relative overflow-hidden`}
            >
              {selectedProject.image && (
                <>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-slate-950/55" />
                </>
              )}

              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-sm ${selectedProject.badgeColor}`}
                  >
                    {selectedProject.category}
                  </span>
                  <span className="text-xs text-slate-200 font-medium drop-shadow-sm">
                    • {selectedProject.clientType}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-sm">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup Modal"
                className="relative z-10 p-2 rounded-xl bg-slate-950/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 backdrop-blur-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Modal */}
            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                  Deskripsi & Solusi Proyek
                </h4>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedProject.fullDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                  Fitur Utama yang Dibangun
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 text-cyan-300 border border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Modal */}
            <div className="px-6 py-4 bg-slate-950/70 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const title = selectedProject.title;
                  setSelectedProject(null);
                  setFormData((prev) => ({
                    ...prev,
                    notes: `Saya tertarik membuat sistem/web seperti proyek "${title}".`,
                  }));
                  const el = document.getElementById("konsultasi");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Pesan Model Seperti Ini
              </button>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-sm font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <span>Buka Live Preview</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOMBOL FLOATING WHATSAPP CONTACT PERSON */}
      <a
        href="https://wa.me/62882010515207?text=Halo%20Kak%20Haikal%20(ThumbDigitalize)%2C%20saya%20ingin%20konsultasi%20layanan%20digitalisasi%20UMKM."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Contact Person"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/30 transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Chat WhatsApp</span>
      </a>
    </div>
  );
}
