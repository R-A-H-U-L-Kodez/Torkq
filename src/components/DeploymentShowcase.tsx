import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import {
  Building2,
  ChevronRight,
  Cloud,
  Database,
  Globe,
  Laptop,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

const EASE_ENTER: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ---------- animated flowing SVG line ---------- */

function FlowConnector({
  visible,
  reducedMotion,
  delay = 0,
  vertical = false,
  darkTrack = false,
}: {
  visible: boolean;
  reducedMotion: boolean;
  delay?: number;
  vertical?: boolean;
  darkTrack?: boolean;
}) {
  const trackStroke = darkTrack ? 'rgba(255,255,255,0.22)' : '#B8CCC2';
  const dashStroke = darkTrack ? '#B9F54B' : '#186042';

  if (vertical) {
    return (
      <div className="flex flex-col items-center justify-center py-0.5" aria-hidden="true">
        <svg width="14" height="28" viewBox="0 0 14 28" fill="none" className="overflow-visible">
          <line x1="7" y1="0" x2="7" y2="23" stroke={trackStroke} strokeWidth="1.5" strokeDasharray="3 3" />
          {!reducedMotion && visible && (
            <motion.line
              x1="7"
              y1="0"
              x2="7"
              y2="23"
              stroke={dashStroke}
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="32 68"
              initial={{ strokeDashoffset: 100 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay }}
            />
          )}
          <path
            d="M3.5 19.5L7 23.5L10.5 19.5"
            stroke={dashStroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center shrink-0" aria-hidden="true">
      <svg width="28" height="14" viewBox="0 0 28 14" fill="none" className="overflow-visible">
        <line x1="0" y1="7" x2="23" y2="7" stroke={trackStroke} strokeWidth="1.5" strokeDasharray="3 3" />
        {!reducedMotion && visible && (
          <motion.line
            x1="0"
            y1="7"
            x2="23"
            y2="7"
            stroke={dashStroke}
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="32 68"
            initial={{ strokeDashoffset: 100 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay }}
          />
        )}
        <path
          d="M19.5 3.5L23.5 7L19.5 10.5"
          stroke={dashStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/* ---------- 01 · Managed Cloud Diagram ---------- */

function ManagedCloudDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reducedMotion = Boolean(useReducedMotion());
  const visible = inView || reducedMotion;

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-[500px]"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: EASE_ENTER }}
    >
      <div className="rounded-2xl border border-white/15 bg-[#041711]/90 p-4 sm:p-5 min-h-[256px] flex flex-col justify-between shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]">
        {/* Diagram Header */}
        <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#124532] border border-[#B9F54B]/40 flex items-center justify-center">
              <Cloud className="size-3.5 text-[#B9F54B]" />
            </div>
            <span className="text-xs font-semibold text-white">Torkq Managed Cloud</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#B9F54B]">
            Hosted Edge
          </span>
        </div>

        {/* Diagram Grid: Your Team -> Torkq Cloud -> AI Providers */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 sm:grid-cols-[1fr_auto_1.2fr_auto_1fr] items-center gap-2.5 sm:gap-2">
            {/* Source: Your Apps & Users */}
            <motion.div
              className="flex flex-col gap-2"
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.1 }}
            >
              <div className="rounded-xl bg-white/[0.06] border border-white/12 px-2.5 py-2 text-center">
                <Building2 className="size-3.5 text-[#CBE896] mx-auto mb-1" />
                <div className="text-[11px] font-medium text-white">Your Apps</div>
              </div>
              <div className="rounded-xl bg-white/[0.06] border border-white/12 px-2.5 py-2 text-center">
                <Laptop className="size-3.5 text-[#CBE896] mx-auto mb-1" />
                <div className="text-[11px] font-medium text-white">Teams</div>
              </div>
            </motion.div>

            {/* Connector 1 */}
            <div className="hidden sm:flex">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} darkTrack />
            </div>
            <div className="flex sm:hidden justify-center">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} vertical darkTrack />
            </div>

            {/* Center: Managed Cloud Enclosure */}
            <motion.div
              className="relative rounded-xl bg-[#0D3828] border border-[#B9F54B]/45 px-3 py-4 text-center shadow-[0_0_32px_-12px_rgba(185,245,75,0.45)]"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={visible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.18 }}
            >
              <div className="mx-auto mb-2 w-9 h-9 rounded-xl bg-[#B9F54B] text-[#051F16] flex items-center justify-center shadow-sm">
                <Cloud className="size-4.5" strokeWidth={2.1} />
              </div>
              <div className="text-xs font-semibold text-white">Torkq Cloud</div>
              <div className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#CBE896]">
                <ShieldCheck className="size-3 text-[#B9F54B]" />
                <span>Security Gateway</span>
              </div>
            </motion.div>

            {/* Connector 2 */}
            <div className="hidden sm:flex">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} delay={0.4} darkTrack />
            </div>
            <div className="flex sm:hidden justify-center">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} delay={0.4} vertical darkTrack />
            </div>

            {/* Destination: External Cloud AI Models */}
            <motion.div
              className="flex flex-col gap-2"
              initial={reducedMotion ? false : { opacity: 0, x: 10 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.26 }}
            >
              <div className="rounded-xl bg-white/[0.06] border border-white/12 px-2.5 py-2 text-center">
                <Sparkles className="size-3.5 text-[#B9F54B] mx-auto mb-1" />
                <div className="text-[11px] font-medium text-white">OpenAI</div>
              </div>
              <div className="rounded-xl bg-white/[0.06] border border-white/12 px-2.5 py-2 text-center">
                <Globe className="size-3.5 text-[#B9F54B] mx-auto mb-1" />
                <div className="text-[11px] font-medium text-white">Anthropic / Gemini</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- 02 · Self-Hosted VPC Diagram ---------- */

function SelfHostedVpcDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reducedMotion = Boolean(useReducedMotion());
  const visible = inView || reducedMotion;

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-[500px]"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: EASE_ENTER }}
    >
      {/* Outer Customer VPC Enclosure */}
      <div className="rounded-2xl border-2 border-dashed border-[#B9F54B]/55 bg-[#041711]/90 p-4 sm:p-5 min-h-[256px] flex flex-col justify-between shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]">
        {/* VPC Wall Header */}
        <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#124532] border border-[#B9F54B]/40 flex items-center justify-center">
              <Lock className="size-3.5 text-[#B9F54B]" />
            </div>
            <span className="text-xs font-semibold text-white">Your Private VPC</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#B9F54B]">
            Isolated Network
          </span>
        </div>

        {/* All components sit INSIDE the VPC wall */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 sm:grid-cols-[1fr_auto_1.2fr_auto_1fr] items-center gap-2.5 sm:gap-2">
            <motion.div
              className="rounded-xl bg-white/[0.06] border border-white/12 px-2.5 py-3.5 text-center"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.12 }}
            >
              <Building2 className="size-4 text-[#CBE896] mx-auto mb-1.5" />
              <div className="text-[11px] font-medium text-white">Internal Apps</div>
            </motion.div>

            <div className="hidden sm:flex">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} darkTrack />
            </div>
            <div className="flex sm:hidden justify-center">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} vertical darkTrack />
            </div>

            <motion.div
              className="rounded-xl bg-[#124532] border border-[#B9F54B]/50 px-3 py-4 text-center"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={visible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.2 }}
            >
              <ShieldCheck className="size-5 text-[#B9F54B] mx-auto mb-1.5" />
              <div className="text-xs font-semibold text-white">Torkq Node</div>
              <div className="mt-0.5 text-[10px] text-[#CBE896]">Inside cluster</div>
            </motion.div>

            <div className="hidden sm:flex">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} delay={0.35} darkTrack />
            </div>
            <div className="flex sm:hidden justify-center">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} delay={0.35} vertical darkTrack />
            </div>

            <motion.div
              className="flex flex-col gap-2"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.28 }}
            >
              <div className="rounded-xl bg-white/[0.06] border border-white/12 px-2.5 py-2 text-center">
                <Server className="size-3.5 text-[#B9F54B] mx-auto mb-1" />
                <div className="text-[11px] font-medium text-white">Private AI</div>
              </div>
              <div className="rounded-xl bg-white/[0.06] border border-white/12 px-2.5 py-2 text-center">
                <Database className="size-3.5 text-[#CBE896] mx-auto mb-1" />
                <div className="text-[11px] font-medium text-white">Your Logs</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- 03 · Hybrid Gateway Diagram ---------- */

function HybridBoundaryDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reducedMotion = Boolean(useReducedMotion());
  const visible = inView || reducedMotion;

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-[500px]"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: EASE_ENTER }}
    >
      <div className="rounded-2xl border border-white/15 bg-[#041711]/90 p-4 sm:p-5 min-h-[256px] flex flex-col justify-between shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]">
        {/* Diagram Header */}
        <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#124532] border border-[#B9F54B]/40 flex items-center justify-center">
              <ShieldCheck className="size-3.5 text-[#B9F54B]" />
            </div>
            <span className="text-xs font-semibold text-white">Hybrid Boundary</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#B9F54B]">
            Local + Cloud
          </span>
        </div>

        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 sm:grid-cols-[1.15fr_auto_1fr] items-stretch gap-3 sm:gap-2">
            {/* Left Zone: Customer Private Network */}
            <motion.div
              className="rounded-xl border border-dashed border-[#B9F54B]/50 bg-[#0A2C20] p-3 flex flex-col justify-between gap-2.5"
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.12 }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-white">Your Network</span>
                <Lock className="size-3 text-[#B9F54B]" />
              </div>

              <div className="space-y-1.5">
                <div className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1.5 text-[10.5px] text-[#CBE896]">
                  Raw prompt + data
                </div>
                <div className="rounded-lg bg-[#124532] border border-[#B9F54B]/40 px-2.5 py-2 text-white flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-[#B9F54B] shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold leading-tight">Torkq Local Node</div>
                    <div className="text-[9.5px] text-[#CBE896]">Masks before egress</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Boundary Bridge */}
            <div className="hidden sm:flex flex-col items-center justify-center gap-1">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} darkTrack />
              <span className="font-mono text-[9px] text-[#9BB5AA]">Masked</span>
            </div>
            <div className="flex sm:hidden flex-col items-center justify-center">
              <FlowConnector visible={visible} reducedMotion={reducedMotion} vertical darkTrack />
            </div>

            {/* Right Zone: External Cloud AI */}
            <motion.div
              className="rounded-xl bg-white/[0.05] border border-white/12 p-3 text-white flex flex-col justify-between gap-2.5"
              initial={reducedMotion ? false : { opacity: 0, x: 10 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, ease: EASE_ENTER, delay: 0.22 }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-white">External Cloud</span>
                <Cloud className="size-3 text-[#B9F54B]" />
              </div>

              <div className="space-y-1.5">
                <div className="rounded-lg bg-[#041711] border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-[#B9F54B]">
                  [MASKED_DATA]
                </div>
                <div className="rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-2 flex items-center gap-2">
                  <Sparkles className="size-3.5 text-[#B9F54B] shrink-0" />
                  <div className="text-[11px] font-medium text-white">Cloud AI Models</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- row ---------- */

interface FeatureUIRowProps {
  titleLead: string;
  titleAccent: string;
  body: string;
  ctaLabel: string;
  onCtaClick: () => void;
  visual: React.ReactNode;
  reverse?: boolean;
  tone?: 'forest' | 'night';
  className?: string;
}

function FeatureUIRow({
  titleLead,
  titleAccent,
  body,
  ctaLabel,
  onCtaClick,
  visual,
  reverse,
  tone = 'forest',
  className,
}: FeatureUIRowProps) {
  return (
    <div
      className={cn(
        'relative z-10 grid w-full items-center gap-10 md:gap-14 lg:gap-16',
        reverse
          ? 'md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
          : 'md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]',
        className
      )}
    >
      <div className={cn('max-w-[460px]', reverse && 'md:order-2')}>
        <h3 className="text-[clamp(1.75rem,2.9vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0D1E17] [text-wrap:balance]">
          {titleLead}{' '}
          <span className="font-serif italic font-medium text-[#153D2C]">{titleAccent}</span>
        </h3>

        <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-600">{body}</p>

        <button
          type="button"
          onClick={onCtaClick}
          className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-[13.5px] font-medium text-[#0D1E17] hover:border-[#051F16] hover:bg-[#051F16] hover:text-[#B9F54B] transition-colors whitespace-nowrap"
        >
          <span>{ctaLabel}</span>
          <ChevronRight className="size-4 shrink-0" strokeWidth={1.75} />
        </button>
      </div>

      {/* Visual Diagram Panel — uniform 5fr width & 7/5 aspect across all 3 rows */}
      <div
        className={cn(
          'relative flex w-full min-h-[320px] items-center justify-center overflow-hidden rounded-[16px] border border-[#0E3A2A]/70 px-4 py-8 md:min-h-0 md:aspect-[7/5] md:px-6 md:py-0',
          tone === 'forest' ? 'bg-[#083022]' : 'bg-[#051F16]',
          reverse && 'md:order-1'
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              tone === 'forest'
                ? 'radial-gradient(circle at 50% 45%, rgba(185,245,75,0.16) 0%, rgba(17,74,54,0.22) 45%, rgba(8,48,34,0) 76%)'
                : 'radial-gradient(circle at 50% 45%, rgba(185,245,75,0.12) 0%, rgba(17,74,54,0.18) 46%, rgba(5,31,22,0) 76%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-grid-pattern hero-grid-fade opacity-50"
        />

        <div className="relative z-10 flex items-center justify-center w-full">{visual}</div>
      </div>
    </div>
  );
}

/* ---------- exported deployment section ---------- */

export function DeploymentShowcase({
  onSelectDeployment,
}: {
  onSelectDeployment: (planName: string) => void;
}) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className="relative space-y-16 sm:space-y-20 lg:space-y-24">
      {/* Continuous flowing architectural signal line connecting the 3 deployment diagrams */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 900"
        preserveAspectRatio="none"
        className="pointer-events-none hidden md:block absolute inset-0 w-full h-full z-0"
        fill="none"
      >
        <defs>
          <linearGradient id="torkq-deploy-flow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#186042" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#124532" stopOpacity="1" />
            <stop offset="100%" stopColor="#B9F54B" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M 792 155 C 792 295, 208 295, 208 450 C 208 605, 792 605, 792 745"
          stroke="#C7D7CE"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          vectorEffect="non-scaling-stroke"
        />
        {!reducedMotion && (
          <motion.path
            d="M 792 155 C 792 295, 208 295, 208 450 C 208 605, 792 605, 792 745"
            stroke="url(#torkq-deploy-flow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={100}
            strokeDasharray="14 86"
            initial={{ strokeDashoffset: 100 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </svg>

      {/* 01 · Managed Cloud */}
      <FeatureUIRow
        titleLead="Managed Cloud ready"
        titleAccent="in under 5 minutes."
        body="Ready to deploy in under 5 minutes with zero infrastructure to manage—giving your team instant protection across 100+ AI providers."
        ctaLabel="Request a Demo"
        onCtaClick={() => onSelectDeployment('Managed Cloud')}
        tone="forest"
        visual={<ManagedCloudDiagram />}
      />

      {/* 02 · Self-Hosted VPC */}
      <FeatureUIRow
        reverse
        titleLead="Self-Hosted VPC inside"
        titleAccent="your own network."
        body="Deploy inside your private VPC, Kubernetes cluster, or on-premise network so prompts, encryption keys, and audit logs never leave your control."
        ctaLabel="Request a Demo"
        onCtaClick={() => onSelectDeployment('Self-Hosted VPC')}
        tone="night"
        visual={<SelfHostedVpcDiagram />}
      />

      {/* 03 · Hybrid Gateway */}
      <FeatureUIRow
        titleLead="Hybrid Gateway that"
        titleAccent="masks before egress."
        body="Run PII detection, pseudonymisation, and vaulting inside your perimeter before routing sanitised prompts to external AI providers."
        ctaLabel="Request a Demo"
        onCtaClick={() => onSelectDeployment('Hybrid Gateway')}
        tone="forest"
        visual={<HybridBoundaryDiagram />}
      />
    </div>
  );
}
