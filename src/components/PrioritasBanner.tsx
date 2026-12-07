import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { NavigationOptions, PageRoute } from '../types';

interface PrioritasBannerProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
  targetPage?: PageRoute;
}

export const PrioritasBanner: React.FC<PrioritasBannerProps> = ({
  onNavigate,
  targetPage = 'home',
}) => {
  return (
    <section className="py-12 bg-white" id="prioritas">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div
          className="rounded-3xl p-8 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-2xl border border-amber-900/30"
          style={{
            background:
              'radial-gradient(circle at 85% 15%, rgb(74, 21, 8) 0%, rgb(32, 10, 4) 45%, rgb(13, 4, 2) 100%)',
            boxShadow: 'rgba(26, 6, 2, 0.85) 0px 25px 50px -12px',
          }}
        >
          <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase text-white shadow-sm"
                  style={{
                    background: 'linear-gradient(135deg, #c0392b 0%, #e67e22 100%)',
                  }}
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                  </svg>
                  EASYLEGAL PRIORITAS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white leading-[1.2] tracking-tight">
                Mau lebih personal? Biar <br />
                Personal Legal Assistant yang{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(90deg, #f9d29d 0%, #e68d3a 100%)',
                  }}
                >
                  datang.
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                Cukup tentukan waktunya. Konsultasi eksklusif &amp; privat di rumah atau kantor
                Anda. Dokumen pendirian diserahkan langsung oleh PLA, tanpa antre, tanpa perantara.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded border border-amber-600/60 bg-amber-950/40 text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">
                      60 menit konsultasi awal
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Gratis, di lokasi Anda</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded border border-amber-600/60 bg-amber-950/40 text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">
                      2× kunjungan Personal Legal Assistant
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Sudah termasuk paket</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded border border-amber-600/60 bg-amber-950/40 text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">
                      Dokumen diserahkan Personal Legal Assistant
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Langsung, tanpa perantara
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-4 items-center">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(targetPage, { anchorId: 'promo', selectedService: 'PT-Standar' })
                  }
                  className="inline-flex items-center gap-2 font-bold text-sm px-6 py-3.5 rounded-xl transition shadow-lg text-slate-950 hover:brightness-105 cursor-pointer"
                  style={{ backgroundColor: '#f39c12' }}
                >
                  <span>Lihat Layanan Prioritas</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(targetPage, { anchorId: 'konsultasi', selectedService: 'PT-Standar' })
                  }
                  className="inline-flex items-center justify-center font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white transition cursor-pointer"
                >
                  <span>Jadwalkan Konsultasi Gratis</span>
                </button>
              </div>
            </div>

            {/* Right Column: Pricing Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-sm p-6 sm:p-7 shadow-xl">
                <div className="mb-5">
                  <div className="text-xs font-bold tracking-wider uppercase text-amber-500">
                    MULAI DARI
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Harga dasar wilayah Jakarta Selatan
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between py-3 px-2 text-slate-100">
                    <span className="text-sm font-semibold">Pendirian CV</span>
                    <span className="text-base font-bold text-white tracking-wide">
                      Rp 4.499.000
                    </span>
                  </div>

                  <div className="rounded-xl border border-amber-500/70 bg-amber-500/10 px-4 py-3.5 flex items-center justify-between text-white shadow-sm">
                    <span className="text-sm font-bold">Pendirian PT</span>
                    <span className="text-base sm:text-lg font-extrabold tracking-wide text-white">
                      Rp 5.999.000
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-3 px-2 text-slate-100">
                    <span className="text-sm font-semibold">Pendirian PT PMA</span>
                    <span className="text-base font-bold text-white tracking-wide">
                      Rp 15.999.000
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 mt-4 leading-normal pt-2">
                  Khusus wilayah Jakarta. Tambahan Rp100–200 ribu untuk Jakarta Pusat, Timur, Barat,
                  dan Utara.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
