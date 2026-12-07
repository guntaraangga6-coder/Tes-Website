import React, { useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Headphones,
  Lock,
  MapPin,
  Radio,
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
import { BRAND_IMAGES, SERVICES_CAROUSEL } from '../data/easylegalData';
import { LegalToolTab, NavigationOptions, PageRoute } from '../types';

interface HomePageProps {
  activeToolTab: LegalToolTab;
  onToolTabChange: (tab: LegalToolTab) => void;
  preselectedService: string;
  onSelectService: (serviceValue: string) => void;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

const SERVICE_BADGE_COLORS: Record<string, string> = {
  'Badan Usaha': 'bg-white/95 text-brand border border-brand/20',
  'Hak Kekayaan Intelektual': 'bg-blue-50 text-blue-700 border border-blue-200',
  'Operasional Resmi': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Expatriate Legal': 'bg-purple-50 text-purple-700 border border-purple-200',
  'Standar Mutu': 'bg-amber-50 text-amber-700 border border-amber-600/60',
  'Legal Drafting': 'bg-slate-100 text-slate-700',
  'Media Relations': 'bg-teal-50 text-teal-700',
};

const USP_ADVANTAGES = [
  {
    icon: Clock,
    title: 'Proses Cepat & Terlacak',
    desc: 'Mulai 12 jam kerja untuk layanan kilat dengan progres real-time terpantau langsung.',
    footerIcon: Radio,
    footerText: 'Real-time Live Tracker',
    footerClass: 'text-brand',
  },
  {
    icon: ShieldCheck,
    title: 'Personal Legal Assistant',
    desc: 'Didampingi Legal Officer Sarjana Hukum berpengalaman dari konsultasi hingga tuntas.',
    footerIcon: Headphones,
    footerText: 'Pendampingan Ahli Hukum S.H.',
    footerClass: 'text-brand',
  },
  {
    icon: CheckCircle2,
    title: 'Legalitas & Sertifikasi Resmi',
    desc: 'Terdaftar resmi Kominfo, sertifikasi ISO 9001 penjamin mutu dan ISO 27001 keamanan data.',
    footerIcon: Lock,
    footerText: 'ISO 9001 & 27001 Certified',
    footerClass: 'text-emerald-700',
  },
  {
    icon: Calculator,
    title: 'Biaya All-In Transparan',
    desc: 'Semua tarif tertera jelas di awal sebelum pengerjaan tanpa biaya tersembunyi apa pun.',
    footerIcon: Check,
    footerText: 'Transparan & Tanpa Biaya Siluman',
    footerClass: 'text-brand',
  },
  {
    icon: Star,
    title: 'Kualitas & Garansi Terjamin',
    desc: 'Bekerja sama dengan notaris rekanan resmi. Garansi uang kembali jika proses tidak terselesaikan.',
    footerIcon: ShieldCheck,
    footerText: '100% Money Back Guarantee',
    footerClass: 'text-amber-700',
  },
  {
    icon: MapPin,
    title: 'Proses Fleksibel Online/Offline',
    desc: 'Pilihan konsultasi tatap muka di kantor representatif atau 100% praktis via daring.',
    footerIcon: Send,
    footerText: 'Konsultasi Hybrid Bebas Repot',
    footerClass: 'text-brand',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  activeToolTab,
  onToolTabChange,
  preselectedService,
  onSelectService,
  onNavigate,
}) => {
  const servicesSliderRef = useRef<HTMLDivElement>(null);

  const scrollServices = (direction: 'prev' | 'next') => {
    if (!servicesSliderRef.current) return;
    servicesSliderRef.current.scrollBy({
      left: direction === 'next' ? 340 : -340,
      behavior: 'smooth',
    });
  };

  const scrollToConsult = (serviceValue: string) => {
    onSelectService(serviceValue);
    const el = document.getElementById('konsultasi');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-50 via-white to-white pt-32 pb-16 lg:pt-36 lg:pb-24 border-b border-slate-100 overflow-hidden">
        <ImageWithFallback
          src={BRAND_IMAGES.heroCorporateTeam}
          alt="Modern corporate building"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border bg-white/15 text-white border-white/25 backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>One Stop Solution Legalitas &amp; Perizinan Usaha</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                Solusi Pengurusan Legalitas &amp; Perizinan Bisnis Terpercaya
              </h1>

              <p className="text-base sm:text-lg leading-relaxed max-w-2xl font-normal text-slate-100">
                Wujudkan mimpi Anda menjadi Pengusaha bersama EASYLEGAL.{' '}
                <br className="hidden sm:inline" />
                Layanan pengurusan legalitas Terlengkap, Tercepat dan Terpercaya di Indonesia.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <a
                  href="#konsultasi"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToConsult('PT');
                  }}
                  className="inline-flex justify-center items-center gap-2.5 bg-brand hover:bg-brand-hover text-white font-bold text-base px-7 py-3.5 rounded-xl shadow-lg shadow-brand/20 transition cursor-pointer"
                >
                  <span>Mulai Konsultasi Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#layanan"
                  className="inline-flex justify-center items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base px-6 py-3.5 rounded-xl border border-slate-200 transition"
                >
                  <ClipboardList className="w-4 h-4 text-slate-700" />
                  <span>Cek Layanan Lengkap</span>
                </a>
              </div>

              <div className="pt-4 mt-2 inline-flex">
                <ImageWithFallback
                  src={BRAND_IMAGES.accreditationHero}
                  alt="Terdaftar resmi di PSE Kominfo, ISO 9001:2015, ISO 27001:2022"
                  className="h-10 sm:h-12 w-auto max-w-full object-contain bg-white/95 px-3 py-1 rounded-lg"
                  fallbackText="Terdaftar PSE Kominfo · ISO 9001 · ISO 27001"
                />
              </div>
            </div>
            <div className="lg:col-span-5 relative" />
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
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/90">
                Bisnis Terlayani
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                30+
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/90">
                Jenis Layanan Legal
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                4.9
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/90">
                Rating Google (700+ Ulasan)
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                3
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/90">
                Kantor Cabang
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Services Offered Horizontal Carousel Section */}
      <section
        className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80"
        id="layanan-kami"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Layanan Lengkap untuk Kebutuhan Bisnis Anda
              </h2>
              <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-2xl">
                Solusi komprehensif pendirian legalitas, perizinan berusaha, hingga proteksi hukum
                terpercaya untuk akselerasi usaha Anda.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                type="button"
                aria-label="Slide sebelumnya"
                onClick={() => scrollServices('prev')}
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition shadow-sm active:scale-95 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Slide berikutnya"
                onClick={() => scrollServices('next')}
                className="w-10 h-10 rounded-full border border-brand bg-brand hover:bg-brand-hover text-white flex items-center justify-center transition shadow-md active:scale-95 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={servicesSliderRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 pt-1 no-scrollbar"
          >
            {SERVICES_CAROUSEL.map((srv) => {
              const badgeStyle =
                SERVICE_BADGE_COLORS[srv.category] ||
                'bg-white/95 text-brand border border-brand/20';

              return (
                <article
                  key={srv.id}
                  className="snap-start flex-shrink-0 w-[300px] sm:w-[320px] bg-white rounded-xl border-2 border-[#990202] shadow-soft overflow-hidden shadow-card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="relative">
                      <ImageWithFallback
                        src={srv.image}
                        alt={srv.title}
                        className="w-full h-44 object-cover"
                      />
                      <span
                        className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded shadow-sm ${badgeStyle}`}
                      >
                        {srv.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-slate-900 text-base mb-1.5">{srv.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => scrollToConsult(srv.serviceValue)}
                      className="w-full text-xs font-bold text-brand hover:text-brand-dark flex items-center justify-between transition cursor-pointer"
                    >
                      <span>{srv.ctaText}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Helper Scroll Indicator note */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mt-2 px-1">
            <span className="inline-flex items-center gap-1.5">
              <ArrowRight className="w-3 h-3 text-brand" />
              Geser kartu ke samping untuk melihat opsi layanan lainnya
            </span>
            <a className="font-bold text-brand hover:underline" href="#layanan">
              Katalog Lengkap (8 Layanan) ↓
            </a>
          </div>
        </div>
      </section>

      {/* USP Advantages Grid (Compact 3-Column) */}
      <section
        className="py-10 sm:py-12 bg-slate-50 border-t border-b border-slate-200/80"
        id="layanan"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug mb-2">
              Solusi Legalitas Bisnis yang{' '}
              <span className="text-brand">Mudah, Cepat, &amp; Terpercaya</span>
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
              Standar baru pengurusan legalitas badan usaha dan izin bisnis di Indonesia dengan
              kepastian, transparansi, dan garansi resmi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {USP_ADVANTAGES.map((item) => {
              const Icon = item.icon;
              const FooterIcon = item.footerIcon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-soft shadow-card-hover flex flex-col justify-between transition"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0 bg-[#990202] text-white">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                  <div
                    className={`pt-3 mt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold ${item.footerClass}`}
                  >
                    <FooterIcon className="w-3 h-3 shrink-0" />
                    <span>{item.footerText}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EasyLegal Prioritas Dark Maroon Banner */}
      <PrioritasBanner onNavigate={onNavigate} />

      {/* Promo Section */}
      <PromoSection onSelectPromo={scrollToConsult} />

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

      {/* Client Marquee + Partners + Media Strip */}
      <LogosStripSection />
    </div>
  );
};
