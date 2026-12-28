import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Ban,
  Bot,
  Check,
  Code2,
  EyeOff,
  Laptop,
  ShieldAlert,
} from 'lucide-react';

interface EndpointDetectionSectionProps {
  onOpenModal: (mode: 'demo' | 'signin') => void;
}

type DetectionCategory = 'all' | 'app' | 'agent' | 'sdk' | 'shadow';
type PolicyAction = 'Allowed' | 'Masked locally' | 'Blocked' | 'Flagged';

interface EndpointRecord {
  id: string;
  name: string;
  process: string;
  category: Exclude<DetectionCategory, 'all'>;
  categoryLabel: string;
  providerModel: string;
  destination: string;
  shadowRisk: boolean;
  action: PolicyAction;
  tokens: string;
  toolCalls: string;
  promptPreview: string;
  responseNote: string;
  sentinelNote: string;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FILTER_TABS: { key: DetectionCategory; label: string }[] = [
  { key: 'all', label: 'All detected' },
  { key: 'shadow', label: 'Shadow AI' },
  { key: 'app', label: 'AI apps' },
  { key: 'agent', label: 'Agents' },
  { key: 'sdk', label: 'SDK programs' },
];

const ENDPOINT_RECORDS: EndpointRecord[] = [
  {
    id: 'unmanaged-chat',
    name: 'Personal AI Desktop Client',
    process: 'ai-helper-desktop · pid 4821',
    category: 'shadow',
    categoryLabel: 'Shadow AI · Desktop app',
    providerModel: 'Unapproved provider · external-chat',
    destination: 'api.unapproved-ai.net:443',
    shadowRisk: true,
    action: 'Blocked',
    tokens: '1,240 req tokens',
    toolCalls: 'None',
    promptPreview: 'Customer export containing email addresses and internal API key.',
    responseNote: 'Request stopped on device before leaving the endpoint.',
    sentinelNote: 'Blocked by policy: unapproved AI application with detected credentials.',
  },
  {
    id: 'coding-agent',
    name: 'Local Code Review Agent',
    process: 'code-agent-cli · pid 9104',
    category: 'agent',
    categoryLabel: 'Agent · CLI process',
    providerModel: 'Anthropic · claude-sonnet-4',
    destination: 'api.anthropic.com:443',
    shadowRisk: false,
    action: 'Masked locally',
    tokens: '3,810 in / 920 out',
    toolCalls: 'read_diff, list_files',
    promptPreview: 'Patch review containing staging token [API_KEY_1] and user [EMAIL_1].',
    responseNote: 'Response logged and delivered with sensitive values masked.',
    sentinelNote: 'Sentinel masked 2 sensitive fields locally before outbound egress.',
  },
  {
    id: 'sdk-worker',
    name: 'Billing Triage Script',
    process: 'python3 triage_worker.py · pid 2317',
    category: 'sdk',
    categoryLabel: 'SDK program · OpenAI SDK',
    providerModel: 'OpenAI · gpt-4.1-mini',
    destination: 'api.openai.com:443',
    shadowRisk: true,
    action: 'Flagged',
    tokens: '1,480 in / 310 out',
    toolCalls: 'lookup_invoice',
    promptPreview: 'Support ticket summary routed through an unregistered local script.',
    responseNote: 'Activity reported to the central dashboard for admin review.',
    sentinelNote: 'Unregistered SDK program detected via process and network tracking.',
  },
  {
    id: 'approved-copilot',
    name: 'Workspace Assistant',
    process: 'workspace-assistant · pid 6152',
    category: 'app',
    categoryLabel: 'AI app · Approved',
    providerModel: 'Google · gemini-2.5-pro',
    destination: 'generativelanguage.googleapis.com:443',
    shadowRisk: false,
    action: 'Allowed',
    tokens: '640 in / 410 out',
    toolCalls: 'None',
    promptPreview: 'Draft release notes from public changelog entries.',
    responseNote: 'Standard prompt and response recorded for auditability.',
    sentinelNote: 'No personal data or credentials detected; approved provider policy.',
  },
];

const DETECTION_PILLARS = [
  {
    index: '01',
    title: 'Surface shadow AI on every endpoint',
    description:
      'Spot unmanaged desktop apps, local agents, and scripts calling model APIs directly by tracking running processes and outbound network connections—not just browser tabs.',
  },
  {
    index: '02',
    title: 'Capture full request context',
    description:
      'For supported, intercepted requests, record the originating application, provider and model, prompt and response, token usage, and tool calls or results when available.',
  },
  {
    index: '03',
    title: 'Enforce locally with Sentinel',
    description:
      'Inspect request content on the device for personal data and credentials, then apply policy to allow, mask before egress, or block—reporting every event to one central dashboard.',
  },
];

function CategoryIcon({ category }: { category: Exclude<DetectionCategory, 'all'> }) {
  if (category === 'agent') return <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />;
  if (category === 'sdk') return <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />;
  if (category === 'shadow') return <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />;
  return <Laptop className="w-4 h-4 shrink-0" aria-hidden="true" />;
}

function ActionBadge({ action }: { action: PolicyAction }) {
  if (action === 'Blocked') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300 whitespace-nowrap">
        <Ban className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Blocked</span>
      </span>
    );
  }
  if (action === 'Masked locally') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B9F54B] whitespace-nowrap">
        <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Masked locally</span>
      </span>
    );
  }
  if (action === 'Flagged') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 whitespace-nowrap">
        <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Flagged</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D1E8DF] whitespace-nowrap">
      <Check className="w-3.5 h-3.5 shrink-0 text-[#B9F54B]" aria-hidden="true" />
      <span>Allowed</span>
    </span>
  );
}

export function EndpointDetectionSection({ onOpenModal }: EndpointDetectionSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<DetectionCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(ENDPOINT_RECORDS[0].id);

  const visibleRecords = useMemo(() => {
    if (filter === 'all') return ENDPOINT_RECORDS;
    if (filter === 'shadow') return ENDPOINT_RECORDS.filter((r) => r.shadowRisk);
    return ENDPOINT_RECORDS.filter((r) => r.category === filter);
  }, [filter]);

  const activeRecord = useMemo(() => {
    return (
      visibleRecords.find((r) => r.id === selectedId) ??
      visibleRecords[0] ??
      ENDPOINT_RECORDS[0]
    );
  }, [visibleRecords, selectedId]);

  const handleFilterChange = (next: DetectionCategory) => {
    setFilter(next);
    const matching =
      next === 'all'
        ? ENDPOINT_RECORDS
        : next === 'shadow'
          ? ENDPOINT_RECORDS.filter((r) => r.shadowRisk)
          : ENDPOINT_RECORDS.filter((r) => r.category === next);
    if (matching.length > 0 && !matching.some((r) => r.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  return (
    <section
      id="endpoint-detection"
      data-nav-surface="dark"
      className="scroll-mt-20 relative overflow-hidden bg-[#051F16] text-white py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle ambient background matching Torkq dark surfaces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] hero-grid-pattern hero-grid-fade opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[480px] h-[480px] rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(185,245,75,0.65) 0%, rgba(28,120,58,0.35) 50%, rgba(5,31,22,0) 76%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              Endpoint AI detection that stops{' '}
              <span className="font-serif italic font-medium tracking-[0.01em] text-[#B9F54B]">
                shadow AI
              </span>{' '}
              at the source.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15.5px] text-[#B5CCC2] leading-relaxed">
              Torkq discovers AI applications, agents, and SDK-based programs running directly on
              employee devices—tracking their processes, network connections, and supported model
              requests before unapproved usage creates blind spots.
            </p>
          </div>
        </div>

        {/* Interactive Endpoint Detection Inspector (single elevation surface) */}
        <div className="rounded-2xl bg-[#041711] border border-white/12 overflow-hidden">
          {/* Top Filter Toolbar */}
          <div className="px-5 sm:px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Representative endpoint detections
              </h3>
              <p className="mt-0.5 text-xs text-[#8DA99D]">
                Select any row to inspect captured process, model, and Sentinel policy details.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter endpoint AI detections"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#062118] border border-white/10"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(tab.key)}
                    className={`relative min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B] ${
                      active ? 'text-[#052017]' : 'text-[#A5BDB3] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="endpoint-filter-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#B9F54B]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two-Column Split: Detection List + Detail Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Left: Interactive Detection Rows */}
            <div className="lg:col-span-7 divide-y divide-white/[0.08]">
              {visibleRecords.map((record) => {
                const isSelected = record.id === activeRecord.id;
                return (
                  <button
                    key={record.id}
                    type="button"
                    onClick={() => setSelectedId(record.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left px-5 sm:px-6 py-4 sm:py-5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B9F54B] ${
                      isSelected
                        ? 'bg-[#08291E]/90'
                        : 'bg-transparent hover:bg-white/[0.025]'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#B9F54B] text-[#052017]'
                            : 'bg-white/[0.05] text-[#B5CCC2]'
                        }`}
                      >
                        <CategoryIcon category={record.category} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm sm:text-[15px] font-semibold text-white">
                            {record.name}
                          </span>
                          {record.shadowRisk && (
                            <span className="text-xs font-medium text-amber-300">
                              <span aria-hidden="true" className="text-white/25 mr-1.5">·</span>
                              Unmanaged
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-xs text-[#8DA99D] font-mono truncate">
                          {record.process}
                        </div>
                        <div className="mt-1 text-xs text-[#A5BDB3]">
                          {record.categoryLabel}
                          <span aria-hidden="true" className="mx-1.5 text-white/25">·</span>
                          <span className="font-mono text-[11px]">{record.providerModel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 pl-12 sm:pl-0 shrink-0">
                      <ActionBadge action={record.action} />
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected
                            ? 'text-[#B9F54B] translate-x-0.5'
                            : 'text-white/30'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Record Detail Panel */}
            <div className="lg:col-span-5 bg-[#062118]/75 p-5 sm:p-7 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRecord.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="space-y-5"
                >
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <p className="text-xs text-[#8DA99D]">Captured event record</p>
                      <h4 className="mt-1 text-base sm:text-lg font-semibold text-white">
                        {activeRecord.name}
                      </h4>
                    </div>
                    <ActionBadge action={activeRecord.action} />
                  </div>

                  <dl className="space-y-3.5 text-xs sm:text-[13px]">
                    <div className="grid grid-cols-12 gap-3 items-baseline">
                      <dt className="col-span-4 text-[#8DA99D]">Connection</dt>
                      <dd className="col-span-8 font-mono text-[12px] text-[#E6F4EE] break-all">
                        {activeRecord.destination}
                      </dd>
                    </div>
                    <div className="grid grid-cols-12 gap-3 items-baseline">
                      <dt className="col-span-4 text-[#8DA99D]">Provider</dt>
                      <dd className="col-span-8 text-white">{activeRecord.providerModel}</dd>
                    </div>
                    <div className="grid grid-cols-12 gap-3 items-baseline">
                      <dt className="col-span-4 text-[#8DA99D]">Token usage</dt>
                      <dd className="col-span-8 font-mono text-[12px] text-[#E6F4EE] tabular-nums">
                        {activeRecord.tokens}
                      </dd>
                    </div>
                    <div className="grid grid-cols-12 gap-3 items-baseline">
                      <dt className="col-span-4 text-[#8DA99D]">Tool calls</dt>
                      <dd className="col-span-8 font-mono text-[12px] text-[#E6F4EE]">
                        {activeRecord.toolCalls}
                      </dd>
                    </div>
                    <div className="pt-3 border-t border-white/10">
                      <dt className="text-[#8DA99D] mb-1">Prompt &amp; response</dt>
                      <dd className="text-[#D1E8DF] leading-relaxed">
                        {activeRecord.promptPreview}
                      </dd>
                      <dd className="mt-1.5 text-xs text-[#8DA99D] leading-relaxed">
                        {activeRecord.responseNote}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-4 border-t border-white/10">
                    <p className="text-xs font-medium text-[#B9F54B]">Sentinel decision</p>
                    <p className="mt-1 text-xs sm:text-[13px] text-[#D1E8DF] leading-relaxed">
                      {activeRecord.sentinelNote}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Three Supporting Pillars on Clean Hairline Rules */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {DETECTION_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.index}
              className={`py-7 sm:py-8 ${
                idx === 0 ? 'md:pr-8' : idx === 2 ? 'md:pl-8' : 'md:px-8'
              }`}
            >
              <span className="font-mono text-xs text-[#B9F54B] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="mt-2.5 text-base sm:text-[17px] font-semibold text-white tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-[#A5BDB3] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Action Row */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#A5BDB3]">
            Events from every enrolled endpoint roll up to a single dashboard for administrators.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('architecture');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm font-medium text-[#D1E8DF] hover:text-[#B9F54B] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#B9F54B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9F54B] rounded"
            >
              See how it works
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('demo')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B]"
            >
              <span>Request a Demo</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
