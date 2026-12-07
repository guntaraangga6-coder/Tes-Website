import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { OFFICE_LOCATIONS } from '../data/easylegalData';
import { ImageWithFallback } from './ImageWithFallback';

interface OfficesSectionProps {
  showMapsButtons?: boolean;
}

export const OfficesSection: React.FC<OfficesSectionProps> = ({ showMapsButtons = false }) => {
  return (
    <section className="py-16 bg-white" id="virtual-office">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Hadir di 3 kota, melayani seluruh Indonesia
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Walaupun proses kami 100% online, kami tetap punya kantor fisik yang bisa Anda
            kunjungi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFICE_LOCATIONS.map((office) => (
            <div
              key={office.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-soft overflow-hidden flex flex-col"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={office.image}
                  alt={office.imageAlt}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-3.5 left-3.5 text-xs font-bold px-3 py-1 rounded-md shadow-sm uppercase tracking-wide ${
                    office.isHeadOffice
                      ? 'bg-brand text-white'
                      : 'bg-white text-slate-900 border border-slate-100'
                  }`}
                >
                  {office.badge}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-brand font-bold text-base mb-1.5">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{office.city}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{office.address}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-700 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand" />
                      <span>{office.hours}</span>
                    </div>
                    <a
                      href={office.phoneHref}
                      className="flex items-center gap-1.5 text-slate-700 hover:text-brand transition"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand" />
                      <span>{office.phoneDisplay}</span>
                    </a>
                  </div>

                  {showMapsButtons && (
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-brand hover:bg-brand hover:text-white bg-brand-light border border-brand/20 py-2.5 px-4 rounded-xl transition"
                    >
                      <span>Petunjuk Arah (Google Maps)</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
