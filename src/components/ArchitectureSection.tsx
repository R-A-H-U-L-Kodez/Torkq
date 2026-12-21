import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Check, Lock } from 'lucide-react';

const EASE_ENTER: [number, number, number, number] = [0.16, 1, 0.3, 1];

function StepFlowArrow({
  visible,
  reducedMotion,
  delay = 0,
}: {
  visible: boolean;
  reducedMotion: boolean;
  delay?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex items-center justify-center shrink-0 self-center -mx-1"
    >
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none" className="overflow-visible">
        <line
          x1="0"
          y1="8"
          x2="23"
          y2="8"
          stroke="#C7D7CE"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        {!reducedMotion && visible && (
          <motion.line
            x1="0"
            y1="8"
            x2="23"
            y2="8"
            stroke="#153D2C"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="34 66"
            initial={{ strokeDashoffset: 100 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay }}
          />
        )}
        <path
          d="M19.5 4.5L23.5 8L19.5 11.5"
          stroke="#153D2C"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function ArchitectureSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reducedMotion = Boolean(useReducedMotion());
  const visible = inView || reducedMotion;

  return (
    <section
      id="architecture"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#FAFDFB] border-t border-slate-200/80"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#186042] mb-2.5">
            How It Works
          </p>
          <h2 className="text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0D1E17] [text-wrap:balance]">
            Zero-friction AI security{' '}
            <span className="font-serif italic font-medium text-[#153D2C]">
              in three steps.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Connect once, then inspect and protect every prompt without slowing down your team.
          </p>
        </div>

        {/* 3-Step Horizontal Flow: 1. Connect -> 2. Inspect -> 3. Protect */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-5 lg:gap-4">
          {/* STEP 1 · CONNECT */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.05 }}
            className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-[0_12px_30px_-24px_rgba(5,31,22,0.22)]"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#0D1E17] tracking-tight">1. Connect</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Point your AI apps or browser workspaces through Torkq with a single gateway URL.
              </p>
            </div>

            {/* Tiny UI Snippet: Gateway Endpoint Routing */}
            <div className="rounded-xl bg-[#051F16] p-3.5 text-white border border-[#124532]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#9BB5AA] mb-2">
                <span>AI SDK CONFIG</span>
                <span className="text-[#B9F54B]">1-line route</span>
              </div>
              <div className="rounded-lg bg-[#041711] border border-white/10 px-3 py-2 font-mono text-[11px] text-[#CBE896] truncate">
                baseURL: &quot;gateway.torkq.com/v1&quot;
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#A5BDB3]">
                <span>OpenAI · Anthropic · Gemini</span>
                <span className="inline-flex items-center gap-1 text-[#B9F54B] font-medium">
                  <Check className="w-3 h-3" /> Routed
                </span>
              </div>
            </div>
          </motion.div>

          <StepFlowArrow visible={visible} reducedMotion={reducedMotion} />

          {/* STEP 2 · INSPECT */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.14 }}
            className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-[0_12px_30px_-24px_rgba(5,31,22,0.22)]"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#0D1E17] tracking-tight">2. Inspect</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Every prompt and response is scanned inline for sensitive data and injection threats.
              </p>
            </div>

            {/* Tiny UI Snippet: Inline Scanner Findings */}
            <div className="rounded-xl bg-[#F5F8F6] p-3.5 border border-[#DCE6E0]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#186042] mb-2">
                <span>INLINE SCANNER</span>
                <span>2 checks</span>
              </div>
              <div className="rounded-lg bg-white border border-slate-200/80 px-3 py-2 text-[11.5px] text-[#0D1E17]">
                Send invoice to{' '}
                <span className="rounded bg-[#FEF3C7] text-[#92400E] px-1 py-0.5 font-mono text-[10.5px]">
                  john@acme.com
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#4A5E56]">
                <span>PII flagged</span>
                <span className="inline-flex items-center gap-1 text-[#124532] font-medium">
                  <Check className="w-3 h-3" /> Safe prompt
                </span>
              </div>
            </div>
          </motion.div>

          <StepFlowArrow visible={visible} reducedMotion={reducedMotion} delay={0.35} />

          {/* STEP 3 · PROTECT */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.23 }}
            className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-[0_12px_30px_-24px_rgba(5,31,22,0.22)]"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#0D1E17] tracking-tight">3. Protect</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Sensitive values are masked before reaching AI models, and every decision is logged.
              </p>
            </div>

            {/* Tiny UI Snippet: Redacted Egress + Audit Decision */}
            <div className="rounded-xl bg-[#051F16] p-3.5 text-white border border-[#124532]">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#9BB5AA] mb-2">
                <span>SAFE OUTPUT</span>
                <span className="inline-flex items-center gap-1 text-[#B9F54B]">
                  <Lock className="w-3 h-3" /> Masked
                </span>
              </div>
              <div className="rounded-lg bg-[#041711] border border-white/10 px-3 py-2 text-[11.5px] text-white/90">
                Send invoice to{' '}
                <span className="font-mono text-[10.5px] font-semibold text-[#B9F54B]">
                  [EMAIL_1]
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#A5BDB3]">
                <span>Policy: Redact &amp; Allow</span>
                <span className="text-[#B9F54B] font-medium">Logged</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
