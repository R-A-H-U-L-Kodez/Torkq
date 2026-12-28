import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DashboardPreview } from './DashboardPreview';

interface HeroSectionProps {
  onOpenModal: (mode: 'demo' | 'signin', selectedPlan?: string) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section
      id="home"
      data-nav-surface="dark"
      className="relative overflow-hidden bg-[#051F16] text-white pt-16 sm:pt-[72px]"
    >
      {/* Subtle Architectural Grid Mesh + Security Inspection Scan Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-[580px] hero-grid-pattern hero-grid-fade overflow-hidden"
      >
        <div
          className="hero-scan-beam h-24 w-full"
          style={{
            background:
              'linear-gradient(to bottom, rgba(185,245,75,0) 0%, rgba(185,245,75,0.09) 55%, rgba(185,245,75,0) 100%)',
          }}
        />
      </div>

      {/* Luminous Lime-Emerald Ambient Flares with Gentle Drift */}
      <div
        aria-hidden="true"
        className="hero-flare-left pointer-events-none absolute -left-40 sm:-left-36 bottom-0 w-[340px] sm:w-[520px] lg:w-[560px] h-[340px] sm:h-[520px] lg:h-[560px] rounded-full blur-[110px] sm:blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(169,240,62,0.85) 0%, rgba(32,126,56,0.45) 45%, rgba(5,31,22,0) 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hero-flare-right pointer-events-none absolute -right-36 sm:-right-32 bottom-0 w-[340px] sm:w-[520px] lg:w-[560px] h-[340px] sm:h-[520px] lg:h-[560px] rounded-full blur-[110px] sm:blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(185,245,75,0.85) 0%, rgba(28,120,58,0.45) 45%, rgba(5,31,22,0) 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-24 w-[420px] sm:w-[640px] h-[240px] sm:h-[300px] rounded-full opacity-25 blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(56,161,89,0.5) 0%, rgba(5,31,22,0) 70%)',
        }}
      />

      {/* Centered Hero Copy */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-14 lg:pb-16 text-center">
        <h1 className="hero-enter hero-enter-delay-1 text-[clamp(2.25rem,5.4vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white [text-wrap:balance]">
          Secure every
          <span className="block mt-1">
            interaction{' '}
            <span className="font-serif italic font-medium text-[#B9F54B] tracking-[-0.01em]">
              with AI.
            </span>
          </span>
        </h1>

        <p className="hero-enter hero-enter-delay-2 mt-4 sm:mt-5 max-w-2xl mx-auto text-sm sm:text-[15.5px] leading-relaxed text-[#A5BDB3]">
          Torkq identifies AI apps, agents, and SDK programs on endpoints, inspects supported
          requests with its local Sentinel engine, and reports activity and security events to one
          central dashboard.
        </p>

        {/* Primary & Secondary Hero CTAs */}
        <div className="hero-enter hero-enter-delay-3 mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-sm sm:max-w-none mx-auto">
          <button
            type="button"
            onClick={() => onOpenModal('demo')}
            className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B]"
          >
            <span>Request a Demo</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <a
            href="#platform"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-white hover:bg-[#EFF5F2] text-[#052017] text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Explore Platform</span>
          </a>
        </div>

        {/* Technical Identifiers */}
        <div className="hero-enter hero-enter-delay-4 mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-[#9BB5AA]">
          <span>Endpoint AI discovery</span>
          <span aria-hidden="true" className="text-[#B9F54B]/50">
            ·
          </span>
          <span>Local Sentinel engine</span>
          <span aria-hidden="true" className="text-[#B9F54B]/50">
            ·
          </span>
          <span>Central admin dashboard</span>
        </div>
      </div>

      {/* Interactive AI Gateway Dashboard Mockup */}
      <div className="hero-dashboard-enter relative z-10 mt-1 sm:mt-2">
        <DashboardPreview />
      </div>
    </section>
  );
}
