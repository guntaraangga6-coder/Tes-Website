import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTICLES } from '../data/easylegalData';
import { NavigationOptions, PageRoute } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface ArticlesPreviewSectionProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

export const ArticlesPreviewSection: React.FC<ArticlesPreviewSectionProps> = ({
  onNavigate,
}) => {
  const featured = ARTICLES[0];
  const secondary = ARTICLES.slice(1, 5);

  return (
    <section className="py-16 bg-white" id="legal-tools">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              INFORMASI HUKUM
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Panduan &amp; update hukum untuk pelaku usaha.
            </h2>
            <p className="text-slate-500 text-sm md:text-base mt-2 max-w-2xl">
              Insight terbaru tentang regulasi, perizinan, dan tips legalitas — supaya bisnis Anda
              tumbuh aman &amp; compliant.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('edukasi')}
            className="self-start md:self-auto inline-flex items-center gap-2 border border-slate-200 rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:text-brand hover:border-brand/40 bg-white shadow-sm transition cursor-pointer"
          >
            <span>Lihat semua</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Article */}
          <div className="lg:col-span-5">
            <article
              onClick={() =>
                onNavigate('artikel-detail', { articleSlug: featured.slug })
              }
              className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-soft hover:shadow-card-hover hover:-translate-y-0.5 transition duration-200 h-full flex flex-col justify-between cursor-pointer"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={featured.image}
                  alt={featured.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="bg-red-50 text-brand text-[11px] font-bold px-2.5 py-1 rounded-md border border-brand/20 uppercase tracking-wide">
                      {featured.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      {featured.date} • {featured.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand transition leading-snug mb-2">
                    {featured.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('artikel-detail', { articleSlug: featured.slug });
                    }}
                    className="w-full flex items-center justify-between text-xs font-bold text-brand hover:text-brand-hover transition cursor-pointer focus:outline-none"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* 4 Grid Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
              {secondary.map((article) => (
                <article
                  key={article.slug}
                  onClick={() =>
                    onNavigate('artikel-detail', { articleSlug: article.slug })
                  }
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-soft hover:shadow-card-hover hover:-translate-y-0.5 transition duration-200 flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative h-40 overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-red-50 text-brand text-[10px] font-bold px-2 py-0.5 rounded border border-brand/20 uppercase">
                          {article.category}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {article.date} • {article.readTime}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm group-hover:text-brand transition leading-snug">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
