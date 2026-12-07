import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  MessageCircle,
  Scale,
} from 'lucide-react';
import { ConsultationSection } from '../components/ConsultationSection';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ARTICLES, BRAND_IMAGES } from '../data/easylegalData';
import { NavigationOptions, PageRoute } from '../types';

interface ArticleDetailPageProps {
  articleSlug: string;
  preselectedService: string;
  onSelectService: (serviceValue: string) => void;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  articleSlug,
  preselectedService,
  onSelectService,
  onNavigate,
}) => {
  const article = ARTICLES.find((a) => a.slug === articleSlug) || ARTICLES[0];
  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const isPmdnToPma = article.slug === 'perubahan-pmdn-menjadi-pma';

  const scrollToConsult = (serviceValue: string) => {
    onSelectService(serviceValue);
    const el = document.getElementById('konsultasi');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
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
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold border bg-white/10 text-white/90 border-white/20 backdrop-blur-sm mb-4">
              <Scale className="w-3.5 h-3.5 text-red-200 shrink-0" />
              <nav className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  Home
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => onNavigate('edukasi')}
                  className="hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  Edukasi
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => onNavigate('edukasi')}
                  className="hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  Artikel
                </button>
                <span>/</span>
                <span className="text-white">
                  {isPmdnToPma ? 'Perubahan PMDN Menjadi PMA' : article.title}
                </span>
              </nav>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="bg-brand text-white text-[11px] font-bold px-3 py-1 rounded-md uppercase tracking-wide border border-white/20">
                {article.category}
              </span>
              <span className="text-xs text-slate-200 font-medium">
                {article.date} • {article.readTime} • Oleh {article.author}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3 leading-tight">
              {article.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-3xl font-normal leading-relaxed">
              {isPmdnToPma
                ? 'Panduan lengkap syarat modal minimal, dokumen RUPS, hingga prosedur resmi peralihan status perusahaan lokal menjadi penanaman modal asing.'
                : article.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content & Sticky Sidebar */}
      <section className="py-14 sm:py-16 bg-white" id="edukasi-artikel">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => onNavigate('edukasi')}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-brand transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Daftar Artikel</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* 8-Column Article Body */}
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-2xl overflow-hidden shadow-soft border border-slate-200/80 bg-slate-100">
                <ImageWithFallback
                  src={article.image}
                  alt={article.alt}
                  className="w-full h-64 sm:h-96 object-cover"
                  loading="eager"
                />
              </div>

              <div className="space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
                <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
                  {isPmdnToPma
                    ? 'Seiring berkembangnya bisnis dan masuknya investor asing ke dalam struktur permodalan, perusahaan berstatus Penanaman Modal Dalam Negeri (PMDN) wajib melakukan penyesuaian status hukum menjadi Penanaman Modal Asing (PMA). Perubahan ini bukan sekadar pembaruan akta, melainkan juga penyesuaian perizinan berusaha di sistem OSS RBA.'
                    : article.excerpt}
                </p>

                {article.sections.map((section) => (
                  <div key={section.id} id={section.id} className="pt-4 space-y-3 scroll-mt-28">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {p}
                      </p>
                    ))}

                    {section.bullets && (
                      <div className="space-y-3 pt-1">
                        {section.bullets.map((b) => (
                          <div
                            key={b.label}
                            className="flex items-start gap-3 bg-slate-50/70 p-4 rounded-xl border border-slate-200/80"
                          >
                            <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                            <div>
                              <div className="text-sm font-bold text-slate-900">{b.label}</div>
                              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                                {b.text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.steps && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        {section.steps.map((st) => (
                          <div
                            key={st.step}
                            className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                          >
                            <div className="text-xs font-bold text-brand uppercase mb-1">
                              Langkah 0{st.step}
                            </div>
                            <h3 className="font-bold text-slate-900 text-sm mb-1">{st.title}</h3>
                            <p className="text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Tips Legal EasyLegal */}
                <div
                  id="tips-legal"
                  className="p-6 rounded-2xl bg-red-50 border border-red-200 space-y-2 scroll-mt-28"
                >
                  <div className="flex items-center gap-2 text-brand font-extrabold text-sm uppercase tracking-wide">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{article.legalTip.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {article.legalTip.content}
                  </p>
                </div>
              </div>
            </div>

            {/* 4-Column Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              {/* Daftar Isi */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 shadow-soft space-y-4">
                <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                  Daftar Isi
                </h3>
                <nav className="space-y-2.5 text-xs font-semibold text-slate-600">
                  {article.sections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className="block w-full text-left hover:text-brand transition cursor-pointer"
                    >
                      {sec.heading}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => scrollToSection('tips-legal')}
                    className="block w-full text-left hover:text-brand transition cursor-pointer"
                  >
                    {article.sections.length + 1}. Tips Legal EasyLegal
                  </button>
                </nav>
              </div>

              {/* White Bordered CTA Card */}
              <div className="bg-white p-6 rounded-2xl border-2 border-brand/20 shadow-soft space-y-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-brand text-white">
                  <Scale className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg leading-snug">
                  {isPmdnToPma
                    ? 'Urus Perubahan PMDN ke PMA Tanpa Ribet'
                    : 'Urus Legalitas & Perubahan Akta Tanpa Ribet'}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tim konsultan legal &amp; notaris rekanan kami siap membantu mulai dari penyusunan
                  RUPS, pengesahan AHU, hingga pembaruan OSS RBA.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToConsult('PT-PMA')}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white text-xs font-bold py-3 px-4 rounded-xl shadow-sm transition cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konsultasi Gratis via WhatsApp</span>
                </button>
              </div>

              {/* Related Articles */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft space-y-4">
                <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                  Artikel Terkait
                </h3>
                <div className="space-y-4">
                  {relatedArticles.map((rel) => (
                    <button
                      key={rel.slug}
                      type="button"
                      onClick={() =>
                        onNavigate('artikel-detail', { articleSlug: rel.slug })
                      }
                      className="group w-full text-left flex items-center gap-3.5 cursor-pointer"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                        <ImageWithFallback
                          src={rel.image}
                          alt={rel.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-brand uppercase">
                          {rel.category}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-brand transition leading-snug mt-0.5 line-clamp-2">
                          {rel.title}
                        </h4>
                        <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                          <span>{rel.readTime}</span>
                          <ArrowRight className="w-3 h-3 text-brand" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ConsultationSection preselectedService={preselectedService} />
    </div>
  );
};
