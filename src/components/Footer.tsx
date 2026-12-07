import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_IMAGES } from '../data/easylegalData';
import { NavigationOptions, PageRoute } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer
      className="text-white pt-16 pb-8"
      style={{
        background: 'linear-gradient(135deg, #2d0101 0%, #5e0101 45%, #800202 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-block focus:outline-none cursor-pointer"
            >
              <ImageWithFallback
                src={BRAND_IMAGES.logoWhite}
                alt="Logo EasyLegal Putih"
                className="h-9 w-auto object-contain"
                fallbackText="EasyLegal.id"
              />
            </button>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-sm">
              EasyLegal adalah platform legal-tech terpercaya di Indonesia yang mendampingi ribuan
              UMKM dan korporasi dalam legalitas usaha, pendaftaran merek, hingga perizinan
              industri secara transparan dan akuntabel.
            </p>
            <div className="pt-1 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                Terakreditasi &amp; Tersertifikasi Resmi
              </div>
              <ImageWithFallback
                src={BRAND_IMAGES.accreditationFooter}
                alt="Terdaftar PSE Kominfo, ISO 9001:2015, ISO 27001:2022"
                className="h-9 w-auto object-contain bg-white/95 px-2.5 py-1 rounded-lg"
                fallbackText="PSE Kominfo · ISO 9001 · ISO 27001"
              />
            </div>
          </div>

          {/* Column 2: Layanan Utama */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Layanan Utama
            </h3>
            <ul className="space-y-2.5 text-xs text-white/80">
              {[
                { label: 'Pendirian PT Badan Usaha', service: 'PT-Standar', page: 'pendirian-pt' as PageRoute },
                { label: 'PT Perorangan (UMKM)', service: 'PT-Perorangan', page: 'home' as PageRoute },
                { label: 'Pendirian CV Resmi', service: 'PT-Standar', page: 'home' as PageRoute },
                { label: 'Pendaftaran Merek & HKI', service: 'Merek-HKI', page: 'home' as PageRoute },
                { label: 'BPOM & Sertifikasi Halal', service: 'OSS-RBA', page: 'home' as PageRoute },
                { label: 'Sertifikasi ISO 9001 & 27001', service: 'ISO-PSE', page: 'home' as PageRoute },
                { label: 'Perubahan Akta & RUPS', service: 'Lainnya', page: 'home' as PageRoute },
                { label: 'Sewa Virtual Office', service: 'PT-VO', page: 'home' as PageRoute },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(item.page, {
                        anchorId: item.page === 'pendirian-pt' ? undefined : 'konsultasi',
                        selectedService: item.service,
                      })
                    }
                    className="hover:text-white hover:translate-x-0.5 transition inline-block text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hubungi Kami */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Hubungi Kami
            </h3>
            <div className="space-y-3 text-xs text-white/80">
              <div>
                <div className="text-white/60 text-[11px] mb-1">Customer Care</div>
                <a
                  href="https://wa.me/62817770048"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-white transition font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  <span>0817 770 048</span>
                </a>
                <a
                  href="tel:02232093292"
                  className="flex items-center gap-1.5 hover:text-white transition mt-1"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  <span>022 3209 3292</span>
                </a>
              </div>

              <div>
                <div className="text-white/60 text-[11px] mb-1">Email Resmi</div>
                <a
                  href="mailto:care@easylegal.id"
                  className="flex items-center gap-1.5 hover:text-white transition"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-300" />
                  <span>care@easylegal.id</span>
                </a>
                <a
                  href="mailto:ceo@easylegal.id"
                  className="flex items-center gap-1.5 hover:text-white transition mt-1"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-300" />
                  <span>ceo@easylegal.id</span>
                </a>
              </div>

              <div>
                <div className="text-white/60 text-[11px] mb-1">Jam Operasional</div>
                <div className="flex items-start gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-300 mt-0.5 shrink-0" />
                  <span>Senin–Jumat 08.30–17.00 WIB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Kantor Cabang */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Kantor Cabang
            </h3>
            <div className="space-y-3 text-xs text-white/80 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-white block">Bandung (Head Office)</strong>
                  EasyBuilding, Jl. Cihampelas No. 201A, Bandung 40131
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-white block">Jakarta (Branch)</strong>
                  Dewata Office, Sovereign Plaza Lt. 12, TB Simatupang, Jakarta Selatan 12430
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-white block">Bekasi (Branch)</strong>
                  Plaza Summarecon / Grand Galaxy City Blok RGG No. 15, Bekasi 17147
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Page Shortcuts */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <div>© 2026 EasyLegal.id — Terdaftar PSE Kominfo. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('tentang-kami')}
              className="hover:text-white transition cursor-pointer"
            >
              Tentang Kami
            </button>
            <button
              type="button"
              onClick={() => onNavigate('edukasi')}
              className="hover:text-white transition cursor-pointer"
            >
              Edukasi Hukum
            </button>
            <button
              type="button"
              onClick={() => onNavigate('affiliate')}
              className="hover:text-white transition cursor-pointer"
            >
              Program Affiliate
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hubungi-kami')}
              className="hover:text-white transition cursor-pointer"
            >
              Hubungi Kami
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
