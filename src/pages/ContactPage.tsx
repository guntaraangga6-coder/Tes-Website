import React from 'react';
import {
  ChevronRight,
  Clock,
  Handshake,
  Headset,
  Mail,
  Megaphone,
  MessageCircle,
  Phone,
  PhoneCall,
} from 'lucide-react';
import { ConsultationSection } from '../components/ConsultationSection';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { OfficesSection } from '../components/OfficesSection';
import { BRAND_IMAGES } from '../data/easylegalData';
import { NavigationOptions, PageRoute } from '../types';

interface ContactPageProps {
  preselectedService: string;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedService,
  onNavigate,
}) => {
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
            <nav className="flex items-center gap-2 text-xs text-slate-300 mb-3 font-medium">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-white transition cursor-pointer"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-white font-semibold">Hubungi Kami</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-2.5">
              Hubungi Kami
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-xl font-normal leading-relaxed">
              Punya pertanyaan seputar pendirian badan usaha, pendaftaran merek, atau kemitraan?
              Tim konsultan legal kami siap merespons cepat kebutuhan bisnis Anda.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Contact Channels */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              KANAL KOMUNIKASI RESMI
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              Hubungi Tim EasyLegal Secara Langsung
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2.5">
              Pilih kanal komunikasi yang paling nyaman untuk Anda. Konsultan kami siap merespons
              dengan cepat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Customer Care */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center mb-4">
                  <Headset className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Customer Care</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Respon cepat untuk konsultasi awal, pertanyaan layanan, dan cek status berkas.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-200/70 text-xs font-bold text-slate-800">
                <a
                  href="tel:02232093292"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <Phone className="w-3.5 h-3.5 text-brand" />
                  <span>022 3209 3292</span>
                </a>
                <a
                  href="https://wa.me/62817770048"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>0817 770 048</span>
                </a>
                <a
                  href="https://wa.me/62817321162"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>0817 321 162</span>
                </a>
                <a
                  href="mailto:care@easylegal.id"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <Mail className="w-3.5 h-3.5 text-brand" />
                  <span>care@easylegal.id</span>
                </a>
              </div>
            </div>

            {/* Partnership */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center mb-4">
                  <Handshake className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Partnership</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Kerja sama strategis, kolaborasi korporasi, dan penawaran B2B.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-200/70 text-xs font-bold text-slate-800">
                <a
                  href="https://wa.me/62818818090"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>0818 818 090</span>
                </a>
                <a
                  href="mailto:ceo@easylegal.id"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <Mail className="w-3.5 h-3.5 text-brand" />
                  <span>ceo@easylegal.id</span>
                </a>
              </div>
            </div>

            {/* Affiliate Program */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center mb-4">
                  <Megaphone className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                  Affiliate Program
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Informasi pendaftaran, komisi hingga 10%, dan dukungan program afiliasi EasyLegal.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-200/70 text-xs font-bold text-slate-800">
                <a
                  href="https://wa.me/62817770048"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>0817 770 048</span>
                </a>
                <a
                  href="mailto:care@easylegal.id"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <Mail className="w-3.5 h-3.5 text-brand" />
                  <span>care@easylegal.id</span>
                </a>
              </div>
            </div>

            {/* Call Support */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center mb-4">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mb-1.5">Call Support</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Dukungan telepon langsung bersama tim konsultan legal berpengalaman kami.
                </p>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-200/70 text-xs font-bold text-slate-800">
                <a
                  href="tel:0817770048"
                  className="flex items-center gap-2 hover:text-brand transition"
                >
                  <Phone className="w-3.5 h-3.5 text-brand" />
                  <span>0817 770 048</span>
                </a>
              </div>
            </div>
          </div>

          {/* Full-width Jam Operasional Bar */}
          <div className="bg-brand-light border border-brand/20 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Jam Operasional</h3>
                <p className="text-xs text-slate-600">
                  Layanan konsultasi &amp; operasional kantor pusat maupun cabang.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
              <div className="bg-white px-4 py-2.5 rounded-xl border border-brand/15 shadow-sm">
                <span className="text-slate-500 block text-[11px] font-semibold">
                  Senin – Jumat
                </span>
                <strong className="text-brand font-extrabold">08.30 – 17.00 WIB</strong>
              </div>
              <div className="bg-white px-4 py-2.5 rounded-xl border border-brand/15 shadow-sm">
                <span className="text-slate-500 block text-[11px] font-semibold">Sabtu</span>
                <strong className="text-brand font-extrabold">09.00 – 12.00 WIB</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationSection preselectedService={preselectedService} />
      <OfficesSection showMapsButtons={true} />
    </div>
  );
};
