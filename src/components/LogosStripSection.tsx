import React from 'react';
import { CLIENT_LOGOS, MEDIA_LOGOS, PARTNER_LOGOS } from '../data/easylegalData';
import { ImageWithFallback } from './ImageWithFallback';

export const LogosStripSection: React.FC = () => {
  return (
    <section className="py-14 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center space-y-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Dipercaya 13.000+ Pebisnis &amp; Mitra Terkemuka
          </p>
          <div className="relative w-full overflow-hidden py-4 mt-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />
            <div className="marquee-track flex items-center gap-8">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex items-center gap-8 shrink-0"
                  aria-hidden={dup === 1}
                >
                  {CLIENT_LOGOS.map((logo) => (
                    <div
                      key={`${dup}-${logo.name}`}
                      className="flex items-center justify-center h-14 w-32 sm:w-36 px-2 py-1 shrink-0"
                    >
                      <ImageWithFallback
                        src={logo.src}
                        alt={logo.name}
                        className="max-h-10 sm:max-h-12 max-w-full object-contain"
                        fallbackText={logo.name}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            Didukung &amp; Bekerjasama Dengan
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-2">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center h-8 w-20 sm:w-24 px-1.5 py-1 transition duration-300 hover:scale-105 flex-shrink-0"
              >
                <ImageWithFallback
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-6 sm:max-h-7 max-w-full object-contain"
                  fallbackText={logo.name}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            Diliput oleh Media Nasional
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 py-3">
            {MEDIA_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center h-10 px-3 py-1 transition duration-300 hover:scale-105 flex-shrink-0"
              >
                <ImageWithFallback
                  src={logo.src}
                  alt={logo.name}
                  className="h-7 sm:h-8 md:h-9 max-w-[130px] w-auto object-contain"
                  fallbackText={logo.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
