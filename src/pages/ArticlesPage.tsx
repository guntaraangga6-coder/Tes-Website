import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { ConsultationSection } from '../components/ConsultationSection';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ARTICLES, BRAND_IMAGES } from '../data/easylegalData';
import { NavigationOptions, PageRoute } from '../types';

interface ArticlesPageProps {
  preselectedService: string;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

const CATEGORIES = [
  'Semua Artikel',
  'Legalitas PT',
  'Merek & HKI',
  'Perizinan OSS',
  'Pajak & UMKM',
  'PT PMA',
];

export const ArticlesPage: React.FC<ArticlesPageProps> = ({
  preselectedService,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua Artikel');
  const [currentPage, setCurrentPage] = useState(1);

  const featuredArticle = ARTICLES[0];
  const gridArticles = ARTICLES.slice(1);

  const filteredArticles = useMemo(() => {
    return gridArticles.filter((article) => {
      const matchesCat =
        selectedCategory === 'Semua Artikel' || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [gridArticles, selectedCategory, searchQuery]);

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Hero Header */}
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
              <span>Edukasi</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-white font-semibold">Artikel</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-2.5">
              Artikel &amp; Edukasi Hukum
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl font-normal leading-relaxed">
              Panduan praktis, regulasi OSS RBA terbaru, serta wawasan legalitas bisnis untuk
              pengusaha dan UMKM Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Category Filters + Featured Article + Article Grid */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
          {/* Search + Category Bar */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari topik hukum, PT, Merek, KBLI..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-brand text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:text-brand hover:border-brand/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Article (shown when on Semua Artikel and no conflicting search) */}
          {selectedCategory === 'Semua Artikel' && !searchQuery.trim() && (
            <article
              onClick={() =>
                onNavigate('artikel-detail', { articleSlug: featuredArticle.slug })
              }
              className="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-soft hover:shadow-card-hover transition grid lg:grid-cols-12 cursor-pointer"
            >
              <div className="lg:col-span-6 relative h-64 lg:h-auto min-h-[280px] overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-4 left-4 bg-brand text-white text-[11px] font-extrabold px-3 py-1 rounded-md shadow uppercase tracking-wider">
                  ARTIKEL PILIHAN
                </span>
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="bg-red-50 text-brand text-[11px] font-bold px-2.5 py-1 rounded-md border border-brand/20 uppercase">
                      {featuredArticle.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      {featuredArticle.date} • {featuredArticle.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-brand transition leading-snug mb-3">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('artikel-detail', { articleSlug: featuredArticle.slug });
                    }}
                    className="w-full flex items-center justify-between text-xs font-bold text-brand hover:text-brand-hover transition cursor-pointer focus:outline-none"
                  >
                    <span>Baca Panduan Lengkap</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Articles Grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Daftar Artikel Terbaru
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                Menampilkan {filteredArticles.length} artikel
              </span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="text-center py-14 bg-slate-50 rounded-2xl border border-slate-200">
                <p className="text-sm font-semibold text-slate-700">
                  Tidak ada artikel yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Semua Artikel');
                  }}
                  className="mt-3 text-xs font-bold text-brand hover:underline cursor-pointer"
                >
                  Reset Filter Artikel
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredArticles.map((article) => (
                  <article
                    key={article.slug}
                    onClick={() =>
                      onNavigate('artikel-detail', { articleSlug: article.slug })
                    }
                    className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-soft hover:shadow-card-hover hover:-translate-y-0.5 transition duration-200 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden bg-slate-100">
                        <ImageWithFallback
                          src={article.image}
                          alt={article.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2.5">
                          <span className="bg-red-50 text-brand text-[10px] font-bold px-2 py-0.5 rounded border border-brand/20 uppercase">
                            {article.category}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {article.date} • {article.readTime}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-base group-hover:text-brand transition leading-snug mb-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate('artikel-detail', { articleSlug: article.slug });
                        }}
                        className="w-full flex items-center justify-between text-xs font-bold text-brand hover:text-brand-hover transition cursor-pointer focus:outline-none"
                      >
                        <span>Baca Selengkapnya</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            <div className="pt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:border-brand hover:text-brand disabled:opacity-40 cursor-pointer"
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2].map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-lg text-xs font-bold transition cursor-pointer ${
                    currentPage === page
                      ? 'bg-brand text-white shadow-sm'
                      : 'border border-slate-200 text-slate-700 hover:border-brand hover:text-brand'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(2, p + 1))}
                disabled={currentPage === 2}
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:border-brand hover:text-brand disabled:opacity-40 cursor-pointer"
                aria-label="Halaman berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ConsultationSection preselectedService={preselectedService} />
    </div>
  );
};
