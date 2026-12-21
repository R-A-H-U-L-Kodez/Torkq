import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { TorkqMark, TorkqWordmark } from './TorkqLogo';
import type { PageKey } from '../seo/usePageSeo';

interface NavbarProps {
  onOpenModal: (mode: 'demo' | 'signin') => void;
  currentPage: PageKey;
  onNavigate: (page: PageKey, sectionId?: string) => void;
}

const NAV_LINKS: { label: string; href: string; id: string; page?: PageKey }[] = [
  { label: 'Platform', href: '#platform', id: 'platform' },
  { label: 'Architecture', href: '#architecture', id: 'architecture' },
  { label: 'Solutions', href: '#solutions', id: 'solutions' },
  { label: 'Providers', href: '#integrations', id: 'integrations' },
  { label: 'Pricing', href: '#pricing', id: 'pricing' },
  { label: 'About', href: '#about', id: 'about', page: 'about' },
];

type NavAppearance = 'top-dark' | 'top-light' | 'frosted-dark' | 'frosted-light';

export function Navbar({ onOpenModal, currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appearance, setAppearance] = useState<NavAppearance>('top-light');
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    let rafId = 0;

    const evaluateNavState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const probeY = 36;

      // Determine whether the navbar currently sits over a full-bleed dark surface
      const darkSurfaces = document.querySelectorAll<HTMLElement>('[data-nav-surface="dark"]');
      let overDark = false;
      darkSurfaces.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
        }
      });

      if (scrollY < 24 && overDark) {
        setAppearance('top-dark');
      } else if (scrollY < 24 && !overDark) {
        setAppearance('top-light');
      } else if (overDark) {
        setAppearance('frosted-dark');
      } else {
        setAppearance('frosted-light');
      }

      // Track active anchored section for subtle link highlighting
      let current = '';
      if (currentPage === 'about') {
        current = 'about';
      } else if (currentPage === 'home') {
        for (const link of NAV_LINKS) {
          if (link.page) continue;
          const section = document.getElementById(link.id);
          if (!section) continue;
          const rect = section.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom > 140) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    const scheduleEvaluation = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateNavState);
      }
    };

    evaluateNavState();
    const rafInit = window.requestAnimationFrame(evaluateNavState);
    window.addEventListener('scroll', scheduleEvaluation, { passive: true });
    window.addEventListener('resize', scheduleEvaluation, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(rafInit);
      window.removeEventListener('scroll', scheduleEvaluation);
      window.removeEventListener('resize', scheduleEvaluation);
    };
  }, [currentPage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isLight = appearance === 'frosted-light' || appearance === 'top-light';

  const headerSurfaceClasses =
    appearance === 'top-dark' || appearance === 'top-light'
      ? 'bg-transparent border-transparent'
      : appearance === 'frosted-dark'
        ? 'bg-[#051F16]/85 backdrop-blur-xl border-white/10 shadow-[0_8px_28px_rgba(4,23,17,0.28)]'
        : 'bg-white/90 backdrop-blur-xl border-slate-200/80 shadow-[0_6px_24px_rgba(13,30,23,0.06)]';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow,color] duration-300 ${headerSurfaceClasses}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Mobile/Tablet Menu Trigger + Brand Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 -ml-2 transition-colors rounded-lg focus-visible:outline-2 ${
              isLight
                ? 'text-[#0D1E17] hover:text-[#153D2C] focus-visible:outline-[#0D1E17]'
                : 'text-white/90 hover:text-[#B9F54B] focus-visible:outline-[#B9F54B]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#home"
            aria-label="Torkq"
            onClick={(e) => {
              if (currentPage !== 'home') {
                e.preventDefault();
                onNavigate('home');
              }
            }}
            className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
              isLight
                ? 'text-[#0D1E17] focus-visible:outline-[#0D1E17]'
                : 'text-white focus-visible:outline-[#B9F54B]'
            }`}
          >
            <TorkqMark
              className="w-6 h-6 shrink-0 transition-colors duration-200"
              color={isLight ? '#051F16' : '#B9F54B'}
            />
            <TorkqWordmark
              className="h-[22px] w-auto translate-y-[2px]"
              color="currentColor"
            />
          </a>
        </div>

        {/* Zone 2: Primary Navigation Links (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (link.page) {
                    e.preventDefault();
                    onNavigate(link.page);
                  } else if (currentPage !== 'home') {
                    e.preventDefault();
                    onNavigate('home', link.id);
                  }
                }}
                className={`transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-4 ${
                  isLight
                    ? isActive
                      ? 'text-[#0D1E17] font-semibold underline decoration-[#153D2C] decoration-2'
                      : 'text-[#0D1E17]/75 hover:text-[#0D1E17] hover:underline decoration-[#153D2C]/50'
                    : isActive
                      ? 'text-white font-semibold underline decoration-[#B9F54B] decoration-2'
                      : 'text-white/75 hover:text-white hover:underline decoration-[#B9F54B]/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Action Controls */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('demo')}
            className={`inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isLight
                ? 'bg-[#051F16] hover:bg-[#0B3325] text-[#B9F54B] focus-visible:outline-[#051F16]'
                : 'bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] focus-visible:outline-[#B9F54B]'
            }`}
          >
            <span>Request a Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden absolute inset-x-0 top-16 sm:top-[72px] backdrop-blur-xl border-b px-5 sm:px-8 py-5 shadow-2xl transition-colors duration-200 ${
            isLight
              ? 'bg-white/95 border-slate-200/80 text-[#0D1E17]'
              : 'bg-[#051F16]/96 border-white/10 text-white'
          }`}
        >
          <nav className="max-w-7xl mx-auto flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    if (link.page) {
                      e.preventDefault();
                      onNavigate(link.page);
                    } else if (currentPage !== 'home') {
                      e.preventDefault();
                      onNavigate('home', link.id);
                    }
                  }}
                  className={`py-3 min-h-[44px] flex items-center text-base font-medium border-b transition-colors ${
                    isLight
                      ? isActive
                        ? 'text-[#0D1E17] font-semibold border-slate-200'
                        : 'text-[#3B4E46] hover:text-[#0D1E17] border-slate-200/70'
                      : isActive
                        ? 'text-[#B9F54B] font-semibold border-white/[0.06]'
                        : 'text-white/85 hover:text-[#B9F54B] border-white/[0.06]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('demo');
                }}
                className="flex-1 min-h-[44px] py-2.5 px-4 rounded-lg text-sm font-semibold bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] transition-colors"
              >
                Request a Demo
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
