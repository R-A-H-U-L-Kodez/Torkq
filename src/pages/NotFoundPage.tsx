import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { TorkqMark } from '../components/TorkqLogo';
import type { PageKey } from '../seo/usePageSeo';

interface NotFoundPageProps {
  requestedPath: string;
  onNavigate: (page: PageKey, target?: string) => void;
  onOpenModal: (mode: 'demo' | 'signin') => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const QUICK_DESTINATIONS: {
  index: string;
  title: string;
  description: string;
  page: PageKey;
  target?: string;
}[] = [
  {
    index: '01',
    title: 'Platform Overview',
    description: 'Endpoint discovery, local Sentinel inspection, and policy controls.',
    page: 'home',
    target: 'platform',
  },
  {
    index: '02',
    title: 'Logical Architecture',
    description: 'How requests move from AI apps and SDKs to the central dashboard.',
    page: 'home',
    target: 'architecture',
  },
  {
    index: '03',
    title: 'About Torkq',
    description: 'Our mission, engineering principles, and leadership team.',
    page: 'about',
  },
  {
    index: '04',
    title: 'Journal',
    description: 'Engineering notes, governance guides, and threat research.',
    page: 'journal',
  },
];

export function NotFoundPage({ requestedPath, onNavigate, onOpenModal }: NotFoundPageProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    onNavigate('home');
  };

  const displayPath = requestedPath && requestedPath.length > 0 ? requestedPath : '/unknown';

  return (
    <div className="bg-[#051F16] text-white">
      <section
        data-nav-surface="dark"
        className="relative overflow-hidden bg-[#051F16] text-white pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 min-h-[calc(100vh-72px)] flex flex-col justify-center"
      >
        {/* Background dot grid and subtle scan beam matching Torkq dark sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[620px] hero-grid-pattern hero-grid-fade overflow-hidden"
        >
          <div
            className="hero-scan-beam h-24 w-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(185,245,75,0) 0%, rgba(185,245,75,0.08) 55%, rgba(185,245,75,0) 100%)',
            }}
          />
        </div>

        {/* Soft ambient forest glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full opacity-35 blur-[130px] hero-flare-right"
          style={{
            background:
              'radial-gradient(circle, rgba(185,245,75,0.68) 0%, rgba(28,120,58,0.4) 48%, rgba(5,31,22,0) 76%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-8 w-[420px] h-[420px] rounded-full opacity-28 blur-[130px] hero-flare-left"
          style={{
            background:
              'radial-gradient(circle, rgba(32,126,56,0.75) 0%, rgba(5,31,22,0) 75%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left column: clear copy and recovery actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-medium text-[#B9F54B] mb-4">
                Error 404 <span aria-hidden="true" className="text-white/30 mx-2">·</span> Page not found
              </p>

              <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white [text-wrap:balance]">
                This route stopped at the{' '}
                <span className="font-serif italic font-medium tracking-[0.01em] text-[#B9F54B]">
                  perimeter.
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-[#B5CCC2] leading-relaxed max-w-xl">
                We could not find a page at this address. It may have moved, expired, or been
                entered incorrectly. Choose a destination below to get back to Torkq.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B]"
                >
                  <span>Return to Home</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={handleGoBack}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>Go Back</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenModal('demo')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 py-3 text-sm font-medium text-[#D1E8DF] hover:text-[#B9F54B] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9F54B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B] rounded"
                >
                  <span>Request a Demo</span>
                </button>
              </div>
            </motion.div>

            {/* Right column: architectural 404 focal graphic */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl bg-[#041711]/90 border border-white/12 p-7 sm:p-9 backdrop-blur-md">
                <div className="flex items-center justify-center py-4 sm:py-6" aria-hidden="true">
                  <div className="flex items-center gap-3 sm:gap-4 select-none">
                    <span className="font-sans font-semibold text-[clamp(4.25rem,8vw,6.25rem)] leading-none tracking-[-0.05em] text-white tabular-nums">
                      4
                    </span>
                    <div className="relative flex items-center justify-center w-[74px] h-[74px] sm:w-[92px] sm:h-[92px] rounded-full border border-[#B9F54B]/55 bg-[#062118]">
                      <TorkqMark className="w-9 h-9 sm:w-11 sm:h-11" color="#B9F54B" />
                    </div>
                    <span className="font-sans font-semibold text-[clamp(4.25rem,8vw,6.25rem)] leading-none tracking-[-0.05em] text-white tabular-nums">
                      4
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-white/10 space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[#8DA99D] shrink-0">Requested path</span>
                    <span
                      title={displayPath}
                      className="font-mono text-xs sm:text-[13px] text-[#E6F4EE] truncate max-w-[260px] text-right"
                    >
                      {displayPath}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[#8DA99D] shrink-0">Resolution</span>
                    <span className="text-[#B9F54B] font-medium text-right">
                      No matching route
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quiet hairline directory for quick navigation */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
            className="mt-14 sm:mt-16 border-t border-white/12 pt-8"
          >
            <p className="text-sm font-medium text-[#A5BDB3] mb-6">
              Popular destinations
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/10 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
              {QUICK_DESTINATIONS.map((item, idx) => {
                const smBorders = [
                  idx >= 2 ? 'sm:border-t lg:border-t-0 sm:border-white/10' : '',
                  idx % 2 === 1 ? 'sm:border-l lg:border-l-0 sm:border-white/10' : '',
                ].join(' ');

                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => onNavigate(item.page, item.target)}
                    className={`group text-left py-6 px-4 sm:px-5 lg:px-6 hover:bg-white/[0.03] transition-colors flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B9F54B] ${smBorders}`}
                  >
                    <div className="flex items-center justify-between gap-3 w-full">
                      <span className="font-mono text-xs text-[#8DA99D] tabular-nums">
                        {item.index}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#8DA99D] group-hover:text-[#B9F54B] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <div>
                      <span className="block text-[15px] font-semibold text-white group-hover:text-[#B9F54B] transition-colors">
                        {item.title}
                      </span>
                      <span className="mt-1.5 block text-sm text-[#A5BDB3] leading-relaxed">
                        {item.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
