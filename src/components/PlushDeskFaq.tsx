import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as RKeyboardEvent,
  type ReactNode,
} from "react"
import { Mail } from "lucide-react"

export interface PlushFaqItem {
  q: string
  /** Plain text. The configured contact email becomes a mailto link. */
  a: string
}

export interface PlushDeskFaqProps {
  /** Two headline lines; the second is rendered in Torkq's editorial serif italic accent. */
  title?: [string, string]
  items?: PlushFaqItem[]
  /** Address linked wherever it appears in an answer. */
  email?: string
  /** Index of the question open on load, or null for all closed. */
  defaultOpen?: number | null
  className?: string
}

const EMAIL = "enterprise@torkq.com"

const DEFAULT_ITEMS: PlushFaqItem[] = [
  {
    q: "How do administrators monitor AI activity?",
    a: "Activity and security events captured by Torkq and its local Sentinel engine can be reported to a central dashboard so administrators can review originating apps, models, usage, and policy outcomes in one place.",
  },
  {
    q: "What can Torkq detect and record on an endpoint?",
    a: "Torkq identifies AI applications, agents, and SDK-based programs running on an endpoint and tracks their processes and network connections. For supported, intercepted AI requests, it can record the originating application, provider and model, prompt and response, token usage, and tool calls or results when available.",
  },
  {
    q: "How does the local Sentinel engine handle sensitive data?",
    a: "Sentinel checks request content locally for sensitive information such as personal data and credentials, then applies policy to allow the request, mask sensitive values before they leave the device, or block it.",
  },
  {
    q: "How quickly can we get started with a pilot?",
    a: "Managed cloud pilots can be up and running in under a day, while self-hosted VPC or hybrid deployments typically take about one sprint.",
  },
]

/** Roving focus between question buttons. Returns -1 for keys it does not handle. */
export function nextIndex(i: number, key: string, n: number) {
  if (key === "ArrowDown") return (i + 1) % n
  if (key === "ArrowUp") return (i - 1 + n) % n
  if (key === "Home") return 0
  if (key === "End") return n - 1
  return -1
}

/** Cut an answer into text and mailto links. */
export function splitEmail(text: string, email: string) {
  if (!email || text.indexOf(email) < 0) return [text]
  const out: string[] = []
  text.split(email).forEach((part, i) => {
    if (i) out.push("@@" + email)
    if (part) out.push(part)
  })
  return out
}

const CSS =
  ".tfaq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.22,1,.36,1)}" +
  ".tfaq-item[data-open='true'] .tfaq-a{grid-template-rows:1fr}" +
  ".tfaq-ai{min-height:0;overflow:hidden}" +
  ".tfaq-at{opacity:0;transform:translateY(-4px);transition:opacity .25s ease,transform .35s cubic-bezier(.22,1,.36,1)}" +
  ".tfaq-item[data-open='true'] .tfaq-at{opacity:1;transform:translateY(0);transition:opacity .38s ease .14s,transform .45s cubic-bezier(.22,1,.36,1) .14s}" +
  "@media (prefers-reduced-motion:reduce){.tfaq-a,.tfaq-at{transition:none!important}}"

export default function PlushDeskFaq({
  title = ["Good questions,", "honest answers."],
  items = DEFAULT_ITEMS,
  email = EMAIL,
  defaultOpen = 0,
  className = "",
}: PlushDeskFaqProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 68,
    y: 28,
    active: false,
  })

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
      setPointer({ x, y, active: true })
    }
    const onLeave = () => {
      setPointer((prev) => ({ ...prev, active: false }))
    }

    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerleave", onLeave)
    return () => {
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  const toggle = (i: number) => {
    setOpen((cur) => (cur === i ? null : i))
  }

  const onKey = (e: RKeyboardEvent, i: number) => {
    const j = nextIndex(i, e.key, items.length)
    if (j < 0) return
    e.preventDefault()
    btnRefs.current[j]?.focus()
  }

  const answer = (text: string): ReactNode[] =>
    splitEmail(text, email).map((part, k) =>
      part.startsWith("@@") ? (
        <a
          key={k}
          href={"mailto:" + email}
          className="font-medium text-[#124532] underline decoration-[#124532]/40 underline-offset-4 hover:decoration-[#124532] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124532] rounded-sm"
        >
          {email}
        </a>
      ) : (
        <span key={k}>{part}</span>
      )
    )

  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden bg-[#051F16] py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <style>{CSS}</style>

      {/* Architectural Dot Grid + Vignette matching Torkq HeroSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-pattern opacity-70"
        style={{
          maskImage: "radial-gradient(ellipse 80% 72% at 50% 50%, #000 28%, transparent 88%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 72% at 50% 50%, #000 28%, transparent 88%)",
        }}
      />

      {/* Ambient Forest & Lime Edge Flares */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 w-[420px] h-[420px] rounded-full opacity-35 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(169,240,62,0.5) 0%, rgba(17,74,54,0.35) 50%, rgba(5,31,22,0) 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-28 w-[460px] h-[460px] rounded-full opacity-35 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(185,245,75,0.45) 0%, rgba(28,120,58,0.35) 48%, rgba(5,31,22,0) 75%)",
        }}
      />

      {/* Subtle Pointer-Tracked Radial Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(185,245,75,0.10), rgba(185,245,75,0) 64%)`,
        }}
      />

      {/* Main White FAQ Card */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          role="region"
          aria-labelledby="tfaq-title"
          className="rounded-2xl sm:rounded-3xl bg-white border border-white/15 shadow-[0_28px_60px_-28px_rgba(4,23,17,0.8),0_10px_24px_-12px_rgba(4,23,17,0.45)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Clean Editorial Heading + Simple Contact */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col justify-between gap-6">
              <h2
                id="tfaq-title"
                className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0D1E17]"
              >
                <span className="block">{title[0]}</span>
                <span className="block mt-1 font-serif italic font-medium text-[#153D2C]">
                  {title[1]}
                </span>
              </h2>

              <div className="pt-4 border-t border-[#E2EBE6] text-sm text-[#4A5E56]">
                <span className="block mb-1.5">Have another question?</span>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#124532] hover:text-[#0D1E17] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{email}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Accessible Accordion List */}
            <ul className="lg:col-span-8 list-none m-0 p-0 flex flex-col gap-2.5">
              {items.map((it, i) => {
                const isOpen = open === i
                return (
                  <li
                    key={i}
                    data-open={isOpen ? "true" : "false"}
                    className={`tfaq-item rounded-xl border transition-colors duration-200 overflow-hidden ${
                      isOpen
                        ? "border-[#9EC0AF] bg-[#F5F8F6] shadow-[0_8px_22px_-16px_rgba(18,69,50,0.35)]"
                        : "border-[#E2EBE6] bg-white hover:border-[#C7D7CE] hover:bg-[#F8FBF9]"
                    }`}
                  >
                    <button
                      ref={(el) => {
                        btnRefs.current[i] = el
                      }}
                      type="button"
                      id={`tfaq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`tfaq-a-${i}`}
                      onClick={() => toggle(i)}
                      onKeyDown={(e) => onKey(e, i)}
                      className="w-full grid grid-cols-[20px_minmax(0,1fr)] items-start gap-x-3.5 px-4 sm:px-5 py-3.5 sm:py-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#124532] rounded-xl"
                    >
                      <span
                        aria-hidden="true"
                        className="relative w-3.5 h-3.5 justify-self-center mt-[3px]"
                      >
                        <span
                          className={`absolute left-0 top-[6.25px] w-3.5 h-[1.5px] rounded-full transition-colors duration-200 ${
                            isOpen ? "bg-[#124532]" : "bg-[#162921]"
                          }`}
                        />
                        <span
                          className={`absolute left-0 top-[6.25px] w-3.5 h-[1.5px] rounded-full transition-all duration-300 ${
                            isOpen ? "rotate-0 bg-[#124532]" : "rotate-90 bg-[#162921]"
                          }`}
                        />
                      </span>
                      <span
                        className={`text-sm sm:text-[15.5px] leading-snug tracking-[-0.01em] transition-colors duration-200 ${
                          isOpen ? "font-semibold text-[#124532]" : "font-medium text-[#0D1E17]"
                        }`}
                      >
                        {it.q}
                      </span>
                    </button>

                    <div
                      id={`tfaq-a-${i}`}
                      role="region"
                      aria-labelledby={`tfaq-q-${i}`}
                      className="tfaq-a"
                      ref={(el) => {
                        if (el) el.inert = !isOpen
                      }}
                    >
                      <div className="tfaq-ai">
                        <p className="tfaq-at m-0 pl-[50px] sm:pl-[54px] pr-5 sm:pr-6 pb-4 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4A5E56]">
                          {answer(it.a)}
                        </p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
