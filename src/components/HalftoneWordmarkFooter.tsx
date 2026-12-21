"use client"

// Halftone Wordmark Footer — a site footer whose wordmark is set enormous and
// printed as a field of halftone dots. Each dot is sized by how much of the
// letter covers its cell, so the type keeps its edges at any scale. Move across
// it and the dots part around the pointer on springs, warming in colour as they
// are pushed off their place; click and a shock ring runs through the word.

import * as React from "react"

export interface HalftonePalette {
  /** The footer background. */
  background: string
  /** The dots at rest, and the text. */
  ink: string
  /** The colour a dot warms toward as it is pushed off its place. */
  warm: string
}

export type HalftonePreset = "night" | "paper" | "ember" | "cobalt"

export interface FooterLink {
  label: string
  href?: string
  onClick?: () => void
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface HalftoneWordmarkFooterProps {
  /** The giant word printed in dots. Lowercase reads best. */
  wordmark?: string
  /** Brand title in the top-left column. */
  label?: React.ReactNode
  /** Short description below the brand title. */
  description?: string
  /** Optional content rendered directly below the brand description. */
  brandExtra?: React.ReactNode
  /** Muted copyright / meta line along the divider. */
  meta?: string
  /** Optional builder credit displayed along the divider above the wordmark. */
  credit?: React.ReactNode
  /** Link columns along the top. */
  columns?: FooterColumn[]
  /** Show the back-to-top link. It scrolls the window to 0. Defaults to true. */
  backToTop?: boolean
  /** Starting colours. Defaults to "night". */
  preset?: HalftonePreset
  /** Colour overrides, merged over the preset. */
  palette?: { background?: string; ink?: string; warm?: string }
  /** Optional horizontal gradient colour stops across the halftone wordmark. */
  gradientStops?: string[]
  /** Distance between dot centres, in CSS px. Defaults to 6. */
  dotGap?: number
  /** How far the pointer pushes, in CSS px. Defaults to 80. */
  radius?: number
  /** How much of the word's cap height hangs below the bottom edge, -0.35–0.6. Defaults to 0. */
  crop?: number
  /** Print grain over everything, 0–1. Defaults to 0.5. */
  grain?: number
  /** Pointer and click response. Defaults to true. */
  interactive?: boolean
  /** Face for the wordmark. Heavy grotesks print best. */
  fontFamily?: string
  /** Weight of the wordmark. Defaults to 800. */
  fontWeight?: number
  /** Face for the small type. */
  monoFamily?: string
  /** Root height. A definite length, never a percentage. */
  height?: string
  /** Extra root class names. */
  className?: string
}

const PRESETS: { [K in HalftonePreset]: HalftonePalette } = {
  night: { background: "#111716", ink: "#DCEEEB", warm: "#F7C29E" },
  paper: { background: "#FAF7F2", ink: "#111716", warm: "#0E7C74" },
  ember: { background: "#17201E", ink: "#6FD4C9", warm: "#EC7D5D" },
  cobalt: { background: "#24302E", ink: "#9CC9C2", warm: "#DCEEEB" },
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "#platform" },
      { label: "Architecture", href: "#architecture" },
      { label: "Integrations", href: "#integrations" },
      { label: "Deployment", href: "#deployment" },
    ],
  },
  {
    title: "Governance",
    links: [
      { label: "Solutions", href: "#solutions" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "#home" },
      { label: "Journal", href: "#journal" },
    ],
  },
]

const SANS_STACK = '"Plus Jakarta Sans", "Helvetica Neue", Arial, system-ui, sans-serif'
const MONO_STACK = '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace'

// #region halftone
export function hwfHex(hex: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim())
  if (!m) return null
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1]
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

export function hwfRadius(coverage: number, gap: number) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage
  return Math.sqrt(c) * gap * 0.56
}

export function hwfStep(
  x: number, y: number, vx: number, vy: number,
  hx: number, hy: number, px: number, py: number, r: number,
) {
  const dx = x - px
  const dy = y - py
  const d2 = dx * dx + dy * dy
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001
    const f = (1 - d / r) * 2.6
    vx += (dx / d) * f
    vy += (dy / d) * f
  }
  vx = (vx + (hx - x) * 0.05) * 0.84
  vy = (vy + (hy - y) * 0.05) * 0.84
  return [x + vx, y + vy, vx, vy]
}

export function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number) {
  const d = Math.hypot(x - hx, y - hy)
  return span > 0 ? Math.min(1, d / span) : 0
}

export function hwfFitSize(measured: number, width: number) {
  return measured > 0 ? (width / measured) * 100 : 0
}
// #endregion

const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; min-height: var(--hwf-h); overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
}
.hwf-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; }
.hwf-inner {
  position: relative; z-index: 1; max-width: 1280px; margin: 0 auto;
  padding: clamp(44px, 5vw, 68px) clamp(16px, 3vw, 32px) 0;
}
.hwf-top {
  display: grid;
  grid-template-columns: minmax(0, 1.8fr) repeat(3, minmax(0, 1fr));
  gap: clamp(28px, 4vw, 56px);
  font-family: var(--hwf-sans);
}
.hwf-brand strong {
  display: inline-flex; align-items: center; gap: 9px;
  font-size: 17px; font-weight: 600; letter-spacing: -0.01em; color: var(--hwf-ink);
}
.hwf-desc {
  margin: 14px 0 0; max-width: 310px; font-size: 14px; line-height: 1.6;
  color: color-mix(in srgb, var(--hwf-ink) 64%, transparent);
}
.hwf-col h3 {
  margin: 0 0 18px; font-size: 15px; font-weight: 600; letter-spacing: -0.01em; color: var(--hwf-ink);
}
.hwf-col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 13px; }
.hwf-col a, .hwf-col button {
  color: color-mix(in srgb, var(--hwf-ink) 66%, transparent); text-decoration: none;
  background: none; border: 0; padding: 0; font: inherit; font-size: 14.5px; line-height: 1.4;
  text-align: left; cursor: pointer; transition: color .18s ease;
}
.hwf-col a:hover, .hwf-col button:hover { color: var(--hwf-ink); }
.hwf-col a:focus-visible, .hwf-col button:focus-visible { outline: 1px solid var(--hwf-warm); outline-offset: 3px; color: var(--hwf-ink); }
.hwf-rule {
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px 16px;
  margin-top: clamp(32px, 4vw, 48px); padding-top: 16px;
  border-top: 0.5px solid color-mix(in srgb, var(--hwf-ink) 16%, transparent);
  font-family: var(--hwf-sans); font-size: 13.5px; font-weight: 400; letter-spacing: -0.005em;
}
.hwf-meta { color: color-mix(in srgb, var(--hwf-ink) 62%, transparent); }
.hwf-credit {
  display: inline-flex; align-items: center; gap: 6px;
  color: color-mix(in srgb, var(--hwf-ink) 78%, transparent);
}
.hwf-up {
  color: inherit; text-decoration: none; opacity: .78; background: none; border: 0; padding: 0;
  font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%; transition: opacity .25s ease, background-size .35s cubic-bezier(.2,.7,.1,1);
}
.hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-up:focus-visible { outline: 1px solid currentColor; outline-offset: 3px; opacity: 1; }
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 860px) {
  .hwf-root { min-height: 0; }
  .hwf-inner { padding: 40px 20px clamp(120px, 24vw, 180px); }
  .hwf-top { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 20px; }
  .hwf-brand { grid-column: 1 / -1; }
  .hwf-desc { max-width: 440px; }
}
@media (max-width: 560px) {
  .hwf-root { min-height: 0; }
  .hwf-inner { padding: 36px 18px clamp(108px, 28vw, 140px); }
  .hwf-top { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 18px; }
  .hwf-col h3 { margin-bottom: 12px; font-size: 14px; }
  .hwf-col ul { gap: 10px; }
  .hwf-col a, .hwf-col button { font-size: 13.5px; }
  .hwf-rule { margin-top: 28px; padding-top: 14px; font-size: 12.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-col a, .hwf-col button, .hwf-up { transition: none; }
}
`

export default function HalftoneWordmarkFooter({
  wordmark = "torkq",
  label = "Torkq",
  description = "Enterprise security and governance layer for AI interactions.",
  brandExtra,
  meta = "© 2026 Torkq",
  credit,
  columns = DEFAULT_COLUMNS,
  backToTop = true,
  preset = "night",
  palette,
  gradientStops,
  dotGap = 6,
  radius = 80,
  crop = 0,
  grain = 0.5,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 800,
  monoFamily = MONO_STACK,
  height = "680px",
  className = "",
}: HalftoneWordmarkFooterProps) {
  const colors = { ...(PRESETS[preset] || PRESETS.night), ...(palette || {}) }
  const rootRef = React.useRef(null as HTMLElement | null)
  const canvasRef = React.useRef(null as HTMLCanvasElement | null)
  const ruleRef = React.useRef(null as HTMLDivElement | null)

  const opts = React.useRef({ colors, gradientStops, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark })
  opts.current = { colors, gradientStops, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark }
  const key = [wordmark, dotGap, crop, grain, fontFamily, fontWeight, colors.background, colors.ink, colors.warm, (gradientStops || []).join(",")].join("|")

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let dpr = 1
    let px = -1e5
    let py = -1e5
    let raf = 0
    let visible = true
    let awake = true
    let ring = { x: 0, y: 0, t: -1 }
    let dots = new Float32Array(0)
    let count = 0
    let grainTile = null as HTMLCanvasElement | null
    const ink = hwfHex(opts.current.colors.ink) || [220, 238, 235]
    const warm = hwfHex(opts.current.colors.warm) || [247, 194, 158]
    const gradRgbs = (opts.current.gradientStops || [])
      .map((c) => hwfHex(c))
      .filter((c): c is number[] => Boolean(c))

    const layout = () => {
      const o = opts.current
      const rect = root.getBoundingClientRect()
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)

      // Reserve space below the hairline divider so dots never overlap links or metadata.
      const ruleBottom = ruleRef.current
        ? Math.max(0, ruleRef.current.getBoundingClientRect().bottom - rect.top)
        : h * 0.42
      const bottomPad = w < 640 ? Math.max(14, h * 0.025) : Math.max(18, h * 0.03)
      const availH = Math.max(36, h - ruleBottom - bottomPad - 12)

      const mask = document.createElement("canvas")
      mask.width = w
      mask.height = h
      const m = mask.getContext("2d", { willReadFrequently: true })
      if (!m) return
      const word = o.wordmark || " "
      m.font = o.fontWeight + " 100px " + o.fontFamily
      const unitBox = m.measureText(word)
      const unitHeight =
        (unitBox.actualBoundingBoxAscent || 72) + (unitBox.actualBoundingBoxDescent || 22)
      const widthFit = hwfFitSize(unitBox.width, w * 0.92)
      const heightFit = unitHeight > 0 ? (availH / unitHeight) * 100 : widthFit
      const c = Math.max(-0.35, Math.min(0.6, o.crop))
      const fit = c <= 0 ? Math.min(widthFit, heightFit) : widthFit

      m.font = o.fontWeight + " " + fit + "px " + o.fontFamily
      const box = m.measureText(word)
      const cap = box.actualBoundingBoxAscent || fit * 0.72
      const descent = box.actualBoundingBoxDescent || 0
      m.fillStyle = "#000"
      m.textBaseline = "alphabetic"
      m.fillText(word, (w - box.width) / 2, h - descent - (c <= 0 ? bottomPad : 0) + cap * c)
      const img = m.getImageData(0, 0, w, h).data

      const gap = Math.max(3, w < 560 ? Math.min(o.dotGap, 4) : o.dotGap)
      const cols = Math.ceil(w / gap)
      const rows = Math.ceil(h / gap)
      const tmp = []
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3))
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3))
              sum += img[(y * w + x) * 4 + 3]
            }
          }
          const cov = sum / (9 * 255)
          if (cov < 0.06) continue
          const hx = gx * gap + gap / 2
          const hy = gy * gap + gap / 2
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap))
        }
      }
      dots = new Float32Array(tmp)
      count = tmp.length / 7

      grainTile = document.createElement("canvas")
      grainTile.width = 256
      grainTile.height = 256
      const g = grainTile.getContext("2d")
      if (g) {
        const id = g.createImageData(256, 256)
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255
        }
        g.putImageData(id, 0, 0)
      }
      awake = true
    }

    const draw = (now: number) => {
      const o = opts.current
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = o.colors.background
      ctx.fillRect(0, 0, w, h)

      const r = o.interactive && !reduced ? Math.max(0, o.radius) : 0
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t
      const ringR = ringAge * 0.9
      let moving = false
      for (let i = 0; i < count; i++) {
        const j = i * 7
        let x = dots[j]
        let y = dots[j + 1]
        let vx = dots[j + 2]
        let vy = dots[j + 3]
        const hx = dots[j + 4]
        const hy = dots[j + 5]
        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x
            const dy = hy - ring.y
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26)
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900)
              vx += (dx / d) * f
              vy += (dy / d) * f
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r)
          x = s[0]
          y = s[1]
          vx = s[2]
          vy = s[3]
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true
          else {
            x = hx
            y = hy
            vx = 0
            vy = 0
          }
          dots[j] = x
          dots[j + 1] = y
          dots[j + 2] = vx
          dots[j + 3] = vy
        }
        let baseR = ink[0]
        let baseG = ink[1]
        let baseB = ink[2]
        if (gradRgbs.length >= 2) {
          const u = Math.max(0, Math.min(1, hx / Math.max(1, w))) * (gradRgbs.length - 1)
          const idx = Math.min(gradRgbs.length - 2, Math.floor(u))
          const frac = u - idx
          const c0 = gradRgbs[idx]
          const c1 = gradRgbs[idx + 1]
          baseR = Math.round(c0[0] + (c1[0] - c0[0]) * frac)
          baseG = Math.round(c0[1] + (c1[1] - c0[1]) * frac)
          baseB = Math.round(c0[2] + (c1[2] - c0[2]) * frac)
        }
        const k = hwfWarmth(x, y, hx, hy, 16)
        if (gradRgbs.length >= 2) {
          ctx.fillStyle =
            k > 0.02
              ? "rgb(" +
                Math.round(baseR + (255 - baseR) * k * 0.7) + "," +
                Math.round(baseG + (255 - baseG) * k * 0.7) + "," +
                Math.round(baseB + (255 - baseB) * k * 0.7) + ")"
              : "rgb(" + baseR + "," + baseG + "," + baseB + ")"
        } else {
          ctx.fillStyle =
            k > 0.02
              ? "rgb(" +
                Math.round(ink[0] + (warm[0] - ink[0]) * k) + "," +
                Math.round(ink[1] + (warm[1] - ink[1]) * k) + "," +
                Math.round(ink[2] + (warm[2] - ink[2]) * k) + ")"
              : o.colors.ink
        }
        ctx.beginPath()
        ctx.arc(x, y, dots[j + 6], 0, 6.2832)
        ctx.fill()
      }

      if (grainTile && o.grain > 0) {
        ctx.globalAlpha = Math.min(1, o.grain) * 0.09
        ctx.globalCompositeOperation = "overlay"
        const pattern = ctx.createPattern(grainTile, "repeat")
        if (pattern) {
          ctx.fillStyle = pattern
          ctx.fillRect(0, 0, w, h)
        }
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = "source-over"
      }
      awake = moving || ringAge < 900 || px > -1e4
    }

    const loop = (now: number) => {
      raf = 0
      if (!visible) return
      draw(now)
      if (awake) raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      awake = true
      if (!raf && visible) raf = requestAnimationFrame(loop)
    }

    const toLocal = (e: PointerEv) => {
      const b = canvas.getBoundingClientRect()
      return [e.clientX - b.left, e.clientY - b.top]
    }
    const onMove = (e: PointerEv) => {
      if (!opts.current.interactive) return
      const p = toLocal(e)
      px = p[0]
      py = p[1]
      wake()
    }
    const onLeave = () => {
      px = -1e5
      py = -1e5
      wake()
    }
    const onDown = (e: PointerEv) => {
      if (!opts.current.interactive || reduced) return
      if ((e.target as HTMLElement).closest("a,button,input,form")) return
      const p = toLocal(e)
      ring = { x: p[0], y: p[1], t: performance.now() }
      wake()
    }

    layout()
    draw(performance.now())
    wake()

    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)
    root.addEventListener("pointerdown", onDown)
    const ro = new ResizeObserver(() => {
      layout()
      wake()
    })
    ro.observe(root)
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true
      if (visible) wake()
    })
    io.observe(root)
    let alive = true
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return
        layout()
        wake()
      })
    }

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      root.removeEventListener("pointerdown", onDown)
    }
  }, [key])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      ref={rootRef}
      data-nav-surface="dark"
      className={"hwf-root " + className}
      style={
        {
          "--hwf-h": height,
          "--hwf-bg": colors.background,
          "--hwf-ink": colors.ink,
          "--hwf-warm": colors.warm,
          "--hwf-sans": fontFamily,
          "--hwf-mono": monoFamily,
        } as React.CSSProperties
      }
    >
      <style>{HWF_CSS}</style>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hwf-sr">{wordmark}</span>
      <div className="hwf-inner">
        <div className="hwf-top">
          <div className="hwf-brand">
            <strong>{label}</strong>
            {description ? <p className="hwf-desc">{description}</p> : null}
            {brandExtra ? <div className="mt-5">{brandExtra}</div> : null}
          </div>

          {columns.map((col) => (
            <nav className="hwf-col" key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.onClick ? (
                      <button type="button" onClick={l.onClick}>
                        {l.label}
                      </button>
                    ) : (
                      <a href={l.href || "#"}>{l.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div ref={ruleRef} className="hwf-rule">
          <span className="hwf-meta">{meta}</span>
          {credit ? <span className="hwf-credit">{credit}</span> : null}
          {backToTop ? (
            <button type="button" className="hwf-up" onClick={toTop}>
              Back to top ↑
            </button>
          ) : null}
        </div>
      </div>
    </footer>
  )
}

type PointerEv = PointerEvent
