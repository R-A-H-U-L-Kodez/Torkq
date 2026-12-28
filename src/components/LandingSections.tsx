import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Database,
  Eye,
  FileCheck2,
  Network,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { TorkqMark } from './TorkqLogo';
import { ArchitectureSection } from './ArchitectureSection';
import { EndpointDetectionSection } from './EndpointDetectionSection';
import { DeploymentShowcase } from './DeploymentShowcase';
import PlushDeskFaq from './PlushDeskFaq';

export type SolutionKey = 'dlp' | 'shadow' | 'compliance';

interface LandingSectionsProps {
  onOpenModal: (mode: 'demo' | 'signin', selectedPlan?: string) => void;
  activeSolution?: SolutionKey;
  onSelectSolution?: (key: SolutionKey) => void;
}

const PLATFORM_MODULES = [
  {
    id: 'endpoint-discovery',
    index: '01',
    name: 'Endpoint Discovery',
    icon: Network,
    summary:
      'Identify AI applications, agents, and SDK-based programs running on an endpoint and track their activity.',
    stage: 'Process & Network Tracking',
    capabilities: [
      'Detect desktop AI applications, autonomous agents, and SDK-based programs on devices',
      'Track running processes and outbound network connections tied to AI workloads',
      'Attribute activity back to the originating application for administrator visibility',
    ],
  },
  {
    id: 'sentinel-engine',
    index: '02',
    name: 'Local Sentinel Engine',
    icon: ShieldCheck,
    summary:
      'Inspect supported, intercepted AI request content locally for sensitive information before it leaves the device.',
    stage: 'On-Device Content Inspection',
    capabilities: [
      'Check request content for personal data, credentials, and other sensitive fields locally',
      'Evaluate content on the endpoint before payloads travel to external AI services',
      'Apply policy decisions consistently across supported intercepted requests',
    ],
  },
  {
    id: 'request-interception',
    index: '03',
    name: 'Request Interception & Capture',
    icon: ShieldAlert,
    summary:
      'Record rich context for supported, intercepted AI requests—including prompts, responses, tokens, and tool calls.',
    stage: 'Interaction Telemetry',
    capabilities: [
      'Record the originating application, AI provider, and selected model per request',
      'Capture prompt and response content along with token usage metrics',
      'Log tool calls and tool results when available from the intercepted interaction',
    ],
  },
  {
    id: 'policy-engine',
    index: '04',
    name: 'Policy Enforcement',
    icon: SlidersHorizontal,
    summary:
      'Apply policy after Sentinel checks content to allow requests, mask sensitive values, or block egress.',
    stage: 'Allow · Mask · Block',
    capabilities: [
      'Allow compliant AI requests to proceed without interrupting endpoint workflows',
      'Mask sensitive personal data or credentials before they leave the device',
      'Block disallowed requests locally when content violates organizational policy',
    ],
  },
  {
    id: 'provider-management',
    index: '05',
    name: 'Provider & Model Visibility',
    icon: Server,
    summary:
      'See which external and self-hosted AI providers and models are used across endpoints.',
    stage: 'Multi-Provider Oversight',
    capabilities: [
      'Track usage across OpenAI, Anthropic, Google Gemini, Azure AI, and self-hosted endpoints',
      'Correlate originating applications with provider endpoints, models, and token usage',
      'Manage supported integrations through one unified security control layer',
    ],
  },
  {
    id: 'central-dashboard',
    index: '06',
    name: 'Central Admin Dashboard',
    icon: Database,
    summary:
      'Report endpoint activity and security events to a centralized workspace for administrators.',
    stage: 'Centralized Admin Workspace',
    capabilities: [
      'Consolidate AI activity logs and Sentinel security events in one admin dashboard',
      'Give administrators visibility across originating apps, models, tokens, and policy actions',
      'Report activity and security events from endpoints to a centralized dashboard',
    ],
  },
];

const SOLUTIONS_DATA: Record<
  SolutionKey,
  {
    label: string;
    heading: string;
    summary: string;
    points: string[];
    ruleTitle: string;
    rules: { label: string; value: string }[];
  }
> = {
  dlp: {
    label: 'Data Loss Prevention',
    heading: 'Check sensitive content locally before requests leave the device',
    summary:
      'Torkq’s local Sentinel engine checks supported, intercepted AI requests for personal data and credentials, then applies policy to allow, mask, or block them.',
    points: [
      'Detect personal data and credentials inside supported, intercepted requests',
      'Mask sensitive values locally before they leave the endpoint or block the request',
      'Report triggered security events straight to the central admin dashboard',
    ],
    ruleTitle: 'Policy Snapshot · Local Sentinel',
    rules: [
      { label: 'Checks', value: 'Personal data, credentials, sensitive content' },
      { label: 'Action', value: 'Allow, mask before egress, or block' },
      { label: 'Runs on', value: 'Local Sentinel engine on the endpoint' },
      { label: 'Reported', value: 'Security events sent to central dashboard' },
    ],
  },
  shadow: {
    label: 'Shadow AI',
    heading: 'Identify AI apps, agents, and SDKs running across your endpoints',
    summary:
      'Track processes and network connections from AI applications, agents, and SDK-based programs so administrators see how AI is actually used.',
    points: [
      'Identify AI applications, agents, and SDK-based programs running on endpoints',
      'Track associated processes and outbound network connections continuously',
      'Report discovered activity to a centralized administrator workspace',
    ],
    ruleTitle: 'Policy Snapshot · Endpoint Discovery',
    rules: [
      { label: 'Identifies', value: 'AI apps, agents, SDK-based programs' },
      { label: 'Tracks', value: 'Processes and network connections' },
      { label: 'Visibility', value: 'Originating app, provider, and model' },
      { label: 'Reported', value: 'Centralized dashboard for administrators' },
    ],
  },
  compliance: {
    label: 'Request Auditing & Trace',
    heading: 'Detailed records for supported, intercepted AI requests',
    summary:
      'Capture structured interaction telemetry—originating app, provider and model, prompt and response, token usage, and tool calls or results when available.',
    points: [
      'Record originating application, provider, model, prompt, response, and token usage',
      'Capture tool calls and tool results when available in supported requests',
      'Report activity and Sentinel policy events to administrators in one dashboard',
    ],
    ruleTitle: 'Policy Snapshot · Activity & Telemetry',
    rules: [
      { label: 'Captures', value: 'App, provider, model, prompt & response' },
      { label: 'Telemetry', value: 'Token usage & tool calls/results when available' },
      { label: 'Controls', value: 'Sentinel allow, mask, or block outcome' },
      { label: 'Dashboard', value: 'Centralized admin reporting' },
    ],
  },
};

const FEATURED_PROVIDERS: {
  id: string;
  logo: string;
  logoFullBleed?: boolean;
  name: string;
  deployment: string;
}[] = [
  {
    id: 'openai',
    logo: '/assets/aistudio/image_70299aa8.png',
    name: 'OpenAI',
    deployment: 'Cloud API',
  },
  {
    id: 'anthropic',
    logo: '/assets/aistudio/image_1985d16d.png',
    logoFullBleed: true,
    name: 'Anthropic',
    deployment: 'Cloud API',
  },
  {
    id: 'gemini',
    logo: '/assets/aistudio/image_5cf2d137.png',
    name: 'Google Gemini',
    deployment: 'Cloud & Vertex AI',
  },
  {
    id: 'azure-ai',
    logo: '/assets/aistudio/image_ea7eba91.png',
    name: 'Azure AI',
    deployment: 'Enterprise Cloud',
  },
  {
    id: 'ollama',
    logo: '/assets/aistudio/image_964a5e51.png',
    name: 'Ollama',
    deployment: 'Self-Hosted',
  },
  {
    id: 'hugging-face',
    logo: '/assets/aistudio/image_0ad97b4f.png',
    name: 'Hugging Face',
    deployment: 'Open Models',
  },
];

const PRICING_POINTS = [
  {
    index: '01',
    label: 'Licensing',
    title: 'Annual flat contract',
    detail: 'Scoped by deployment model and AI traffic volume.',
  },
  {
    index: '02',
    label: 'Platform',
    title: 'Everything included',
    detail: 'All 6 security modules, 100+ AI providers, and unlimited policies.',
  },
  {
    index: '03',
    label: 'Deployment',
    title: 'Cloud, VPC, or Hybrid',
    detail: 'Run inside your own network or as a managed gateway.',
  },
];

export function LandingSections({
  onOpenModal,
  activeSolution: controlledSolution,
  onSelectSolution,
}: LandingSectionsProps) {
  const [internalSolution, setInternalSolution] = useState<SolutionKey>('dlp');
  const activeSolution = controlledSolution ?? internalSolution;
  const setActiveSolution = (key: SolutionKey) => {
    setInternalSolution(key);
    onSelectSolution?.(key);
  };

  const currentSolution = SOLUTIONS_DATA[activeSolution];

  return (
    <div className="bg-white text-[#0D1E17]">
      {/* 1. COMPACT TECHNICAL CAPABILITY STRIP */}
      <section aria-label="Core security capabilities" className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-0 lg:divide-x divide-slate-200/80">
            {[
              {
                icon: ShieldCheck,
                title: 'Data Protection',
                description: 'PII detection and redaction',
              },
              {
                icon: Eye,
                title: 'Threat Inspection',
                description: 'Prompt and response analysis',
              },
              {
                icon: SlidersHorizontal,
                title: 'Policy Control',
                description: 'Configurable enforcement',
              },
              {
                icon: FileCheck2,
                title: 'Auditability',
                description: 'Centralised activity records',
              },
            ].map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className={`flex items-start gap-3.5 ${
                    idx === 0 ? 'lg:pr-6' : idx === 3 ? 'lg:pl-6' : 'lg:px-6'
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EFF9DD] text-[#113526] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-[15px] font-semibold text-[#0D1E17] tracking-tight">
                      {cap.title}
                    </h2>
                    <p className="mt-0.5 text-xs sm:text-[13.5px] text-slate-500 leading-snug">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. PLATFORM ARCHITECTURE — SIX CORE MODULES */}
      <section id="platform" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-[clamp(1.85rem,3.8vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0D1E17] [text-wrap:balance]">
              One unified control plane for{' '}
              <span className="font-serif italic font-medium text-[#153D2C]">
                enterprise AI.
              </span>
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mx-auto">
              Powerful guardrails made completely intuitive—operating inline across every AI tool
              your team uses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="relative overflow-hidden text-left rounded-2xl p-6 sm:p-7 border bg-[#F3F8FC] border-slate-200/70 flex flex-col justify-between"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-7 -right-7 opacity-[0.14]"
                  >
                    <TorkqMark className="w-28 h-28" color="#9DC882" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#D9F99D] text-[#0A2218] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                        {mod.index}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-[#0D1E17] tracking-tight">
                      {mod.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{mod.summary}</p>
                  </div>

                  <div className="relative z-10 mt-5 pt-4 border-t border-slate-200/70 text-xs text-slate-500">
                    {mod.stage}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2A. ENDPOINT AI DETECTION & SHADOW AI DEFENSE */}
      <EndpointDetectionSection onOpenModal={onOpenModal} />

      {/* 2B. LOGICAL ARCHITECTURE SECTION */}
      <ArchitectureSection />

      {/* 3. SOLUTIONS SECTION */}
      <section
        id="solutions"
        className="scroll-mt-20 py-14 sm:py-16 lg:py-20 bg-[#F7FAF8] border-y border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
            <div className="max-w-xl">
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0D1E17] [text-wrap:balance]">
                Custom policies and{' '}
                <span className="font-serif italic font-medium text-[#153D2C]">
                  instant audit traces.
                </span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Torkq security solutions"
              className="grid grid-cols-1 sm:grid-cols-3 lg:inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200/80 w-full lg:w-auto lg:self-end"
            >
              {(Object.keys(SOLUTIONS_DATA) as SolutionKey[]).map((key) => {
                const isActive = activeSolution === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSolution(key)}
                    className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 text-center ${
                      isActive
                        ? 'bg-[#062118] text-[#B9F54B]'
                        : 'text-slate-600 hover:text-[#0D1E17]'
                    }`}
                  >
                    {SOLUTIONS_DATA[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="relative overflow-hidden lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 opacity-[0.14]"
              >
                <TorkqMark className="w-44 h-44" color="#9DC882" />
              </div>

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0D1E17] leading-snug">
                  {currentSolution.heading}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {currentSolution.summary}
                </p>

                <ul className="mt-6 pt-5 border-t border-slate-100 space-y-3">
                  {currentSolution.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#162921]">
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-[#EFF9DD] text-[#0A2218] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative overflow-hidden lg:col-span-5 bg-[#062118] text-white p-6 sm:p-8 lg:p-9 flex flex-col justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -right-12 opacity-[0.07]"
              >
                <TorkqMark className="w-44 h-44" color="#B9F54B" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <span className="text-xs font-medium text-[#B9F54B]">
                    {currentSolution.ruleTitle}
                  </span>
                  <TorkqMark className="w-4 h-4 opacity-80 shrink-0" />
                </div>

                <dl className="mt-4 divide-y divide-white/10">
                  {currentSolution.rules.map((rule) => (
                    <div
                      key={rule.label}
                      className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 items-baseline"
                    >
                      <dt className="sm:col-span-4 font-mono text-[11px] text-[#9BB5AA]">
                        {rule.label}
                      </dt>
                      <dd className="sm:col-span-8 text-xs sm:text-[13px] text-white/95 font-medium leading-snug">
                        {rule.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4A. AI PROVIDER INTEGRATIONS — 100+ PROVIDERS LOGO STRIP */}
      <section id="integrations" className="scroll-mt-20 py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-8 sm:mb-10">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0D1E17] [text-wrap:balance]">
                Works wherever your team{' '}
                <span className="font-serif italic font-medium text-[#153D2C]">
                  uses AI.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                Connect commercial APIs, enterprise clouds, and self-hosted models through one
                simple gateway—with zero app rewrites.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
              {FEATURED_PROVIDERS.map((provider, idx) => {
                const leftBorder =
                  idx === 1 || idx === 5
                    ? 'border-l'
                    : idx === 2 || idx === 4
                      ? 'sm:border-l'
                      : idx === 3
                        ? 'border-l sm:border-l-0 lg:border-l'
                        : '';
                const topBorder =
                  idx === 2 ? 'border-t sm:border-t-0' : idx >= 3 ? 'border-t lg:border-t-0' : '';
                return (
                  <div
                    key={provider.id}
                    className={`flex flex-col items-center text-center px-4 py-6 sm:py-7 border-slate-200/80 hover:bg-[#FAFDFB] transition-colors ${leftBorder} ${topBorder}`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shrink-0 overflow-hidden mb-3.5 ${
                        provider.logoFullBleed ? 'p-0' : 'p-2'
                      }`}
                    >
                      <img
                        src={provider.logo}
                        alt={`${provider.name} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-[#0D1E17] tracking-tight">
                      {provider.name}
                    </h3>
                    <span className="mt-0.5 text-xs text-slate-400">{provider.deployment}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4B. DEDICATED DEPLOYMENT SECTION — ALTERNATING FEATURE UI ROWS */}
      <section
        id="deployment"
        className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#FAFDFB] border-t border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0D1E17] [text-wrap:balance]">
                Deploy today,{' '}
                <span className="font-serif italic font-medium text-[#153D2C]">
                  on your terms.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                Choose where prompts are inspected, where keys live, and how fast you launch.
              </p>
            </div>
          </div>

          <DeploymentShowcase
            onSelectDeployment={(planName) => onOpenModal('demo', planName)}
          />
        </div>
      </section>

      {/* 5. PRICING SECTION — CONCISE CUSTOM ENTERPRISE LICENSING */}
      <section id="pricing" className="scroll-mt-20 pt-14 sm:pt-16 lg:pt-20 bg-[#F7FAF8] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0D1E17] [text-wrap:balance]">
                Custom enterprise{' '}
                <span className="font-serif italic font-medium text-[#153D2C]">licensing.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                No tiers or feature paywalls. Every agreement includes the full platform, priced on
                your deployment footprint.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full bg-white border-y border-slate-300/80 rounded-none">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-300/80">
            {PRICING_POINTS.map((point) => (
              <div key={point.index} className="px-6 sm:px-10 lg:px-12 py-8 sm:py-10">
                <h3 className="text-base sm:text-lg font-semibold text-[#0D1E17] tracking-tight">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{point.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE FAQ SECTION */}
      <section id="faq" data-nav-surface="dark" className="scroll-mt-20">
        <PlushDeskFaq />
      </section>

      {/* 7. CLOSING CTA BANNER */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#051F16] px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 cta-dot-pattern"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 w-96 h-96 rounded-full opacity-45 blur-[100px]"
              style={{
                background: 'radial-gradient(circle, rgba(185,245,75,0.85) 0%, rgba(5,31,22,0) 70%)',
              }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-8">
              <div className="max-w-2xl">
                <h2 className="text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] [text-wrap:balance]">
                  Secure every interaction{' '}
                  <span className="font-serif italic font-medium text-[#B9F54B]">
                    with AI.
                  </span>
                </h2>
                <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-[#A5BDB3] max-w-xl leading-relaxed">
                  Start protecting your AI workflows in under 5 minutes. No credit card required.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenModal('demo')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3.5 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Request a Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
