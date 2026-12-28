import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { SiteFooter } from './components/SiteFooter';
import { AuthModal } from './components/AuthModal';
import type { SolutionKey } from './components/LandingSections';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { AboutPage } from './pages/AboutPage';
import { DemoLeadsPage } from './pages/DemoLeadsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getJournalArticleBySlug } from './data/journal';
import { usePageSeo, type PageKey } from './seo/usePageSeo';

interface RouteState {
  page: PageKey;
  articleSlug: string | null;
  requestedPath: string;
}

const VALID_HOME_HASHES = new Set([
  '',
  '#',
  '#home',
  '#platform',
  '#endpoint-detection',
  '#architecture',
  '#solutions',
  '#integrations',
  '#deployment',
  '#pricing',
  '#faq',
]);

function getRouteFromLocation(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home', articleSlug: null, requestedPath: '/' };
  }

  const pathname = window.location.pathname;
  const hash = window.location.hash;
  const requestedPath = `${pathname}${hash}`;
  const isRootPath = pathname === '/' || pathname === '' || pathname === '/index.html';

  if (hash === '#about' || hash === '#about/') {
    return { page: 'about', articleSlug: null, requestedPath };
  }
  if (hash === '#leads' || hash === '#leads/') {
    return { page: 'leads', articleSlug: null, requestedPath };
  }
  if (hash === '#journal' || hash === '#journal/') {
    return { page: 'journal', articleSlug: null, requestedPath };
  }
  if (hash.startsWith('#journal/')) {
    const slug = hash.slice('#journal/'.length).trim();
    if (!slug) {
      return { page: 'journal', articleSlug: null, requestedPath };
    }
    if (getJournalArticleBySlug(slug)) {
      return { page: 'journal', articleSlug: slug, requestedPath };
    }
    return { page: 'notfound', articleSlug: null, requestedPath };
  }

  if (pathname === '/about' || pathname === '/about/') {
    return { page: 'about', articleSlug: null, requestedPath };
  }
  if (pathname === '/leads' || pathname === '/leads/') {
    return { page: 'leads', articleSlug: null, requestedPath };
  }
  if (pathname === '/journal' || pathname === '/journal/') {
    return { page: 'journal', articleSlug: null, requestedPath };
  }
  if (pathname.startsWith('/journal/')) {
    const slug = pathname.slice('/journal/'.length).trim();
    if (!slug) {
      return { page: 'journal', articleSlug: null, requestedPath };
    }
    if (getJournalArticleBySlug(slug)) {
      return { page: 'journal', articleSlug: slug, requestedPath };
    }
    return { page: 'notfound', articleSlug: null, requestedPath };
  }

  if (isRootPath && VALID_HOME_HASHES.has(hash)) {
    return { page: 'home', articleSlug: null, requestedPath };
  }

  return { page: 'notfound', articleSlug: null, requestedPath };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(getRouteFromLocation);
  const [activeSolution, setActiveSolution] = useState<SolutionKey>('dlp');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'demo' | 'signin'>('demo');
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);

  usePageSeo(route);

  useEffect(() => {
    const syncFromLocation = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const handleNavigate = useCallback((page: PageKey, target?: string) => {
    const pathname = window.location.pathname;
    const isNonRootPath = pathname !== '/' && pathname !== '' && pathname !== '/index.html';

    if (page === 'notfound') {
      const requestedPath = `${pathname}#404`;
      setRoute({ page: 'notfound', articleSlug: null, requestedPath });
      if (window.location.hash !== '#404') {
        window.history.pushState(null, '', '#404');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'about') {
      setRoute({ page: 'about', articleSlug: null, requestedPath: '/#about' });
      const nextUrl = isNonRootPath ? '/#about' : '#about';
      if (isNonRootPath || window.location.hash !== '#about') {
        window.history.pushState(null, '', nextUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'leads') {
      setRoute({ page: 'leads', articleSlug: null, requestedPath: '/#leads' });
      const nextUrl = isNonRootPath ? '/#leads' : '#leads';
      if (isNonRootPath || window.location.hash !== '#leads') {
        window.history.pushState(null, '', nextUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'journal') {
      const slug = target || null;
      const nextHash = slug ? `#journal/${slug}` : '#journal';
      const nextUrl = isNonRootPath ? `/${nextHash}` : nextHash;
      setRoute({ page: 'journal', articleSlug: slug, requestedPath: `/${nextHash}` });
      if (isNonRootPath || window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const nextHash = target ? `#${target}` : '#home';
    setRoute({ page: 'home', articleSlug: null, requestedPath: `/${nextHash}` });
    if (isNonRootPath) {
      window.history.pushState(null, '', `/${nextHash}`);
    } else if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    window.requestAnimationFrame(() => {
      if (target) {
        const el = document.getElementById(target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const handleOpenModal = (mode: 'demo' | 'signin', plan?: string) => {
    setModalMode(mode);
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#111716]">
      <Navbar
        currentPage={route.page}
        onNavigate={handleNavigate}
        onOpenModal={(mode) => handleOpenModal(mode)}
      />

      <main>
        {route.page === 'about' ? (
          <AboutPage
            onNavigateHome={() => handleNavigate('home')}
            onNavigateJournal={() => handleNavigate('journal')}
            onOpenModal={(mode) => handleOpenModal(mode)}
          />
        ) : route.page === 'journal' ? (
          <JournalPage
            activeSlug={route.articleSlug}
            onSelectArticle={(slug) => handleNavigate('journal', slug ?? undefined)}
            onNavigateHome={() => handleNavigate('home')}
            onOpenModal={(mode) => handleOpenModal(mode)}
          />
        ) : route.page === 'leads' ? (
          <DemoLeadsPage
            onNavigateHome={() => handleNavigate('home')}
            onOpenDemoModal={() => handleOpenModal('demo')}
          />
        ) : route.page === 'notfound' ? (
          <NotFoundPage
            requestedPath={route.requestedPath}
            onNavigate={handleNavigate}
            onOpenModal={(mode) => handleOpenModal(mode)}
          />
        ) : (
          <HomePage
            onOpenModal={handleOpenModal}
            activeSolution={activeSolution}
            onSelectSolution={setActiveSolution}
          />
        )}
      </main>

      <SiteFooter
        onNavigate={handleNavigate}
        onSelectSolution={setActiveSolution}
        onOpenModal={(mode) => handleOpenModal(mode)}
      />

      <AuthModal
        open={modalOpen}
        mode={modalMode}
        selectedPlan={selectedPlan}
        onClose={() => setModalOpen(false)}
        onSwitchMode={(newMode) => setModalMode(newMode)}
        onOpenLeads={() => handleNavigate('leads')}
      />
    </div>
  );
}
