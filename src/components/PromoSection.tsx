import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROMO_DEALS } from '../data/easylegalData';
import { ImageWithFallback } from './ImageWithFallback';

interface PromoSectionProps {
  onSelectPromo: (serviceValue: string) => void;
}

export const PromoSection: React.FC<PromoSectionProps> = ({ onSelectPromo }) => {
  return (
    <section className="py-16 bg-white" id="promo">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              Penawaran Eksklusif
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Penawaran Terbaru dari EasyLegal
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Dapatkan diskon paket legalitas lengkap dan hemat jutaan rupiah bulan ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPromo('PT-Standar')}
            className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-bold text-brand hover:text-brand-dark px-4 py-2 rounded-lg border border-brand/30 bg-brand-light transition cursor-pointer"
          >
            <span>Lihat Semua Penawaran Promo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROMO_DEALS.map((promo) => (
            <div
              key={promo.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-soft shadow-card-hover flex flex-col"
            >
              <div className="relative bg-slate-100 p-2">
                <ImageWithFallback
                  src={promo.image}
                  alt={promo.alt}
                  className="w-full h-52 object-cover rounded-xl"
                />
                <span
                  className={`absolute top-4 right-4 ${promo.badgeColor} text-white text-[10px] font-extrabold px-3 py-1 rounded-full shadow`}
                >
                  {promo.badge}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg mb-1">{promo.title}</h3>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                    {promo.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPromo(promo.serviceValue)}
                  className="w-full inline-flex justify-center items-center gap-2 bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 px-4 rounded-lg transition cursor-pointer"
                >
                  <span>Ambil Promo Ini</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
