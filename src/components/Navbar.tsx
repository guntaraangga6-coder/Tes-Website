import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calculator,
  ChevronDown,
  FileCheck2,
  FileSignature,
  Globe,
  Megaphone,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Stamp,
  X,
  XCircle,
} from 'lucide-react';
import { BRAND_IMAGES, ECOSYSTEM_UNITS } from '../data/easylegalData';
import { NavigationOptions, PageRoute } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

type MegaMenuType = 'layanan' | 'legal' | 'tentang' | null;

const SERVICE_MENU_ITEMS: {
  icon: React.ElementType;
  title: string;
  desc: string;
  serviceValue: string;
  targetPage: PageRoute;
  targetAnchor?: string;
}[] = [
  {
    icon: Building2,
    title: 'Pendirian Legalitas',
    desc: 'Pendirian PT, CV, Yayasan, PMA, dan badan usaha resmi',
    serviceValue: 'PT-Standar',
    targetPage: 'pendirian-pt',
  },
  {
    icon: FileCheck2,
    title: 'Perizinan Usaha & Pelaporan',
    desc: 'Pengurusan NIB OSS RBA, izin usaha, dan pelaporan LKPM',
    serviceValue: 'OSS-RBA',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
  {
    icon: FileSignature,
    title: 'Dokumen Perjanjian',
    desc: 'Pembuatan & review kontrak bisnis, NDA, dan perjanjian',
    serviceValue: 'Lainnya',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
  {
    icon: XCircle,
    title: 'Pembubaran',
    desc: 'Penutupan perusahaan secara resmi dan sesuai hukum',
    serviceValue: 'Lainnya',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
  {
    icon: ShieldCheck,
    title: 'Sertifikasi ISO & PSE',
    desc: 'Sertifikasi standar mutu ISO dan pendaftaran PSE Kominfo',
    serviceValue: 'ISO-PSE',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
  {
    icon: Megaphone,
    title: 'Press Release',
    desc: 'Publikasi berita resmi perusahaan ke media nasional',
    serviceValue: 'Lainnya',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
  {
    icon: Stamp,
    title: 'Daftar Merek & HAKI',
    desc: 'Perlindungan merek dagang, paten, dan hak cipta DJKI',
    serviceValue: 'Merek-HKI',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
  {
    icon: Globe,
    title: 'Layanan Imigrasi',
    desc: 'Pengurusan KITAS kerja/investor dan visa bisnis',
    serviceValue: 'PT-PMA',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
  {
    icon: Calculator,
    title: 'Pajak & Keuangan',
    desc: 'Layanan konsultasi perpajakan, SPT, dan pembukuan',
    serviceValue: 'Lainnya',
    targetPage: 'home',
    targetAnchor: 'layanan-kami',
  },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MegaMenuType>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = (menu: Exclude<MegaMenuType, null>) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const handleLinkClick = (page: PageRoute, options?: NavigationOptions) => {
    setActiveMenu(null);
    setMobileOpen(false);
    onNavigate(page, options);
  };

  const linkTextClass = isScrolled
    ? 'text-slate-700 hover:text-brand'
    : 'text-white/90 hover:text-red-300';

  return (
    <header
      ref={headerRef}
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-md'
          : 'bg-transparent border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 group focus:outline-none cursor-pointer"
          aria-label="Kembali ke Beranda EasyLegal"
        >
          <div
            className={`px-2.5 py-1.5 rounded-lg transition duration-300 ${
              isScrolled ? 'bg-transparent' : 'bg-white/92 shadow-sm'
            }`}
          >
            <ImageWithFallback
              src={BRAND_IMAGES.logoColor}
              alt="Logo EasyLegal"
              className="h-7 sm:h-8 w-auto object-contain"
              fallbackText="EasyLegal.id"
              loading="eager"
            />
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`transition cursor-pointer ${
              currentPage === 'home' && !activeMenu
                ? isScrolled
                  ? 'text-brand font-bold'
                  : 'text-white font-bold underline underline-offset-8 decoration-red-400'
                : linkTextClass
            }`}
          >
            Home
          </button>

          <button
            type="button"
            aria-expanded={activeMenu === 'layanan'}
            onClick={() => toggleMenu('layanan')}
            className={`inline-flex items-center gap-1.5 transition focus:outline-none cursor-pointer ${
              activeMenu === 'layanan' || currentPage === 'pendirian-pt'
                ? isScrolled
                  ? 'text-brand font-bold'
                  : 'text-red-300 font-bold'
                : linkTextClass
            }`}
          >
            <span>Layanan</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                activeMenu === 'layanan' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            aria-expanded={activeMenu === 'legal'}
            onClick={() => toggleMenu('legal')}
            className={`inline-flex items-center gap-1.5 transition focus:outline-none cursor-pointer ${
              activeMenu === 'legal'
                ? isScrolled
                  ? 'text-brand font-bold'
                  : 'text-red-300 font-bold'
                : linkTextClass
            }`}
          >
            <span>Legal</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                activeMenu === 'legal' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            aria-expanded={activeMenu === 'tentang'}
            onClick={() => toggleMenu('tentang')}
            className={`inline-flex items-center gap-1.5 transition focus:outline-none cursor-pointer ${
              activeMenu === 'tentang' ||
              currentPage === 'tentang-kami' ||
              currentPage === 'hubungi-kami'
                ? isScrolled
                  ? 'text-brand font-bold'
                  : 'text-red-300 font-bold'
                : linkTextClass
            }`}
          >
            <span>Tentang kami</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                activeMenu === 'tentang' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('edukasi')}
            className={`transition cursor-pointer ${
              currentPage === 'edukasi' || currentPage === 'artikel-detail'
                ? isScrolled
                  ? 'text-brand font-bold'
                  : 'text-white font-bold underline underline-offset-8 decoration-red-400'
                : linkTextClass
            }`}
          >
            Edukasi
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('affiliate')}
            className={`transition cursor-pointer ${
              currentPage === 'affiliate'
                ? isScrolled
                  ? 'text-brand font-bold'
                  : 'text-white font-bold underline underline-offset-8 decoration-red-400'
                : linkTextClass
            }`}
          >
            Affiliate
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick(currentPage, { anchorId: 'konsultasi' })}
            className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-lg shadow-sm transition active:scale-95 cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Konsultasi Gratis</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-lg border transition cursor-pointer ${
              isScrolled
                ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
            aria-label="Buka Menu Navigasi"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mega Menu: Layanan */}
      {activeMenu === 'layanan' && (
        <div className="hidden lg:block absolute top-full left-0 right-0 z-50 pt-2">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-6 lg:p-8 text-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                {SERVICE_MENU_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() =>
                        handleLinkClick(item.targetPage, {
                          anchorId: item.targetAnchor,
                          selectedService: item.serviceValue,
                        })
                      }
                      className="group text-left flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-light/70 transition cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-brand group-hover:text-white transition">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-brand transition">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-slate-500 leading-snug">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-slate-100 pt-5 mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
                    BRAND &amp; UNIT EKOSISTEM
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Ekosistem terintegrasi via EasyCorp
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                  {ECOSYSTEM_UNITS.map((unit) => (
                    <button
                      key={unit.name}
                      type="button"
                      onClick={() => handleLinkClick('home', { anchorId: unit.target })}
                      className="group text-left flex items-start gap-2.5 p-2 rounded-xl hover:bg-brand-light/70 transition cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 p-1 flex items-center justify-center flex-shrink-0 mt-0.5 overflow-hidden">
                        <ImageWithFallback
                          src={unit.logo}
                          alt={`Logo ${unit.name}`}
                          className="w-full h-full object-contain"
                          fallbackText={unit.name}
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-brand transition">
                          {unit.name}
                        </div>
                        <div className="text-[11px] text-slate-500 leading-snug">{unit.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mega Menu: Legal */}
      {activeMenu === 'legal' && (
        <div className="hidden lg:block absolute top-full left-0 right-0 z-50 pt-2">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-6 lg:p-8 text-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
                <div className="text-xs font-semibold text-slate-700">
                  <span className="font-extrabold uppercase tracking-wider text-slate-400 mr-1.5">
                    LEGAL TOOLS
                  </span>
                  <span>· Gratis · Tanpa daftar · Langsung jalan di sini</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleLinkClick('home', { anchorId: 'tracking' })}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline cursor-pointer"
                >
                  <span>Lihat cara kerjanya</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleLinkClick('home', { anchorId: 'tracking', toolTab: 'pt' })
                    }
                    className="group text-left bg-white rounded-xl border border-slate-200/90 p-4 hover:border-brand/40 shadow-soft shadow-card-hover transition flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-extrabold text-brand">01</span>
                        <span className="bg-brand text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                          PT Abadi Bersama Sejahtera
                        </span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-brand transition">
                        Cek Nama PT
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Pengecekan aturan PP 43/2011 &amp; database Ditjen AHU
                      </div>
                    </div>
                    <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3 mt-3">
                      <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded">
                        AHU + AI
                      </span>
                      <div className="text-xs font-bold text-emerald-700 mt-1.5">
                        Tersedia (Skor 95%)
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Nama belum terdaftar di pangkalan data AHU
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleLinkClick('home', { anchorId: 'tracking', toolTab: 'merek' })
                    }
                    className="group text-left bg-white rounded-xl border border-slate-200/90 p-4 hover:border-brand/40 shadow-soft shadow-card-hover transition flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-extrabold text-brand">02</span>
                        <span className="bg-brand text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                          Merek: Kopiku Mantap
                        </span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-brand transition">
                        Cek Nama Merek
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Deteksi potensi sanggahan di database DJKI HKI
                      </div>
                    </div>
                    <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3 mt-3">
                      <span className="inline-block bg-red-50 text-brand border border-red-200 text-[10px] font-bold px-2 py-0.5 rounded">
                        DJKI + AI
                      </span>
                      <div className="text-xs font-bold text-slate-900 mt-1.5">
                        Peluang Diterima Tinggi
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Bebas benturan merek di kelas target
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleLinkClick('home', { anchorId: 'tracking', toolTab: 'kbli' })
                    }
                    className="group text-left bg-white rounded-xl border border-slate-200/90 p-4 hover:border-brand/40 shadow-soft shadow-card-hover transition flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-extrabold text-brand">03</span>
                        <span className="bg-brand text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                          Usahaku: Kafe &amp; Roastery
                        </span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-brand transition">
                        Cek KBLI 2025
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Rekomendasi kode izin usaha AI &amp; katalog resmi OSS
                      </div>
                    </div>
                    <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3 mt-3">
                      <span className="inline-block bg-red-50 text-brand border border-red-200 text-[10px] font-bold px-2 py-0.5 rounded">
                        AI PINTAR
                      </span>
                      <div className="text-xs font-bold text-slate-900 mt-1.5">56303 &amp; 47221</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Kode izin operasional &amp; penjualan terpetakan
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleLinkClick('home', { anchorId: 'tracking', toolTab: 'pajak' })
                    }
                    className="group text-left bg-white rounded-xl border border-slate-200/90 p-4 hover:border-brand/40 shadow-soft shadow-card-hover transition flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-extrabold text-brand">04</span>
                        <span className="bg-brand text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                          Tahap: Bisnis Bertumbuh
                        </span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-brand transition">
                        Kalkulator Pajak &amp; Corner
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        Estimasi PPh Final UMKM 0,5% &amp; kesiapan izin usaha
                      </div>
                    </div>
                    <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3 mt-3">
                      <span className="inline-block bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded">
                        ASSESSMENT
                      </span>
                      <div className="text-xs font-bold text-slate-900 mt-1.5">
                        Skor Kesiapan 85%
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Rekomendasi langkah legalitas berikutnya
                      </div>
                    </div>
                  </button>
                </div>

                {/* Featured Red Card */}
                <div className="lg:col-span-4 bg-brand rounded-2xl p-6 text-white flex flex-col justify-between shadow-lg">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>LEGAL AI</span>
                    </div>
                    <h3 className="text-xl font-extrabold leading-snug mt-3">
                      #1 platform tools legalitas bisnis terlengkap.
                    </h3>
                    <p className="text-xs text-white/85 leading-relaxed mt-3">
                      Cek nama PT di AHU, merek di DJKI, kode KBLI 2025, hingga estimasi pajak
                      gratis. Didampingi konsultan legal resmi.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('home', { anchorId: 'konsultasi' })}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-brand font-bold text-xs py-3 px-4 rounded-xl shadow-sm transition cursor-pointer"
                  >
                    <span>Konsultasi Gratis</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mega Menu: Tentang Kami */}
      {activeMenu === 'tentang' && (
        <div className="hidden lg:block absolute top-full left-0 right-0 z-50 pt-2">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-6 lg:p-8 text-slate-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2">
                <button
                  type="button"
                  onClick={() => handleLinkClick('tentang-kami')}
                  className="group text-left flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-light/70 transition cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-brand group-hover:text-white transition">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-brand transition">
                      Tentang EasyLegal
                    </div>
                    <div className="text-[11px] text-slate-500 leading-snug">
                      Profil perusahaan &amp; tim ahli hukum EasyLegal
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleLinkClick('hubungi-kami')}
                  className="group text-left flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-light/70 transition cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-brand group-hover:text-white transition">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-brand transition">
                      Informasi Kontak
                    </div>
                    <div className="text-[11px] text-slate-500 leading-snug">
                      Alamat kantor cabang &amp; layanan pelanggan
                    </div>
                  </div>
                </button>

                <a
                  href="https://wa.me/62817770048?text=Halo%20EasyLegal%2C%20saya%20ingin%20mendiskusikan%20kerja%20sama."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-light/70 transition"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-brand group-hover:text-white transition">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-brand transition">
                      Kerja sama
                    </div>
                    <div className="text-[11px] text-slate-500 leading-snug">
                      Konsultasi kemitraan korporasi via WhatsApp
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleLinkClick('affiliate')}
                  className="group text-left flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-light/70 transition cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-brand group-hover:text-white transition">
                    <Megaphone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-brand transition">
                      Affiliate 2026
                    </div>
                    <div className="text-[11px] text-slate-500 leading-snug">
                      Program kemitraan &amp; komisi hingga 10%
                    </div>
                  </div>
                </button>
              </div>

              <div className="border-t border-slate-100 pt-5 mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
                    BRAND &amp; UNIT EKOSISTEM
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Ekosistem terintegrasi via EasyCorp
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                  {ECOSYSTEM_UNITS.map((unit) => (
                    <button
                      key={unit.name}
                      type="button"
                      onClick={() => handleLinkClick('home', { anchorId: unit.target })}
                      className="group text-left flex items-start gap-2.5 p-2 rounded-xl hover:bg-brand-light/70 transition cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 p-1 flex items-center justify-center flex-shrink-0 mt-0.5 overflow-hidden">
                        <ImageWithFallback
                          src={unit.logo}
                          alt={`Logo ${unit.name}`}
                          className="w-full h-full object-contain"
                          fallbackText={unit.name}
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-brand transition">
                          {unit.name}
                        </div>
                        <div className="text-[11px] text-slate-500 leading-snug">{unit.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-2 text-sm font-semibold text-slate-800">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('pendirian-pt')}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              Pendirian Legalitas (Layanan PT)
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { anchorId: 'layanan-kami' })}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              Semua Layanan Bisnis
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { anchorId: 'tracking' })}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              AI Legal Tools (Cek Merek, PT, KBLI)
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('tentang-kami')}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              Tentang Kami
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('hubungi-kami')}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              Informasi Kontak
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('edukasi')}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              Edukasi Hukum &amp; Artikel
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('affiliate')}
              className="text-left py-2 px-3 rounded-lg hover:bg-brand-light hover:text-brand transition cursor-pointer"
            >
              Program Affiliate 2026
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
