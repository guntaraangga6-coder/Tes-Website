import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeDollarSign,
  Briefcase,
  CalendarCheck,
  Check,
  Handshake,
  Play,
  Scale,
  ShieldCheck,
  Star,
  UserCheck,
  X,
  Zap,
} from 'lucide-react';
import { ArticlesPreviewSection } from '../components/ArticlesPreviewSection';
import { ConsultationSection } from '../components/ConsultationSection';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LogosStripSection } from '../components/LogosStripSection';
import { OfficesSection } from '../components/OfficesSection';
import { PrioritasBanner } from '../components/PrioritasBanner';
import { PromoSection } from '../components/PromoSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { BRAND_IMAGES, TEAM_MEMBERS } from '../data/easylegalData';
import { NavigationOptions, PageRoute } from '../types';

interface AboutPageProps {
  preselectedService: string;
  onSelectService: (serviceValue: string) => void;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  preselectedService,
  onSelectService,
  onNavigate,
}) => {
  const teamSliderRef = useRef<HTMLDivElement>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const scrollTeam = (direction: 'prev' | 'next') => {
    if (!teamSliderRef.current) return;
    teamSliderRef.current.scrollBy({
      left: direction === 'next' ? 304 : -304,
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
      {/* Dark Maroon Rounded Hero */}
      <section
        className="relative pt-28 pb-20 lg:pt-32 lg:pb-24 text-white overflow-hidden rounded-b-[40px] shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #131b2e 0%, #20100d 50%, #6f0000 100%)',
        }}
      >
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <ImageWithFallback
            src={BRAND_IMAGES.heroCorporateTeam}
            alt="Corporate team background"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold border bg-white/10 text-white/90 border-white/20 backdrop-blur-sm mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-red-200" />
              <span>Mengenal EasyLegal Indonesia</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-2.5">
              Tentang Kami
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-xl font-normal leading-relaxed">
              Mengenal lebih dekat EasyLegal — mitra terpercaya pendirian badan usaha, izin
              operasional, dan kepatuhan hukum korporasi di Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-16 sm:py-20 bg-white" id="tentang-kami">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                <ImageWithFallback
                  src={BRAND_IMAGES.aboutProfileTeam}
                  alt="Tim EasyLegal Professional Consultant"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center gap-3 bg-white/95 text-slate-900 rounded-xl p-3 shadow-lg backdrop-blur-sm">
                    <div className="w-10 h-10 rounded-lg bg-brand text-white flex items-center justify-center flex-shrink-0">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        100% Notaris &amp; Ahli Hukum Resmi
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Terakreditasi Kemenkumham RI
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Mitra Konsultan Legalitas &amp; Perizinan Bisnis Terpercaya di Indonesia
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                EasyLegal hadir untuk mendemokratisasi akses legalitas usaha di Indonesia. Kami
                memadukan kepakaran praktisi hukum korporasi senior dengan sistem otomasi
                legal-tech modern guna memberikan kepastian proses, bebas dari pungutan liar, cepat,
                dan transparan bagi pelaku UMKM hingga perseroan multinasional.
              </p>

              <div className="space-y-3.5 pt-1">
                {[
                  {
                    title: 'Kepatuhan Penuh Regulasi & Notaris Rekanan Berpengalaman',
                    desc: 'Seluruh akta notaris, pendaftaran OSS RBA, dan sertifikat HKI diproses sesuai hukum resmi Republik Indonesia.',
                  },
                  {
                    title: 'Layanan All-in-One Digital Berkecepatan Tinggi & Transparan',
                    desc: 'Tracking berkas secara live, estimasi biaya flat tanpa biaya siluman, serta garansi 100% uang kembali.',
                  },
                  {
                    title: 'Pendampingan Eksklusif Personal Legal Assistant (PLA)',
                    desc: 'Sarjana Hukum berdedikasi menemani setiap langkah perizinan, siap datang ke lokasi kantor maupun rumah Anda.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{item.title}</div>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToConsult('PT-Standar')}
                  className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-md transition active:scale-95 cursor-pointer"
                >
                  <span>Hubungi Kami</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="#tim-ahli"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl border border-slate-200 transition"
                >
                  <span>Lihat Tim Ahli</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story & 4 Stats */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="max-w-3xl mx-auto space-y-6 flex flex-col items-center justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border border-brand/20 bg-brand-light text-brand">
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Berdiri Sejak 2023 · 4 Tahun Melayani UMKM</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Lahir dari pengalaman <span className="text-brand">mengurus PT sendiri</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Founder kami pernah mengalaminya — bolak-balik ke notaris, antre panjang di kantor
              pemerintah, dan kebingungan dengan biaya yang tidak transparan. Kami pikir, kalau
              kami yang punya akses dan jaringan saja kesulitan, bagaimana dengan pelaku UMKM lain?
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Dari sanalah <strong className="text-slate-900 font-bold">EasyLegal.id</strong>{' '}
              dibangun: sebuah platform yang memudahkan akses legalitas untuk semua pengusaha
              Indonesia. Lebih dari 13.000 UMKM mengurus perizinan, pendirian badan usaha, hingga
              sertifikasi ISO — semua bisa diurus online dengan harga yang transparan.
            </p>

            <div className="w-full pt-8 mt-2 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-center">
                <div className="flex flex-col items-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-soft">
                  <span className="text-3xl sm:text-4xl font-extrabold text-brand tracking-tight">
                    13.000+
                  </span>
                  <span className="text-xs font-bold text-slate-900 mt-2 mb-1">
                    Bisnis Terlayani
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Tumbuh bersama UMKM &amp; korporasi di seluruh Indonesia
                  </p>
                </div>

                <div className="flex flex-col items-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-soft">
                  <span className="text-3xl sm:text-4xl font-extrabold text-brand tracking-tight">
                    30+
                  </span>
                  <span className="text-xs font-bold text-slate-900 mt-2 mb-1">
                    Jenis Layanan Legal
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Pendirian PT, CV, HKI merek, ISO, hingga izin operasional
                  </p>
                </div>

                <div className="flex flex-col items-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-soft">
                  <div className="flex items-center gap-1.5 justify-center">
                    <span className="text-3xl sm:text-4xl font-extrabold text-brand tracking-tight">
                      4.9
                    </span>
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 mt-2 mb-1">
                    Rating Google (4.9/5.0)
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Lebih dari 700+ ulasan terverifikasi pengusaha
                  </p>
                </div>

                <div className="flex flex-col items-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-soft">
                  <span className="text-3xl sm:text-4xl font-extrabold text-brand tracking-tight">
                    3
                  </span>
                  <span className="text-xs font-bold text-slate-900 mt-2 mb-1">Kantor Cabang</span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Hadir langsung di Bandung, Jakarta, dan Bekasi
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white border-t border-slate-100 relative overflow-hidden" id="tim-ahli">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight max-w-xl">
              Tim di balik setiap proses Anda.
            </h2>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollToConsult('PT-Standar')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 hover:border-brand text-slate-800 hover:text-brand font-semibold text-xs sm:text-sm transition bg-white shadow-sm cursor-pointer"
              >
                <span>Konsultasi Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Tim sebelumnya"
                  onClick={() => scrollTeam('prev')}
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand text-white flex items-center justify-center transition shadow-sm active:scale-95 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Tim berikutnya"
                  onClick={() => scrollTeam('next')}
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand text-white flex items-center justify-center transition shadow-sm active:scale-95 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={teamSliderRef}
            className="gap-6 flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
          >
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="group relative h-96 rounded-3xl overflow-hidden shadow-soft hover:shadow-card-hover border border-slate-200/80 bg-slate-100 transition duration-300 flex-shrink-0 w-[280px] snap-start"
              >
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col items-start">
                  <span className="inline-block bg-brand text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider mb-2.5">
                    {member.role}
                  </span>
                  <h3 className="text-white font-bold text-base leading-snug mb-1">
                    {member.name}
                  </h3>
                  <p className="text-white/80 text-xs sm:text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values 6 Cards */}
      <section className="py-14 sm:py-16 bg-slate-50 border-y border-slate-100" id="nilai-utama">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Solusi Legalitas Bisnis yang{' '}
              <span className="text-brand">Mudah, Cepat, &amp; Terpercaya</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Standar baru pengurusan legalitas badan usaha dan izin bisnis di Indonesia dengan
              kepastian, transparansi, dan garansi resmi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Proses Cepat & Terlacak',
                desc: 'Mulai 1-2 hari kerja untuk layanan kilat dengan progress real-time terpantau langsung.',
                tag: 'Real-time Live Tracker',
              },
              {
                icon: UserCheck,
                title: 'Personal Legal Assistant',
                desc: 'Didampingi Legal Officer Sarjana Hukum berpengalaman dari konsultasi hingga tuntas.',
                tag: 'Pendampingan Ahli Hukum S.H.',
              },
              {
                icon: ShieldCheck,
                title: 'Legalitas & Sertifikasi Resmi',
                desc: 'Terdaftar resmi Kominfo, sertifikasi ISO 9001 penjamin mutu dan ISO 27001 keamanan data.',
                tag: 'ISO 9001 & 27001 Certified',
              },
              {
                icon: BadgeDollarSign,
                title: 'Biaya All-in Transparan',
                desc: 'Semua tarif tertera jelas di awal sebelum pengerjaan tanpa biaya tersembunyi apapun.',
                tag: 'Transparan & Tanpa Biaya Siluman',
              },
              {
                icon: Award,
                title: 'Kualitas & Garansi Terjamin',
                desc: 'Bekerja sama dengan notaris rekanan resmi. Garansi uang kembali jika proses tidak terselesaikan.',
                tag: '100% Money-Back Guarantee',
              },
              {
                icon: Briefcase,
                title: 'Proses Fleksibel Online/Offline',
                desc: 'Pilihan konsultasi tatap muka di kantor representatif atau 100% praktis via daring.',
                tag: 'Konsultasi Hybrid Bebas Repot',
              },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-brand text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{val.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{val.desc}</p>
                  <span className="inline-flex items-center text-xs font-semibold text-brand bg-red-50 px-2.5 py-1 rounded-full">
                    {val.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video / Highlight Profile Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Lihat Bagaimana EasyLegal Membantu Anda
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                EasyLegal hadir dalam membantu para UMKM yang ingin mengembangkan usahanya lebih
                terarah dan jelas legal hukum.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Didukung jaringan notaris bersertifikat dan tim legal spesialis, ribuan pebisnis
                mulai dari UMKM perorangan hingga korporasi multinasional telah mempercayakan
                perizinannya kepada kami.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToConsult('PT-Standar')}
                  className="inline-flex items-center gap-2.5 bg-brand hover:bg-brand-hover text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-brand/20 transition cursor-pointer"
                >
                  <span>Konsultasi Gratis Sekarang</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md group">
                <ImageWithFallback
                  src={BRAND_IMAGES.aboutVideoNotaris}
                  alt="Konsultasi Notaris EasyLegal"
                  className="w-full h-[280px] sm:h-[340px] object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
                  <button
                    type="button"
                    aria-label="Lihat Profil Video EasyLegal"
                    onClick={() => setVideoModalOpen(true)}
                    className="w-16 h-16 rounded-full bg-white text-brand hover:bg-brand hover:text-white flex items-center justify-center shadow-xl transition transform hover:scale-110 cursor-pointer"
                  >
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-light flex items-center justify-center text-brand shrink-0">
                      <Handshake className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">
                        Transparansi Dokumen 100%
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Akta Notaris &amp; SK Kemenkumham Resmi
                      </div>
                    </div>
                  </div>
                  <span className="text-emerald-700 bg-emerald-50 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                    Terverifikasi
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal Overview */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-base">
                Profil Layanan &amp; Standar Mutu EasyLegal.id
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden h-64 bg-slate-900">
                <ImageWithFallback
                  src={BRAND_IMAGES.aboutVideoNotaris}
                  alt="Alur Pendampingan Notaris EasyLegal"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    ISO 9001:2015 &amp; ISO 27001:2022
                  </span>
                  <h4 className="text-xl font-extrabold mt-1">
                    Alur Pendirian PT Digital Terpantau Real-Time
                  </h4>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Dari pengecekan nama AHU Kemenkumham, penyusunan draft akta bersama notaris
                rekanan resmi, hingga pengesahan NIB OSS RBA — setiap klien menerima pendampingan
                pribadi dari Sarjana Hukum EasyLegal tanpa biaya tersembunyi.
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setVideoModalOpen(false);
                    scrollToConsult('PT-Standar');
                  }}
                  className="bg-brand hover:bg-brand-hover text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Konsultasikan Kebutuhan Anda
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ArticlesPreviewSection onNavigate={onNavigate} />
      <PrioritasBanner onNavigate={onNavigate} />
      <PromoSection onSelectPromo={scrollToConsult} />
      <ConsultationSection preselectedService={preselectedService} />
      <OfficesSection />
      <ReviewsSection onReviewClick={() => scrollToConsult('Lainnya')} />
      <LogosStripSection />
    </div>
  );
};
