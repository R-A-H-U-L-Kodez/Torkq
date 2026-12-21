import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { SiteFooter } from './components/SiteFooter';
import { AuthModal } from './components/AuthModal';
import type { SolutionKey } from './components/LandingSections';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { AboutPage } from './pages/AboutPage';
import { usePageSeo, type PageKey } from './seo/usePageSeo';

interface RouteState {
  page: PageKey;
  articleSlug: string | null;
}

function getRouteFromLocation(): RouteState {
  if (typeof window === 'undefined') return { page: 'home', articleSlug: null };

  const hash = window.location.hash;
  if (hash === '#about' || hash === '#about/') {
    return { page: 'about', articleSlug: null };
  }
  if (hash === '#journal' || hash === '#journal/') {
    return { page: 'journal', articleSlug: null };
  }
  if (hash.startsWith('#journal/')) {
    const slug = hash.slice('#journal/'.length).trim();
    return { page: 'journal', articleSlug: slug || null };
  }

  const pathname = window.location.pathname;
  if (pathname === '/about' || pathname === '/about/') {
    return { page: 'about', articleSlug: null };
  }
  if (pathname === '/journal' || pathname === '/journal/') {
    return { page: 'journal', articleSlug: null };
  }
  if (pathname.startsWith('/journal/')) {
    const slug = pathname.slice('/journal/'.length).trim();
    return { page: 'journal', articleSlug: slug || null };
  }

  return { page: 'home', articleSlug: null };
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
    if (page === 'about') {
      setRoute({ page: 'about', articleSlug: null });
      if (window.location.hash !== '#about') {
        window.history.pushState(null, '', '#about');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'journal') {
      const slug = target || null;
      const nextHash = slug ? `#journal/${slug}` : '#journal';
      setRoute({ page: 'journal', articleSlug: slug });
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setRoute({ page: 'home', articleSlug: null });
    const nextHash = target ? `#${target}` : '#home';
    if (
      window.location.pathname.startsWith('/journal') ||
      window.location.pathname.startsWith('/about')
    ) {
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
      />
    </div>
  );
}
