import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  KeyRound,
  Lock,
  Mail,
  Plus,
  ShieldAlert,
} from 'lucide-react';
import { TorkqMark } from '../components/TorkqLogo';

interface AboutPageProps {
  onNavigateHome: () => void;
  onNavigateJournal: () => void;
  onOpenModal: (mode: 'demo' | 'signin') => void;
}

type StalemateMode = 'ban' | 'unprotected' | 'torkq';
type SectorKey = 'fintech' | 'healthcare' | 'saas';

const STALEMATE_MODES: Record<
  StalemateMode,
  {
    label: string;
    shortTag: string;
    packetText: string;
    egressText: string;
    outcome: string;
    tone: 'blocked' | 'exposed' | 'protected';
  }
> = {
  ban: {
    label: 'Ban AI',
    shortTag: 'Blocked at firewall',
    packetText: 'Prompt blocked',
    egressText: 'Shadow AI workaround',
    outcome: 'Engineering velocity stalls; teams fall back to unmanaged personal accounts.',
    tone: 'blocked',
  },
  unprotected: {
    label: 'No Gateway',
    shortTag: 'Direct unguarded egress',
    packetText: 'SSN 412-00-9918',
    egressText: 'SSN 412-00-9918',
    outcome: 'Regulated PII, credentials, and source code leave your perimeter raw.',
    tone: 'exposed',
  },
  torkq: {
    label: 'With Torkq',
    shortTag: 'Zero unredacted egress',
    packetText: 'SSN 412-00-9918',
    egressText: '[SSN_TOKEN_1]',
    outcome: 'Sensitive fields stay vaulted locally while teams use 100+ AI providers safely.',
    tone: 'protected',
  },
};

const ENGINEERING_PRINCIPLES = [
  {
    index: '01',
    title: 'Deterministic control over guesswork',
    description:
      'Detect, vault, and redact sensitive data locally before any prompt crosses your network boundary.',
  },
  {
    index: '02',
    title: 'Sovereignty by default',
    description:
      'Prompts, encryption keys, and audit trails stay inside your perimeter—never persisted on a vendor’s disk.',
  },
  {
    index: '03',
    title: 'Invisible to engineers',
    description:
      'Governance operates inline at the gateway so security protects workflows without application rewrites.',
  },
  {
    index: '04',
    title: 'Model independence',
    description:
      'One policy layer that outlasts any single LLM vendor across commercial, cloud, and self-hosted models.',
  },
];

const CORE_VALUES = [
  {
    code: '01' as const,
    title: 'Clarity Over Claims',
    description: 'Exact boundaries on what stays in RAM, in your VPC, and on the wire.',
  },
  {
    code: '02' as const,
    title: 'Proof Over Trust',
    description: 'Deterministic, inspectable audit evidence for every inline decision.',
  },
  {
    code: '03' as const,
    title: 'Zero Workflow Friction',
    description: 'Sub-millisecond proxy controls engineers never need to work around.',
  },
  {
    code: '04' as const,
    title: 'Strict Data Stewardship',
    description: 'Prompts and keys stay yours—never retained or used for training.',
  },
];

function ValueGlyph({ code }: { code: '01' | '02' | '03' | '04' }) {
  if (code === '01') {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <circle
          cx="18"
          cy="18"
          r="13"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        <path d="M18 4V32" stroke="#B9F54B" strokeWidth="1.5" />
        <path d="M18 9A9 9 0 0 1 18 27" stroke="rgba(255,255,255,0.82)" strokeWidth="1.4" />
        <circle cx="18" cy="18" r="2.75" fill="#B9F54B" />
      </svg>
    );
  }
  if (code === '02') {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <path d="M18 4L31 18L18 32L5 18L18 4Z" stroke="rgba(255,255,255,0.28)" strokeWidth="1.25" />
        <path
          d="M18 10L25 18L18 26L11 18L18 10Z"
          stroke="rgba(255,255,255,0.68)"
          strokeWidth="1.25"
        />
        <path
          d="M14.5 18.2L17 20.7L22 15.3"
          stroke="#B9F54B"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
    );
  }
  if (code === '03') {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
        <line x1="4" y1="11" x2="32" y2="11" stroke="rgba(255,255,255,0.26)" strokeWidth="1.25" />
        <line x1="4" y1="25" x2="32" y2="25" stroke="rgba(255,255,255,0.26)" strokeWidth="1.25" />
        <line x1="6" y1="18" x2="29" y2="18" stroke="#B9F54B" strokeWidth="1.5" />
        <path
          d="M23.5 13.5L29 18L23.5 22.5"
          stroke="#B9F54B"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
      <path d="M12 6H6V30H12" stroke="rgba(255,255,255,0.58)" strokeWidth="1.4" />
      <path d="M24 6H30V30H24" stroke="rgba(255,255,255,0.58)" strokeWidth="1.4" />
      <circle cx="18" cy="18" r="6" stroke="#B9F54B" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="2" fill="#B9F54B" />
    </svg>
  );
}

interface LeaderProfile {
  initials: string;
  name: string;
  role: string;
  credentials: string;
  focus: string;
  linkedin: string;
  avatarUrl?: string;
}

const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    initials: 'RB',
    name: 'Rahul B',
    role: 'Executive Chairman',
    credentials:
      'Guides long-term company direction, executive oversight, and strategic AI governance initiatives across enterprise deployments.',
    focus: 'Leadership · Strategy & Governance',
    linkedin: 'https://www.linkedin.com/company/torkq',
    avatarUrl: '/assets/aistudio/0a1ef191-be64-4ff8-b4c5-c72c7fd1b57f_3ca3faba.jpg',
  },
  {
    initials: 'DK',
    name: 'Deepakumar',
    role: 'Chief Executive Officer',
    credentials:
      'Leads company vision, product direction, and enterprise customer growth across global regulated industries.',
    focus: 'Strategy · Product & Growth',
    linkedin: 'https://www.linkedin.com/company/torkq',
    avatarUrl: '/assets/aistudio/deepakumar_framed.jpg',
  },
  {
    initials: 'SS',
    name: 'Sanjay S',
    role: 'Chief Operating Officer',
    credentials:
      'Oversees enterprise operations, compliance alignment, and customer delivery across cloud and VPC environments.',
    focus: 'Operations · Compliance & Delivery',
    linkedin: 'https://www.linkedin.com/company/torkq',
    avatarUrl: '/assets/aistudio/b4c2342e-60f0-40c1-a5af-16bbdc9ca67d_0bd0f7a2.jpg',
  },
  {
    initials: 'LR',
    name: 'Lebi Raja',
    role: 'Chief Technology Officer',
    credentials:
      'Architects the low-latency inline proxy runtime, deterministic PII vaulting engine, and prompt-injection defense pipeline.',
    focus: 'Systems Architecture · Threat Detection',
    linkedin: 'https://www.linkedin.com/company/torkq',
    avatarUrl: '/assets/aistudio/lebi_framed.jpg',
  },
];

const SECTORS: Record<
  SectorKey,
  {
    label: string;
    headline: string;
    summary: string;
    boundary: string;
    guardedFields: string[];
    action: string;
  }
> = {
  fintech: {
    label: 'Fintech',
    headline: 'Regulated payment & account workflows',
    summary:
      'Mask account identifiers and wire details locally before prompts reach external models, with verifiable SIEM audit trails.',
    boundary: 'Hybrid VPC · Zero Raw PII Egress',
    guardedFields: ['IBAN & Routing', 'Account Numbers', 'Customer PII'],
    action: 'Redact locally → restore authorized reply',
  },
  healthcare: {
    label: 'Healthcare',
    headline: 'Clinical & patient data sovereignty',
    summary:
      'Strip PHI deterministically inline or route regulated workloads strictly to approved private models inside your own VPC.',
    boundary: 'Self-Hosted VPC · Customer Perimeter',
    guardedFields: ['Patient PHI', 'MRN Identifiers', 'Clinical Notes'],
    action: 'Enforce private VPC model routing',
  },
  saas: {
    label: 'Enterprise SaaS',
    headline: 'Engineering & tenant IP protection',
    summary:
      'Eliminate shadow AI across 100+ providers while stopping API keys, source code, and tenant records from leaking.',
    boundary: 'Managed Cloud or Hybrid',
    guardedFields: ['API Secrets', 'Source Code', 'Tenant Records'],
    action: 'Inspect & govern across 100+ AI APIs',
  },
};

const CONTACT_CHANNELS = [
  {
    label: 'Operating Footprint',
    value: 'Remote-first · Serving global enterprises',
    copyValue: null,
    href: null,
  },
  {
    label: 'Enterprise',
    value: 'enterprise@torkq.com',
    copyValue: 'enterprise@torkq.com',
    href: 'mailto:enterprise@torkq.com',
  },
  {
    label: 'Security & Disclosure',
    value: 'security@torkq.com',
    copyValue: 'security@torkq.com',
    href: 'mailto:security@torkq.com',
  },
  {
    label: 'General',
    value: 'hello@torkq.com',
    copyValue: 'hello@torkq.com',
    href: 'mailto:hello@torkq.com',
  },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

function EmeraldSculpture({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="torkq-trust-orb-core" cx="48%" cy="42%" r="54%">
          <stop offset="0%" stopColor="#B9F54B" stopOpacity="0.45" />
          <stop offset="40%" stopColor="#16A34A" stopOpacity="0.32" />
          <stop offset="72%" stopColor="#0A3D29" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#051F16" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="torkq-trust-orb-rim" x1="15%" y1="12%" x2="88%" y2="86%">
          <stop offset="0%" stopColor="#B9F54B" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#22C55E" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#0D573A" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="torkq-trust-orb-inner" x1="80%" y1="15%" x2="22%" y2="90%">
          <stop offset="0%" stopColor="#B9F54B" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#10B981" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#051F16" stopOpacity="0.85" />
        </linearGradient>
        <filter id="torkq-trust-orb-blur" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id="torkq-trust-orb-soft" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <ellipse
        cx="322"
        cy="266"
        rx="235"
        ry="198"
        fill="url(#torkq-trust-orb-core)"
        filter="url(#torkq-trust-orb-blur)"
      />
      <path
        d="M176 92C258 38 408 48 486 126C564 204 548 338 474 416C404 490 264 504 182 436C100 368 94 146 176 92Z"
        fill="#072B1E"
        fillOpacity="0.78"
        stroke="url(#torkq-trust-orb-rim)"
        strokeWidth="2.2"
      />
      <path
        d="M184 102C262 52 400 62 474 134C546 204 532 328 464 402"
        stroke="url(#torkq-trust-orb-rim)"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.45"
        filter="url(#torkq-trust-orb-soft)"
      />
      <path
        d="M210 182C268 118 384 114 444 182C504 250 484 364 398 404C316 442 204 408 176 326C154 260 166 230 210 182Z"
        fill="url(#torkq-trust-orb-inner)"
        fillOpacity="0.42"
        stroke="#B9F54B"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <path
        d="M242 162C302 128 386 146 426 204C458 250 450 322 396 364"
        stroke="#B9F54B"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AboutPage({
  onNavigateHome,
  onNavigateJournal,
  onOpenModal,
}: AboutPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stalemateMode, setStalemateMode] = useState<StalemateMode>('torkq');
  const [activeSector, setActiveSector] = useState<SectorKey>('fintech');
  const [expandedLeader, setExpandedLeader] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, value: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  const currentStalemate = STALEMATE_MODES[stalemateMode];
  const currentSector = SECTORS[activeSector];

  return (
    <div className="bg-white text-[#0B1C15]">
      {/* 1. HERO — DEEP FOREST GREEN CANVAS + SHARED-U ABOUT/US LOCKUP + BOUNDARY SIMULATOR */}
      <section
        id="about-top"
        data-nav-surface="dark"
        className="relative overflow-hidden bg-[#051F16] text-white pt-20 sm:pt-24 lg:pt-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] hero-grid-pattern hero-grid-fade overflow-hidden"
        >
          <div
            className="hero-scan-beam h-24 w-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(185,245,75,0) 0%, rgba(185,245,75,0.08) 55%, rgba(185,245,75,0) 100%)',
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6%] w-[520px] h-[520px] rounded-full opacity-35 blur-[130px] hero-flare-right"
          style={{
            background:
              'radial-gradient(circle, rgba(185,245,75,0.7) 0%, rgba(28,120,58,0.4) 48%, rgba(5,31,22,0) 76%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-36 bottom-0 w-[440px] h-[440px] rounded-full opacity-30 blur-[130px] hero-flare-left"
          style={{
            background:
              'radial-gradient(circle, rgba(32,126,56,0.75) 0%, rgba(5,31,22,0) 75%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16 sm:pb-20 lg:pb-24">
          {/* Upper Hero Stage: Shared-U ABOUT/US Poster + Builder Story */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: Razor-Sharp Shared-U ABOUT / US Vector Poster */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="lg:col-span-6 relative"
            >
              <div className="relative w-full max-w-[460px] mx-auto lg:mx-0">
                <svg
                  viewBox="0 0 600 410"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="About Us"
                  className="relative z-10 w-full h-auto block overflow-visible"
                >
                  <defs>
                    <linearGradient id="torkq-aboutus-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="55%" stopColor="#D9FB94" />
                      <stop offset="100%" stopColor="#B9F54B" />
                    </linearGradient>
                  </defs>
                  <motion.g
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: EASE_OUT }}
                    fill="#FFFFFF"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M 50 20 L 80 20 L 118 200 L 89 200 L 81 160 L 49 160 L 41 200 L 12 200 Z M 65 56 L 54 134 L 76 134 Z"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M 138 20 L 194 20 C 220 20, 232 34, 232 62 C 232 82, 224 96, 211 103 C 228 110, 238 126, 238 152 C 238 184, 222 200, 194 200 L 138 200 Z M 165 45 L 188 45 C 199 45, 205 52, 205 66 C 205 80, 199 88, 188 88 L 165 88 Z M 165 114 L 190 114 C 203 114, 210 123, 210 144 C 210 165, 203 174, 190 174 L 165 174 Z"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M 307 20 C 338 20, 356 38, 356 68 L 356 152 C 356 182, 338 200, 307 200 C 276 200, 258 182, 258 152 L 258 68 C 258 38, 276 20, 307 20 Z M 307 46 C 321 46, 329 54, 329 69 L 329 151 C 329 166, 321 174, 307 174 C 293 174, 285 166, 285 151 L 285 69 C 285 54, 293 46, 307 46 Z"
                    />
                    <path d="M 492 20 L 588 20 L 588 46 L 553.5 46 L 553.5 200 L 526.5 200 L 526.5 46 L 492 46 Z" />
                  </motion.g>

                  <motion.path
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT }}
                    d="M 378 20 L 405 20 L 405 341 C 405 356, 413 364, 427 364 C 441 364, 449 356, 449 341 L 449 20 L 476 20 L 476 342 C 476 372, 458 390, 427 390 C 396 390, 378 372, 378 342 Z"
                    fill="url(#torkq-aboutus-grad)"
                  />

                  <motion.path
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT }}
                    d="M 574 268 C 574 242, 560 229, 541 229 C 522 229, 508 242, 508 263 C 508 286, 524 296, 543 305 C 562 314, 574 326, 574 348 C 574 366, 560 377, 541 377 C 522 377, 508 364, 508 340"
                    stroke="url(#torkq-aboutus-grad)"
                    strokeWidth="26"
                    strokeLinecap="butt"
                    fill="none"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Right: Direct Builder Story */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
              className="lg:col-span-6 lg:pl-4"
            >
              <h1 className="text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.09] tracking-[-0.025em] text-white [text-wrap:balance]">
                We built Torkq to end the enterprise{' '}
                <span className="font-serif italic font-medium tracking-[0.01em] text-[#B9F54B]">
                  AI stalemate.
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-[17px] text-[#B5CCC2] leading-relaxed max-w-lg">
                Torkq identifies AI apps, agents, and SDK programs on endpoints, inspects supported
                requests locally with Sentinel, and reports activity and security events to a
                central dashboard for administrators.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  onClick={() => onOpenModal('demo')}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B]"
                >
                  <span>Request a Demo</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </motion.button>
                <button
                  type="button"
                  onClick={onNavigateJournal}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 text-white text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Read the Journal</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Hero Bar: Interactive Boundary Simulator */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
            className="mt-12 sm:mt-16 rounded-2xl bg-[#041711]/90 border border-white/12 p-5 sm:p-6 backdrop-blur-md"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left: Posture Switcher & Outcome */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div
                    role="tablist"
                    aria-label="Compare enterprise AI posture"
                    className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#08291E] border border-white/10"
                  >
                    {(['ban', 'unprotected', 'torkq'] as StalemateMode[]).map((mode) => {
                      const active = stalemateMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setStalemateMode(mode)}
                          className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                            active ? 'text-[#052017]' : 'text-[#A5BDB3] hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="stalemate-tab-bg"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-lg bg-[#B9F54B]"
                            />
                          )}
                          <span className="relative z-10">{STALEMATE_MODES[mode].label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="font-mono text-[11px] text-[#8DA99D]">
                    {currentStalemate.shortTag}
                  </span>
                </div>

                <div className="min-h-[40px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={stalemateMode}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="text-xs sm:text-[14px] text-[#D1E8DF] leading-relaxed"
                    >
                      {currentStalemate.outcome}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right: Live Boundary Track + Traveling Payload Beam */}
              <div className="lg:col-span-7 rounded-xl bg-[#062118] border border-white/10 p-4 overflow-hidden">
                <div className="grid grid-cols-3 items-center gap-2 text-center">
                  <div className="rounded-lg bg-white/[0.04] border border-white/10 px-2.5 py-2.5">
                    <div className="font-mono text-[10px] text-[#8DA99D]">Origin</div>
                    <div className="mt-0.5 text-xs font-semibold text-white">Your App</div>
                  </div>

                  <div className="flex flex-col items-center">
                    <motion.div
                      key={stalemateMode}
                      initial={prefersReducedMotion ? false : { scale: 0.88, opacity: 0.6 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                        currentStalemate.tone === 'protected'
                          ? 'bg-[#B9F54B]/15 border-[#B9F54B]/50 text-[#B9F54B]'
                          : currentStalemate.tone === 'exposed'
                            ? 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                            : 'bg-rose-500/15 border-rose-400/50 text-rose-300'
                      }`}
                    >
                      {currentStalemate.tone === 'protected' ? (
                        <TorkqMark className="w-5 h-5" color="#B9F54B" />
                      ) : currentStalemate.tone === 'exposed' ? (
                        <ShieldAlert className="w-4 h-4" />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </motion.div>
                    <span className="mt-1.5 font-mono text-[10px] text-[#B5CCC2]">
                      {stalemateMode === 'torkq'
                        ? 'Torkq Gateway'
                        : stalemateMode === 'ban'
                          ? 'Firewall Block'
                          : 'No Inspection'}
                    </span>
                  </div>

                  <div className="rounded-lg bg-white/[0.04] border border-white/10 px-2.5 py-2.5">
                    <div className="font-mono text-[10px] text-[#8DA99D]">Destination</div>
                    <div className="mt-0.5 text-xs font-semibold text-white">100+ AI APIs</div>
                  </div>
                </div>

                {/* Animated Traveling Payload Beam */}
                <div className="mt-3.5 relative h-8 rounded-lg bg-[#041711] border border-white/10 px-3 flex items-center justify-between overflow-hidden font-mono text-[11px]">
                  <span className="text-[#D1E8DF] truncate">{currentStalemate.packetText}</span>

                  <div className="relative flex-1 mx-3 h-px bg-white/15 overflow-hidden">
                    {!prefersReducedMotion && (
                      <motion.div
                        key={`pulse-${stalemateMode}`}
                        initial={{ x: '-30%' }}
                        animate={{
                          x: stalemateMode === 'ban' ? '42%' : '115%',
                        }}
                        transition={{
                          duration: stalemateMode === 'ban' ? 1.4 : 2.1,
                          repeat: Infinity,
                          repeatDelay: 0.4,
                          ease: 'easeInOut',
                        }}
                        className={`absolute top-1/2 -translate-y-1/2 h-1.5 w-10 rounded-full ${
                          currentStalemate.tone === 'protected'
                            ? 'bg-[#B9F54B]'
                            : currentStalemate.tone === 'exposed'
                              ? 'bg-amber-400'
                              : 'bg-rose-400'
                        }`}
                      />
                    )}
                  </div>

                  <span
                    className={`font-semibold truncate ${
                      currentStalemate.tone === 'protected'
                        ? 'text-[#B9F54B]'
                        : currentStalemate.tone === 'exposed'
                          ? 'text-amber-300'
                          : 'text-rose-300'
                    }`}
                  >
                    {currentStalemate.egressText}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. MISSION & VISION — SEAMLESS FULL-WIDTH SPLIT ON DEEP FOREST GREEN */}
      <section
        data-nav-surface="dark"
        className="w-full bg-[#051F16] text-white border-y border-white/10 overflow-hidden"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Half: Our Mission */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="relative overflow-hidden rounded-none flex flex-col justify-between min-h-[450px] sm:min-h-[490px]"
          >
            {/* Subtle Forest-Emerald Upper-Right Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 w-[380px] h-[380px] rounded-full opacity-70"
              style={{
                background:
                  'radial-gradient(circle, rgba(32,126,56,0.22) 0%, rgba(16,80,44,0.08) 45%, rgba(5,31,22,0) 75%)',
              }}
            />

            {/* Subtle Bottom Architectural Square Grid Fading Up */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
                maskImage:
                  'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, transparent 72%)',
                WebkitMaskImage:
                  'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, transparent 72%)',
              }}
            />

            {/* Top Continuous Looping White Ribbon + Circular White Torkq Medallion */}
            <div aria-hidden="true" className="relative z-10 w-full h-[170px] sm:h-[195px]">
              <svg
                viewBox="0 0 600 200"
                fill="none"
                preserveAspectRatio="none"
                className="block w-full h-full overflow-visible"
              >
                <motion.path
                  d="M -2 89 C 72 24, 182 28, 212 88 C 232 132, 176 164, 156 130 C 138 98, 178 58, 250 62 C 330 66, 392 108, 466 150 C 510 175, 540 180, 600 150 L 602 149"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="2.25"
                  strokeLinecap="butt"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, ease: 'easeInOut' }}
                />
              </svg>

              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.5, ease: EASE_OUT }}
                className="absolute left-[68.7%] top-[59.5%] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex items-center justify-center"
                >
                  <TorkqMark className="w-8 h-8 sm:w-9 sm:h-9" color="#051F16" />
                </motion.div>
              </motion.div>
            </div>

            {/* Centered Framed Title + Copy */}
            <div className="relative z-10 px-7 sm:px-14 lg:px-16 pb-14 sm:pb-16 pt-2 text-center flex-1 flex flex-col items-center justify-center">
              <div className="inline-flex items-center justify-center px-6 py-2 rounded-xl border border-white/15 bg-white/[0.03]">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[#B9F54B]">
                  Our Mission
                </h2>
              </div>

              <p className="mt-6 text-[15px] sm:text-[16.5px] text-[#B5CCC2] leading-[1.72] max-w-[440px] mx-auto">
                Torkq gives administrators endpoint-to-dashboard visibility into AI applications,
                agents, and SDKs—using its local Sentinel engine to allow, mask, or block sensitive
                data before it leaves the device.
              </p>
            </div>
          </motion.div>

          {/* Right Half: Our Vision */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="relative overflow-hidden rounded-none flex flex-col justify-between min-h-[450px] sm:min-h-[490px]"
          >
            {/* Subtle Lime-Emerald Upper-Left Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-20 w-[380px] h-[380px] rounded-full opacity-65"
              style={{
                background:
                  'radial-gradient(circle, rgba(185,245,75,0.16) 0%, rgba(28,120,58,0.08) 45%, rgba(5,31,22,0) 75%)',
              }}
            />

            {/* Subtle Bottom Architectural Square Grid Fading Up */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
                backgroundSize: '30px 30px',
                maskImage:
                  'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, transparent 72%)',
                WebkitMaskImage:
                  'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, transparent 72%)',
              }}
            />

            {/* Top Complementary Continuous Ribbon + Circular White Torkq Medallion */}
            <div aria-hidden="true" className="relative z-10 w-full h-[170px] sm:h-[195px]">
              <svg
                viewBox="0 0 600 200"
                fill="none"
                preserveAspectRatio="none"
                className="block w-full h-full overflow-visible"
              >
                <motion.path
                  d="M -2 151 L 0 150 C 60 120, 126 66, 214 64 C 292 62, 344 96, 376 130 C 400 156, 444 138, 434 102 C 424 66, 374 62, 370 106 C 366 148, 438 176, 514 142 C 556 122, 586 96, 604 82"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="2.25"
                  strokeLinecap="butt"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, delay: 0.9, ease: EASE_OUT }}
                />
              </svg>

              <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 1.15, ease: EASE_OUT }}
                className="absolute left-[31.4%] top-[33%] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 4.5, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex items-center justify-center"
                >
                  <TorkqMark className="w-8 h-8 sm:w-9 sm:h-9" color="#051F16" />
                </motion.div>
              </motion.div>
            </div>

            {/* Centered Framed Title + Copy */}
            <div className="relative z-10 px-7 sm:px-14 lg:px-16 pb-14 sm:pb-16 pt-2 text-center flex-1 flex flex-col items-center justify-center">
              <div className="inline-flex items-center justify-center px-6 py-2 rounded-xl border border-white/15 bg-white/[0.03]">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[#B9F54B]">
                  Our Vision
                </h2>
              </div>

              <p className="mt-6 text-[15px] sm:text-[16.5px] text-[#B5CCC2] leading-[1.72] max-w-[440px] mx-auto">
                A sovereign trust layer behind every enterprise model—where sensitive data never
                leaves its rightful perimeter, security policies outlast every model cycle, and
                governance accelerates engineering instead of slowing it down.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. ENGINEERING & SECURITY PRINCIPLES — CRISP WHITE ARCHITECTURAL GRID */}
      <section className="pt-16 sm:pt-20 lg:pt-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end"
          >
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B1C15] [text-wrap:balance]">
                Engineering &amp; security{' '}
                <span className="font-serif italic font-medium text-[#124532]">principles.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#4A5E56] leading-relaxed">
                Four non-negotiable rules governing every layer of the gateway.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="w-full border-y border-[#E2EBE6] bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {ENGINEERING_PRINCIPLES.map((principle, idx) => {
              const borderClasses = [
                idx >= 1 ? 'border-t border-[#E2EBE6]' : '',
                idx === 1 ? 'md:border-t-0' : '',
                idx % 2 === 1 ? 'md:border-l md:border-[#E2EBE6]' : '',
              ].join(' ');
              return (
                <motion.div
                  key={principle.index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  className={`relative px-6 sm:px-10 lg:px-14 py-9 sm:py-11 bg-white hover:bg-[#F5F8F6]/70 transition-colors ${borderClasses}`}
                >
                  <div className="font-mono text-xs text-[#124532] tabular-nums mb-3">
                    {principle.index}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#0B1C15] tracking-tight">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#4A5E56] leading-relaxed max-w-xl">
                    {principle.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PRINCIPLES WE UPHOLD — DEEP FOREST 4-COLUMN ARCHITECTURAL BAND */}
      <section
        data-nav-surface="dark"
        className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-[#051F16] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-grid-pattern hero-grid-fade opacity-50"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-10 sm:mb-12"
          >
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white [text-wrap:balance]">
                Principles we{' '}
                <span className="font-serif italic font-medium tracking-[0.01em] text-[#B9F54B]">
                  uphold.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#B5CCC2] leading-relaxed">
                Architecture over vigilance—inline controls built so teams never work around them.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/12 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {CORE_VALUES.map((value, idx) => {
              const smGridBorders = [
                idx >= 2 ? 'sm:border-t lg:border-t-0 sm:border-white/10' : '',
                idx % 2 === 1 ? 'sm:border-l lg:border-l-0 sm:border-white/10' : '',
              ].join(' ');
              return (
                <motion.div
                  key={value.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  className={`group relative py-8 sm:py-9 px-4 sm:px-6 lg:px-7 flex flex-col justify-between gap-8 hover:bg-white/[0.025] transition-colors ${smGridBorders}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-[#B9F54B] opacity-0 group-hover:opacity-100 transition-opacity"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div className="transition-transform duration-300 group-hover:translate-x-0.5">
                      <ValueGlyph code={value.code} />
                    </div>
                    <span className="font-mono text-[11px] text-[#8DA99D] tabular-nums pt-0.5">
                      {value.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-[17px] font-semibold text-white tracking-tight">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#B5CCC2] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BUILT BY SECURITY PRACTITIONERS — MONOCHROME STUDIO PORTRAIT CARDS */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F5F8F6] border-b border-[#E2EBE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-11"
          >
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B1C15] [text-wrap:balance]">
                Built by security{' '}
                <span className="font-serif italic font-medium text-[#124532]">practitioners.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#4A5E56] leading-relaxed">
                Torkq is built by hands-on security operations, threat detection, and systems
                engineering practitioners.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 max-w-5xl mx-auto lg:max-w-none">
            {LEADERSHIP_TEAM.map((member, idx) => {
              const isExpanded = expandedLeader === member.name;
              return (
                <motion.div
                  key={member.name}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
                  className="group relative aspect-[4/4.6] w-full"
                >
                  {/* Main Portrait Card with Bottom-Right Concave Cutout */}
                  <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-gradient-to-b from-[#E8F0EC] via-[#D8E5DF] to-[#C5D7CE] border border-[#DCE6E0]">
                    {member.avatarUrl ? (
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-[1.06] transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-[16%] left-1/2 -translate-x-1/2 w-[78%] aspect-square rounded-full blur-3xl opacity-75"
                          style={{
                            background:
                              'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(232,240,236,0) 70%)',
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none select-none absolute top-6 left-6 font-mono text-xs tracking-[0.16em] text-[#0B1C15]/30"
                        >
                          {member.initials}
                        </span>
                        <svg
                          viewBox="0 0 320 380"
                          fill="none"
                          aria-hidden="true"
                          className="relative z-10 w-[86%] h-auto translate-y-2 transition-transform duration-500 group-hover:scale-[1.02]"
                        >
                          <defs>
                            <linearGradient
                              id={`leader-bust-${idx}`}
                              x1="50%"
                              y1="0%"
                              x2="50%"
                              y2="100%"
                            >
                              <stop offset="0%" stopColor="#6D847B" stopOpacity="0.58" />
                              <stop offset="48%" stopColor="#284238" stopOpacity="0.82" />
                              <stop offset="100%" stopColor="#082419" stopOpacity="0.96" />
                            </linearGradient>
                          </defs>
                          <ellipse
                            cx="160"
                            cy="126"
                            rx="52"
                            ry="64"
                            fill={`url(#leader-bust-${idx})`}
                          />
                          <path
                            d="M138 182H182V214H138V182Z"
                            fill={`url(#leader-bust-${idx})`}
                          />
                          <path
                            d="M28 380C32 288 74 226 160 226C246 226 288 288 292 380H28Z"
                            fill={`url(#leader-bust-${idx})`}
                          />
                        </svg>
                      </div>
                    )}

                    {/* Bottom Contrast Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#051F16] via-[#051F16]/82 via-35% to-transparent"
                    />

                    {/* Bottom-Left Name & Role Typography */}
                    <div className="absolute inset-x-0 bottom-0 z-10 pl-5 sm:pl-6 pr-20 pb-5 sm:pb-6">
                      <h3 className="text-xl xl:text-[1.35rem] font-semibold tracking-[-0.02em] text-white leading-tight">
                        {member.name}
                      </h3>
                      <div className="mt-1 text-xs sm:text-[13px] font-medium text-[#B5CCC2]">
                        {member.role}
                      </div>
                    </div>

                    {/* Expandable Credentials & LinkedIn Panel */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                          transition={{ duration: 0.24, ease: EASE_OUT }}
                          className="absolute inset-0 z-20 bg-[#051F16]/95 backdrop-blur-md p-5 sm:p-6 flex flex-col justify-between text-white"
                        >
                          <div>
                            <div className="font-mono text-[11px] tracking-[0.12em] text-[#B9F54B]">
                              {member.role}
                            </div>
                            <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-white leading-tight">
                              {member.name}
                            </h3>
                            <p className="mt-3 text-[13px] text-[#C4DBD0] leading-relaxed">
                              {member.credentials}
                            </p>
                          </div>

                          <div className="pr-16 space-y-2.5">
                            <div className="font-mono text-[10.5px] text-[#8DA99D]">
                              {member.focus}
                            </div>
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member.name} on LinkedIn`}
                              className="inline-flex items-center gap-2 text-xs font-medium text-[#B9F54B] hover:text-white transition-colors"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                className="w-4 h-4 fill-current shrink-0"
                                aria-hidden="true"
                              >
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                              </svg>
                              <span>View LinkedIn</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Inverted Concave Corner Cutout Matching #F5F8F6 Section Background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 z-30 w-[64px] h-[64px] rounded-tl-[22px] bg-[#F5F8F6]"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        className="absolute -top-[20px] right-0 w-[20px] h-[20px]"
                        fill="#F5F8F6"
                      >
                        <path d="M20 0V20H0C11.0457 20 20 11.0457 20 0Z" />
                      </svg>
                      <svg
                        viewBox="0 0 20 20"
                        className="absolute bottom-0 -left-[20px] w-[20px] h-[20px]"
                        fill="#F5F8F6"
                      >
                        <path d="M20 0V20H0C11.0457 20 20 11.0457 20 0Z" />
                      </svg>
                    </div>
                  </div>

                  {/* Floating + / × Action Button Seated Inside the Cutout Notch */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedLeader((current) =>
                        current === member.name ? null : member.name
                      )
                    }
                    aria-expanded={isExpanded}
                    aria-label={
                      isExpanded ? `Close ${member.name} bio` : `Read ${member.name} bio`
                    }
                    className={`absolute bottom-1 right-1 z-40 w-[50px] h-[50px] rounded-[15px] flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#051F16] ${
                      isExpanded
                        ? 'bg-[#B9F54B] text-[#052017] border border-transparent'
                        : 'bg-white text-[#0B1C15] border border-[#DCE6E0] hover:bg-[#051F16] hover:text-[#B9F54B] hover:border-[#051F16]'
                    }`}
                  >
                    <Plus
                      className={`w-5 h-5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHO WE BUILD FOR — INTERACTIVE PERIMETER SECTOR INSPECTOR */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="lg:col-span-5"
            >
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B1C15] [text-wrap:balance]">
                Built for{' '}
                <span className="font-serif italic font-medium text-[#124532]">
                  high-stakes perimeters.
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4A5E56] leading-relaxed">
                Designed for CISOs, security architects, and platform engineers running AI across
                cloud, VPC, and hybrid environments.
              </p>

              <div
                role="tablist"
                aria-label="Target enterprise environments"
                className="mt-7 inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F5F8F6] border border-[#E2EBE6]"
              >
                {(['fintech', 'healthcare', 'saas'] as SectorKey[]).map((key) => {
                  const active = activeSector === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSector(key)}
                      className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                        active ? 'text-[#B9F54B]' : 'text-[#4A5E56] hover:text-[#0B1C15]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sector-tab-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#051F16]"
                        />
                      )}
                      <span className="relative z-10">{SECTORS[key].label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-[#DCE6E0] bg-[#F5F8F6] p-7 sm:p-9 min-h-[270px] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 opacity-[0.07]"
                >
                  <TorkqMark className="w-36 h-36" color="#124532" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSector}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="relative z-10 flex flex-col justify-between gap-7"
                  >
                    <div>
                      <div className="font-mono text-xs text-[#124532] mb-2.5">
                        {currentSector.boundary}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#0B1C15] tracking-tight">
                        {currentSector.headline}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-[#4A5E56] leading-relaxed max-w-xl">
                        {currentSector.summary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#E2EBE6] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <div className="font-mono text-[11px] text-[#5B7067] mb-1">
                          Guarded data
                        </div>
                        <div className="font-medium text-[#0B1C15]">
                          {currentSector.guardedFields.join(' · ')}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[11px] text-[#5B7067] mb-1">
                          Default policy
                        </div>
                        <div className="font-medium text-[#124532]">{currentSector.action}</div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRUST & ACCOUNTABILITY — CLEAN 3-COLUMN ARCHITECTURAL SHOWCASE */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F5F8F6] border-y border-[#E2EBE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
          >
            <h2 className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B1C15] [text-wrap:balance]">
              Held to the same standard{' '}
              <span className="font-serif italic font-medium text-[#124532]">we sell.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Left Card: Data Retention & Ephemeral Processing */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="relative overflow-hidden rounded-2xl border border-[#E2EBE6] bg-white p-7 sm:p-8 flex flex-col justify-between min-h-[370px] transition-colors hover:border-[#C2D4CC]"
            >
              <div>
                <div className="mb-4 w-9 h-9 rounded-xl bg-[#EFF9DD] text-[#124532] flex items-center justify-center">
                  <Cpu className="w-4.5 h-4.5" strokeWidth={1.75} />
                </div>
                <h3 className="text-xl font-semibold text-[#0B1C15] tracking-tight leading-snug">
                  Zero-Training &amp; Ephemeral Processing
                </h3>
              </div>

              {/* Clean Single-Surface Ephemeral vs VPC Schematic */}
              <div
                aria-hidden="true"
                className="my-6 rounded-xl bg-[#F5F8F6] border border-[#E2EBE6] p-4 space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                    <span className="text-[#0B1C15] font-medium">Managed Cloud</span>
                    <span className="text-[#124532]">0 B Disk Writes</span>
                  </div>
                  <div className="relative flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-white border border-[#DCE6E0] text-[#4A5E56]">
                      RAM Buffer
                    </span>
                    <div className="relative flex-1 h-px bg-[#DCE6E0] overflow-hidden">
                      {!prefersReducedMotion && (
                        <motion.span
                          initial={{ x: '-40%' }}
                          animate={{ x: '130%' }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            repeatDelay: 0.6,
                            ease: 'easeInOut',
                          }}
                          className="absolute inset-y-0 w-10 bg-[#124532]"
                        />
                      )}
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#EFF9DD] text-[#124532] font-medium">
                      Auto-Purged
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-dashed border-[#DCE6E0] flex items-center justify-between gap-2 font-mono text-[10.5px]">
                  <span className="text-[#0B1C15] font-medium">VPC &amp; Hybrid</span>
                  <span className="text-[#5B7067]">Never touches Torkq infra</span>
                </div>
              </div>

              <div className="space-y-2 text-[13.5px] text-[#4A5E56] leading-relaxed">
                <p>
                  Customer prompts, completions, and detected entities are never used for model
                  training across any tier.
                </p>
                <p>
                  Managed Cloud processes payloads ephemerally in memory with zero disk writes; VPC
                  and Hybrid traffic stays strictly inside your perimeter.
                </p>
              </div>
            </motion.div>

            {/* Center Dark Sculptural Card: Direct Security Desk */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="relative overflow-hidden rounded-2xl border border-[#124532]/50 bg-[#051F16] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[370px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hero-grid-pattern hero-grid-fade opacity-65"
              />

              <div className="relative z-10 flex items-center justify-center py-3">
                <div className="relative flex items-center justify-center">
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: [0, 6, 0, -6, 0], scale: [1, 1.04, 1] }
                    }
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <EmeraldSculpture className="w-40 sm:w-44 h-auto" />
                  </motion.div>
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute"
                  >
                    <TorkqMark className="w-7 h-7 opacity-95" color="#B9F54B" />
                  </motion.div>
                </div>
              </div>

              <div className="relative z-10 mt-2">
                <div className="font-mono text-xs text-[#B9F54B] mb-1">
                  Security &amp; Disclosure
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                  Direct Architectural Review
                </h3>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a
                    href="mailto:security@torkq.com"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] border border-white/15 hover:border-[#B9F54B]/50 text-xs font-medium text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#B9F54B] shrink-0" />
                    <span>security@torkq.com</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('trust-security', 'security@torkq.com')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/15 hover:border-[#B9F54B]/50 text-xs font-medium text-white/85 hover:text-white transition-colors"
                  >
                    {copiedId === 'trust-security' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#B9F54B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Card: Customer-Managed Keys & Verifiable Audit Trails */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
              className="relative overflow-hidden rounded-2xl border border-[#E2EBE6] bg-white p-7 sm:p-8 flex flex-col justify-between min-h-[370px] transition-colors hover:border-[#C2D4CC]"
            >
              <div>
                <div className="mb-4 w-9 h-9 rounded-xl bg-[#EFF9DD] text-[#124532] flex items-center justify-center">
                  <KeyRound className="w-4.5 h-4.5" strokeWidth={1.75} />
                </div>
                <h3 className="text-xl font-semibold text-[#0B1C15] tracking-tight leading-snug">
                  Customer-Managed Keys &amp; Verifiable Audit Trails
                </h3>
              </div>

              {/* Clean Single-Surface CMK Envelope & Signed SIEM Stream */}
              <div
                aria-hidden="true"
                className="my-6 rounded-xl bg-[#F5F8F6] border border-[#E2EBE6] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E2EBE6] font-mono text-[10.5px]">
                  <span className="inline-flex items-center gap-1.5 text-[#0B1C15] font-medium">
                    <Lock className="w-3 h-3 text-[#124532]" />
                    CMK · Customer KMS
                  </span>
                  <motion.span
                    animate={prefersReducedMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="px-2 py-0.5 rounded bg-[#EFF9DD] text-[#124532] font-medium"
                  >
                    Vault Sealed
                  </motion.span>
                </div>

                <div className="space-y-1.5 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#4A5E56] truncate">redaction · [SSN_TOKEN_1]</span>
                    <span className="text-[#124532] font-medium shrink-0 ml-2">Signed</span>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-[#E2EBE6]">
                    <span className="text-[#4A5E56] truncate">siem_stream · structured_json</span>
                    <span className="text-[#124532] font-medium shrink-0 ml-2">Exported</span>
                  </div>
                </div>
              </div>

              <p className="text-[13.5px] text-[#4A5E56] leading-relaxed">
                Built around customer-managed encryption keys, deterministic redaction logs, and
                structured SIEM export to streamline enterprise security reviews.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. OPERATING FOOTPRINT, DIRECT CHANNELS & SIGNATURE CTA */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0B1C15]">
            Operating footprint &amp; direct channels
          </h2>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="w-full border-y border-[#E2EBE6] bg-white mb-16 sm:mb-20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2EBE6]">
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.label}
                className="px-6 sm:px-8 lg:px-10 py-6 flex flex-col justify-between gap-2 hover:bg-[#F5F8F6]/70 transition-colors"
              >
                <div className="font-mono text-[11px] text-[#5B7067]">{channel.label}</div>
                <div className="flex items-center justify-between gap-2">
                  {channel.href ? (
                    <a
                      href={channel.href}
                      className="text-sm font-medium text-[#0B1C15] hover:text-[#124532] transition-colors truncate"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="text-sm font-medium text-[#0B1C15]">{channel.value}</span>
                  )}

                  {channel.copyValue && (
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.label, channel.copyValue!)}
                      aria-label={`Copy ${channel.value}`}
                      className="text-[#5B7067] hover:text-[#0B1C15] transition-colors shrink-0 p-1 rounded"
                    >
                      {copiedId === channel.label ? (
                        <Check className="w-3.5 h-3.5 text-[#124532]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#051F16] px-6 sm:px-10 lg:px-14 py-10 sm:py-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 cta-dot-pattern"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 w-96 h-96 rounded-full opacity-30 blur-[100px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(185,245,75,0.6) 0%, rgba(5,31,22,0) 70%)',
              }}
            />

            <div className="relative z-10 max-w-xl">
              <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold tracking-[-0.025em] text-white leading-[1.12]">
                Evaluate Torkq on{' '}
                <span className="font-serif italic font-medium tracking-[0.01em] pl-0.5 text-[#B9F54B]">
                  your terms.
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#B5CCC2] leading-relaxed">
                Walk through Torkq&apos;s inline gateway, redaction vault, and VPC deployment model
                directly with our engineering team.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => onOpenModal('demo')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B]"
              >
                <span>Request a Demo</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </motion.button>
              <button
                type="button"
                onClick={onNavigateJournal}
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-3 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/30 text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Read the Journal</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-3 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/30 text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Live Redaction Demo</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
