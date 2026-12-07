import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeDollarSign,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  MessageCircle,
  Send,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { ArticlesPreviewSection } from '../components/ArticlesPreviewSection';
import { ConsultationSection } from '../components/ConsultationSection';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LegalToolsSection } from '../components/LegalToolsSection';
import { LogosStripSection } from '../components/LogosStripSection';
import { OfficesSection } from '../components/OfficesSection';
import { PrioritasBanner } from '../components/PrioritasBanner';
import { PromoSection } from '../components/PromoSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { BRAND_IMAGES, PT_FAQS, PT_PACKAGES } from '../data/easylegalData';
import { LegalToolTab, NavigationOptions, PageRoute } from '../types';

interface PendirianPTPageProps {
  activeToolTab: LegalToolTab;
  onToolTabChange: (tab: LegalToolTab) => void;
  preselectedService: string;
  onSelectService: (serviceValue: string) => void;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export const PendirianPTPage: React.FC<PendirianPTPageProps> = ({
  activeToolTab,
  onToolTabChange,
  preselectedService,
  onSelectService,
  onNavigate,
}) => {
  const [expandedPackages, setExpandedPackages] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const togglePackage = (id: string) => {
    setExpandedPackages((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToConsult = (serviceValue: string) => {
    onSelectService(serviceValue);
    const el = document.getElementById('konsultasi');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-900 pt-32 pb-16 lg:pt-36 lg:pb-24 border-b border-slate-100 overflow-hidden">
        <ImageWithFallback
          src={BRAND_IMAGES.heroPtBuilding}
          alt="Modern corporate building"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:col-span-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border bg-white/15 text-white border-white/25 backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Jasa Pendirian PT Terpercaya &amp; Resmi Kemenkumham RI</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                Jasa Pendirian PT Cepat, Mudah &amp; 100% Legal Resmi Kemenkumham
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-2xl font-normal text-slate-100">
                Mulai bisnis impian Anda dengan legalitas badan usaha PT terpercaya dan amanah.{' '}
                <br className="hidden sm:inline" />
                Proses kilat didampingi tim notaris rekanan resmi berpengalaman.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollToConsult('PT-Standar')}
                  className="inline-flex justify-center items-center gap-2.5 bg-brand hover:bg-brand-hover text-white font-bold text-base px-7 py-3.5 rounded-xl shadow-lg shadow-brand/20 transition cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Konsultasi Pendirian PT</span>
                </button>
                <a
                  href="#paket-pt"
                  className="inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-base px-6 py-3.5 rounded-xl border border-white/25 backdrop-blur-sm transition"
                >
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Cek Biaya Paket PT</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Garansi Resmi AHU</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Selesai 3–5 Hari Kerja</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-200" />
                  <span>Notaris Rekanan Resmi</span>
                </div>
              </div>

              <div className="pt-2 inline-flex">
                <ImageWithFallback
                  src={BRAND_IMAGES.accreditationHero}
                  alt="Terdaftar resmi di PSE Kominfo, ISO 9001:2015, ISO 27001:2022"
                  className="h-10 sm:h-11 w-auto max-w-full object-contain bg-white/95 px-3 py-1 rounded-lg"
                  fallbackText="Terdaftar PSE Kominfo · ISO 9001 · ISO 27001"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Stats Strip */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-8 -mt-8 sm:-mt-10 mb-6">
        <div className="rounded-2xl shadow-xl border py-6 px-4 sm:px-8 bg-[#990202] border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x text-center divide-white/20">
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                13.000+
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Bisnis Terlayani
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                100%
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Resmi Kemenkumham RI
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                4.9
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Rating Google (700+ Ulasan)
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                3
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Kantor Cabang Fisik
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mengapa Memilih EasyLegal (4-Card Strip) */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-t border-slate-200/80" id="layanan-kami">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-1.5">
              Mengapa Memilih EasyLegal?
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2.5 leading-relaxed">
              Layanan legalitas modern yang praktis, transparan, dan terpercaya untuk mendukung
              percepatan bisnis Anda di seluruh Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200 flex flex-col justify-start">
              <div className="w-12 h-12 rounded-xl border border-red-100 flex items-center justify-center mb-6 shrink-0 bg-[#990202] text-white">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2.5 leading-snug">
                Praktis, Fleksibel &amp; Cepat
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Selesaikan semua urusan legalitas dari mana saja tanpa perlu mondar-mandir.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200 flex flex-col justify-start">
              <div className="w-12 h-12 rounded-xl border border-red-100 flex items-center justify-center mb-6 shrink-0 bg-[#990202] text-white">
                <BadgeDollarSign className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2.5 leading-snug">
                Biaya Hemat &amp; Transparan
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tidak ada biaya tersembunyi. Semua biaya yang Anda bayarkan sudah termasuk biaya
                resmi pemerintah.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200 flex flex-col justify-start">
              <div className="w-12 h-12 rounded-xl border border-red-100 flex items-center justify-center mb-6 shrink-0 bg-[#990202] text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2.5 leading-snug">
                Keamanan Data Terjamin
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kerahasiaan data perusahaan Anda adalah prioritas utama kami dengan sistem yang
                sangat aman.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200 flex flex-col justify-start">
              <div className="w-12 h-12 rounded-xl border border-red-100 flex items-center justify-center mb-6 shrink-0 bg-[#990202] text-white">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2.5 leading-snug">
                Gratis Konsultasi Legal
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tim ahli kami siap memberikan panduan hukum terbaik tanpa biaya tambahan untuk
                klien.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PT Packages + Bundling + Shopee */}
      <section
        className="bg-slate-50 border-t border-b border-slate-200/80 py-14 sm:py-16"
        id="paket-pt"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12" id="layanan">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-brand uppercase tracking-wider block mb-1">
              PAKET &amp; BIAYA RESMI EASYLEGAL
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Pilihan Paket Pendirian PT Sesuai Kebutuhan Anda
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2.5 leading-relaxed">
              Pricelist resmi pendirian PT (Modal Dasar Maksimal Rp 1 Milyar). Tanpa biaya
              tersembunyi, 100% legal &amp; terdaftar Ditjen AHU.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-8">
            {PT_PACKAGES.map((pkg) => {
              const isExpanded = Boolean(expandedPackages[pkg.id]);
              return (
                <div
                  key={pkg.id}
                  className={`bg-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition duration-200 relative ${
                    pkg.recommended
                      ? 'border-2 border-brand shadow-xl hover:-translate-y-1'
                      : 'border border-slate-200 shadow-soft hover:shadow-card-hover'
                  }`}
                >
                  {pkg.recommended && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand text-white text-[11px] font-extrabold px-4 py-0.5 rounded-full shadow-md uppercase tracking-wide whitespace-nowrap">
                      BEST SELLER / REKOMENDASI
                    </div>
                  )}

                  <div className="space-y-5">
                    <div>
                      <div
                        className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full mb-3 ${
                          pkg.badgeVariant === 'brand'
                            ? 'text-brand bg-brand-light'
                            : pkg.badgeVariant === 'amber'
                            ? 'text-amber-700 bg-amber-500/10'
                            : 'text-slate-600 bg-slate-100'
                        }`}
                      >
                        {pkg.badge}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{pkg.name}</h3>
                      <p className="text-xs text-slate-500">{pkg.tagline}</p>
                    </div>

                    <div className="pt-2 pb-2 border-y border-slate-100">
                      <div className="text-xs text-slate-400 line-through">{pkg.originalPrice}</div>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-3xl font-extrabold text-brand tracking-tight">
                          {pkg.price}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium mt-1">
                        (Tanpa tambahan biaya apapun)
                      </div>

                      <div
                        className={`mt-3 flex flex-col gap-1.5 p-2.5 rounded-xl text-xs text-slate-700 ${
                          pkg.recommended ? 'bg-red-50/50' : 'bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-semibold text-brand">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Lama Proses:</span>
                        </div>
                        <div className="pl-4 text-[11px] text-slate-600 space-y-0.5">
                          <div>
                            • Dokumen Pendirian:{' '}
                            <strong className="text-slate-800">{pkg.processPendirian}</strong>
                          </div>
                          <div>
                            • Dokumen Lainnya:{' '}
                            <strong className="text-slate-800">{pkg.processLainnya}</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 text-xs">
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <div className="font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand" />
                          <span>Fasilitas:</span>
                        </div>
                        <div className="text-slate-600 space-y-1 pl-4">
                          {pkg.facilities.map((f) => (
                            <div key={f}>• {f}</div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="font-bold text-slate-800 mb-2">Dokumen Pendirian:</div>
                        <ul className="space-y-1.5 text-slate-600 pl-1">
                          {pkg.pendirianDocs.map((doc) => (
                            <li key={doc} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2 border-t border-dashed border-slate-200">
                        <button
                          type="button"
                          onClick={() => togglePackage(pkg.id)}
                          className="text-emerald-600 font-semibold text-sm flex items-center gap-1.5 hover:text-emerald-700 transition-colors py-1 cursor-pointer focus:outline-none"
                        >
                          <span>{isExpanded ? 'Tutup Detail' : 'Lihat Detail'}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="space-y-4 pt-3">
                            <div>
                              <div className="font-bold text-slate-800 mb-2">
                                Dokumen Lainnya:
                              </div>
                              <ul className="space-y-1.5 text-slate-600 pl-1">
                                {pkg.otherDocs.map((doc) => (
                                  <li key={doc} className="flex items-start gap-2">
                                    <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                                    <span>{doc}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div
                              className={`p-3.5 rounded-xl border ${
                                pkg.id === 'express'
                                  ? 'bg-amber-500/10 border-amber-600/50'
                                  : 'bg-red-50/70 border-red-200/80'
                              }`}
                            >
                              <div className="font-bold text-brand mb-2 flex items-center gap-1.5">
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                                <span>
                                  {pkg.id === 'express'
                                    ? 'Bonus Maksimal (Double Gold):'
                                    : pkg.id === 'complete'
                                    ? 'Bonus Spesial Terlengkap:'
                                    : 'Bonus Spesial:'}
                                </span>
                              </div>
                              <ul className="space-y-1.5 text-slate-700">
                                {pkg.bonuses.map((b) => (
                                  <li key={b.text} className="flex items-start gap-2">
                                    <Check className="w-3.5 h-3.5 text-brand mt-0.5 shrink-0" />
                                    <span
                                      className={b.highlight ? 'font-semibold text-slate-900' : ''}
                                    >
                                      {b.text}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToConsult(
                        pkg.id === 'basic'
                          ? 'PT-Basic'
                          : pkg.id === 'express'
                          ? 'PT-Express'
                          : 'PT-Standar'
                      )
                    }
                    className={`mt-8 w-full inline-flex justify-center items-center gap-2 text-xs font-bold py-3 px-4 rounded-xl transition duration-200 cursor-pointer ${
                      pkg.recommended
                        ? 'bg-brand hover:bg-brand-hover text-white shadow-md'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bundling Highlight Card */}
          <div className="rounded-2xl border border-brand/20 bg-gradient-to-r from-red-50 via-white to-red-50 p-6 sm:p-8 lg:p-10 shadow-lg overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4 text-left">
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-brand bg-brand-light border border-brand/30 px-3 py-1 rounded-full">
                    PENAWARAN SPESIAL BUNDLING
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 leading-snug">
                  Dapatkan Penawaran Harga Menarik Khusus Paket Bundling Usaha
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Solusi hemat all-in-one: Gabungkan pendirian legalitas PT dengan fasilitas Virtual
                  Office resmi, identitas visual branding, serta asistensi pajak dan kepatuhan
                  hukum dengan penawaran harga terbaik.
                </p>
                <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToConsult('PT-VO')}
                    className="inline-flex items-center justify-center gap-2.5 bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl shadow-md transition duration-200 active:scale-95 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Dapatkan Promo Bundling Sekarang</span>
                  </button>
                  <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Konsultasi Gratis via WhatsApp • Respon Cepat
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md h-56 sm:h-64 lg:h-72">
                  <ImageWithFallback
                    src={BRAND_IMAGES.bundlingBuilding}
                    alt="Gedung Perkantoran & Fasilitas Bisnis Bundling EasyLegal"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-brand text-white text-[10px] sm:text-xs font-extrabold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                    Hemat Hingga 40%
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm p-3 rounded-xl border border-white/40 shadow-sm">
                    <div className="text-xs font-bold text-slate-900 leading-tight">
                      All-in-One Solution
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      Legalitas Resmi + Alamat Kantor + Identitas Usaha
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Marketplace Shopee Strip */}
          <div className="mt-4 p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <h4 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
                  Transaksi Aman Via Marketplace
                </h4>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 40 40" fill="none">
                    <path
                      d="M13.5 12C13.5 8.41015 16.4101 5.5 20 5.5C23.5899 5.5 26.5 8.41015 26.5 12"
                      stroke="#EE4D2D"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6.5 12.5C6.5 11.6716 7.17157 11 8 11H32C32.8284 11 33.5 11.6716 33.5 12.5L35.2 33.5C35.335 35.168 34.018 36.5 32.345 36.5H7.655C5.982 36.5 4.665 35.168 4.8 33.5L6.5 12.5Z"
                      fill="#EE4D2D"
                    />
                    <text
                      x="20"
                      y="29.5"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="17"
                      fontWeight="700"
                    >
                      S
                    </text>
                  </svg>
                  <span className="text-xs sm:text-sm font-bold tracking-tight text-[#EE4D2D]">
                    Shopee
                  </span>
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Masih ragu bertransaksi online? Tenang, layanan pendirian perusahaan, perizinan
                usaha, dan pendaftaran HAKI kami tersedia di marketplace{' '}
                <strong className="text-slate-900 font-bold">(Shopee)</strong> dengan jaminan
                transaksi yang aman dan terpercaya.
              </p>
            </div>
            <a
              href="https://shopee.co.id"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm transition duration-200 hover:brightness-105 bg-[#EE4D2D]"
            >
              <span>Konsultasi</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* 4 Simple Documents & 3-5 Days Timeline */}
      <section className="py-16 bg-white border-b border-slate-200/80" id="syarat-dan-alur">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-brand uppercase tracking-wider block">
              SYARAT MUDAH &amp; PRAKTIS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Hanya Butuh 4 Dokumen Sederhana untuk Mendirikan PT
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
              Tidak perlu ribet mondar-mandir antre fotokopi. Persiapkan berkas berikut dari rumah
              Anda.
            </p>
            <div className="inline-flex items-center gap-2 mt-4 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-light text-brand border border-brand/20">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>
                Semua berkas cukup kirim foto/scan via WhatsApp, tanpa perlu datang ke kantor!
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                num: '01',
                title: 'KTP & NPWP Pengurus',
                desc: 'Foto / scan e-KTP & NPWP para pemegang saham serta jajaran Direktur & Komisaris yang masih aktif.',
              },
              {
                num: '02',
                title: '3 Opsi Nama PT',
                desc: 'Siapkan minimal 3 pilihan nama PT yang terdiri dari minimal 3 kata bahasa Indonesia (bebas dicek oleh tim AI kami).',
              },
              {
                num: '03',
                title: 'Bidang Usaha (KBLI)',
                desc: 'Rencana kegiatan usaha dan nominal modal dasar. Tim hukum kami siap merekomendasikan KBLI 2025 yang sesuai.',
              },
              {
                num: '04',
                title: 'Alamat Domisili PT',
                desc: 'Alamat gedung perkantoran atau gunakan fasilitas Virtual Office resmi EasyLegal yang sudah lolos zonasi komersial.',
              },
            ].map((doc) => (
              <div
                key={doc.num}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:border-brand/40 transition duration-200 flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm mb-4 bg-[#990202] text-white">
                  {doc.num}
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">{doc.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{doc.desc}</p>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="bg-slate-50/70 rounded-3xl p-8 sm:p-10 border border-slate-200/80">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold text-brand uppercase tracking-wider block">
                TRANSPARAN &amp; TERUKUR
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Alur Proses Kilat &amp; Terlacak (3–5 Hari Kerja)
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1.5">
                Setiap tahapan proses dapat dipantau langsung lewat sistem tracking real-time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  badge: 'Langkah 1 · 1 Hari',
                  title: 'Pengecekan Nama di AHU',
                  desc: 'Verifikasi dan pemesanan nama resmi PT pada database Kemenkumham RI agar aman dari sanggahan.',
                  footer: 'Nama PT Resmi Dipesan',
                  final: false,
                },
                {
                  badge: 'Langkah 2 · 1 Hari',
                  title: 'Pembuatan Akta Notaris',
                  desc: 'Penyusunan anggaran dasar dan penandatanganan Akta Pendirian bersama notaris rekanan berpengalaman.',
                  footer: 'Draft Akta Disetujui',
                  final: false,
                },
                {
                  badge: 'Langkah 3 · 1 Hari',
                  title: 'Pengesahan SK Menkumham',
                  desc: 'Penerbitan SK resmi badan hukum dari Menkumham RI dan pendaftaran NPWP Badan di KPP Pratama.',
                  footer: 'Status Berbadan Hukum Sah',
                  final: false,
                },
                {
                  badge: 'Langkah 4 · 1–2 Hari',
                  title: 'Penerbitan NIB OSS RBA',
                  desc: 'Penerbitan Nomor Induk Berusaha (NIB) berbasis risiko & penyerahan seluruh bundel dokumen siap pakai.',
                  footer: 'Dokumen Siap Dikirim',
                  final: true,
                },
              ].map((step) => (
                <div
                  key={step.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-brand text-[11px] font-bold">
                      {step.badge}
                    </div>
                    <h4 className="font-bold text-slate-900 text-base">{step.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                  <div
                    className={`mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold ${
                      step.final ? 'text-brand' : 'text-emerald-600'
                    }`}
                  >
                    {step.final ? (
                      <Send className="w-3.5 h-3.5" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    <span>{step.footer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EasyLegal Prioritas Dark Maroon Banner */}
      <PrioritasBanner onNavigate={onNavigate} targetPage="pendirian-pt" />

      {/* Promo Section */}
      <PromoSection onSelectPromo={scrollToConsult} />

      {/* Marketplace Shopee Section */}
      <section className="py-14 bg-slate-50/70 border-t border-slate-200/80" id="marketplace-shopee">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Transaksi Aman Via Marketplace
              </h2>
              <div className="inline-flex items-center gap-2.5 py-1">
                <svg className="w-9 h-9 shrink-0" viewBox="0 0 40 40" fill="none">
                  <path
                    d="M13.5 12C13.5 8.41015 16.4101 5.5 20 5.5C23.5899 5.5 26.5 8.41015 26.5 12"
                    stroke="#EE4D2D"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6.5 12.5C6.5 11.6716 7.17157 11 8 11H32C32.8284 11 33.5 11.6716 33.5 12.5L35.2 33.5C35.335 35.168 34.018 36.5 32.345 36.5H7.655C5.982 36.5 4.665 35.168 4.8 33.5L6.5 12.5Z"
                    fill="#EE4D2D"
                  />
                  <text
                    x="20"
                    y="29.5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="17"
                    fontWeight="700"
                  >
                    S
                  </text>
                </svg>
                <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#EE4D2D]">
                  Shopee
                </span>
              </div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Masih ragu bertransaksi online? Tenang, layanan pendirian perusahaan, perizinan
                usaha, dan pendaftaran HAKI kami tersedia di marketplace{' '}
                <strong className="text-slate-900 font-bold">(Shopee)</strong> dengan jaminan
                transaksi yang aman dan terpercaya.
              </p>
            </div>
            <div className="shrink-0 w-full lg:w-auto">
              <a
                href="https://shopee.co.id"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 text-white text-sm font-bold px-7 py-3.5 rounded-xl shadow-md transition duration-200 hover:brightness-105 active:scale-95 bg-[#EE4D2D]"
              >
                <span>Kunjungi Shopee EasyLegal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form Section */}
      <ConsultationSection preselectedService={preselectedService} />

      {/* 3 Branch Offices */}
      <OfficesSection />

      {/* AI Legal Tools Section */}
      <LegalToolsSection
        activeTab={activeToolTab}
        onTabChange={onToolTabChange}
        onConsult={scrollToConsult}
      />

      {/* Informasi Hukum Preview */}
      <ArticlesPreviewSection onNavigate={onNavigate} />

      {/* Google Reviews Slider */}
      <ReviewsSection onReviewClick={() => scrollToConsult('Lainnya')} />

      {/* FAQ Seputar Pendirian PT */}
      <section className="py-16 bg-white border-t border-slate-200/80" id="faq-pendirian-pt">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-brand uppercase tracking-wider block">
              TANYA JAWAB UMUM
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              FAQ Seputar Pendirian PT
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Pertanyaan yang paling sering ditanyakan para pengusaha sebelum mendirikan badan usaha
              PT.
            </p>
          </div>

          <div className="space-y-4">
            {PT_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.question}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center text-left font-bold text-sm sm:text-base text-slate-900 gap-4 cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500 mb-3">
              Punya pertanyaan khusus seputar bidang usaha atau KBLI Anda?
            </p>
            <button
              type="button"
              onClick={() => scrollToConsult('Lainnya')}
              className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white text-xs font-bold px-6 py-3 rounded-xl transition shadow-md cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanyakan Langsung ke Konsultan Hukum</span>
            </button>
          </div>
        </div>
      </section>

      {/* Client Marquee + Partners + Media Strip */}
      <LogosStripSection />
    </div>
  );
};
