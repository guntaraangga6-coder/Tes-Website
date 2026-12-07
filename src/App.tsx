import { useCallback, useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ARTICLES } from './data/easylegalData';
import { AboutPage } from './pages/AboutPage';
import { AffiliatePage } from './pages/AffiliatePage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PendirianPTPage } from './pages/PendirianPTPage';
import { LegalToolTab, NavigationOptions, PageRoute } from './types';

function parseHashRoute(): { page: PageRoute; articleSlug: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { page: 'home', articleSlug: ARTICLES[0].slug };
  if (raw === 'pendirian-pt') return { page: 'pendirian-pt', articleSlug: ARTICLES[0].slug };
  if (raw === 'tentang-kami') return { page: 'tentang-kami', articleSlug: ARTICLES[0].slug };
  if (raw === 'hubungi-kami') return { page: 'hubungi-kami', articleSlug: ARTICLES[0].slug };
  if (raw === 'edukasi') return { page: 'edukasi', articleSlug: ARTICLES[0].slug };
  if (raw === 'affiliate') return { page: 'affiliate', articleSlug: ARTICLES[0].slug };
  if (raw.startsWith('artikel/')) {
    const slug = raw.replace('artikel/', '');
    return { page: 'artikel-detail', articleSlug: slug || ARTICLES[0].slug };
  }
  return { page: 'home', articleSlug: ARTICLES[0].slug };
}

export default function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [articleSlug, setArticleSlug] = useState<string>(initial.articleSlug);
  const [activeToolTab, setActiveToolTab] = useState<LegalToolTab>('merek');
  const [preselectedService, setPreselectedService] = useState<string>('PT-Standar');

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      if (
        (window.location.hash &&
          ['#pendirian-pt', '#tentang-kami', '#hubungi-kami', '#edukasi', '#affiliate'].includes(
            window.location.hash
          )) ||
        window.location.hash.startsWith('#artikel/')
      ) {
        setCurrentPage(parsed.page);
        setArticleSlug(parsed.articleSlug);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, options?: NavigationOptions) => {
      if (options?.toolTab) {
        setActiveToolTab(options.toolTab);
      }
      if (options?.selectedService) {
        setPreselectedService(options.selectedService);
      }
      if (options?.articleSlug) {
        setArticleSlug(options.articleSlug);
      }

      const targetSlug = options?.articleSlug || articleSlug;
      setCurrentPage(page);

      if (page === 'home') {
        window.history.replaceState(null, '', '#');
      } else if (page === 'artikel-detail') {
        window.history.replaceState(null, '', `#artikel/${targetSlug}`);
      } else {
        window.history.replaceState(null, '', `#${page}`);
      }

      if (options?.anchorId) {
        setTimeout(() => {
          const el = document.getElementById(options.anchorId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [articleSlug]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            activeToolTab={activeToolTab}
            onToolTabChange={setActiveToolTab}
            preselectedService={preselectedService}
            onSelectService={setPreselectedService}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'pendirian-pt' && (
          <PendirianPTPage
            activeToolTab={activeToolTab}
            onToolTabChange={setActiveToolTab}
            preselectedService={preselectedService}
            onSelectService={setPreselectedService}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'tentang-kami' && (
          <AboutPage
            preselectedService={preselectedService}
            onSelectService={setPreselectedService}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'hubungi-kami' && (
          <ContactPage
            preselectedService={preselectedService}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'edukasi' && (
          <ArticlesPage
            preselectedService={preselectedService}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'artikel-detail' && (
          <ArticleDetailPage
            articleSlug={articleSlug}
            preselectedService={preselectedService}
            onSelectService={setPreselectedService}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'affiliate' && <AffiliatePage />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsApp />
    </div>
  );
}
