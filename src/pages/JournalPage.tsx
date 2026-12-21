import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { TorkqMark } from '../components/TorkqLogo';
import {
  JOURNAL_ARTICLES,
  getJournalArticleBySlug,
  type JournalArticle,
} from '../data/journal';

type CategoryFilter = 'All' | JournalArticle['category'];
const CATEGORIES: CategoryFilter[] = ['All', 'Architecture', 'Governance', 'Threat Research'];

interface JournalPageProps {
  activeSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onNavigateHome: () => void;
  onOpenModal: (mode: 'demo' | 'signin') => void;
}

export function JournalPage({
  activeSlug,
  onSelectArticle,
  onNavigateHome,
  onOpenModal,
}: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [copiedLink, setCopiedLink] = useState(false);

  const activeArticle = useMemo(() => getJournalArticleBySlug(activeSlug), [activeSlug]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyArticleLink = (slug: string) => {
    const shareUrl = `${window.location.origin}/#journal/${slug}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  /* -------------------- ARTICLE READER VIEW -------------------- */
  if (activeArticle) {
    const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== activeArticle.slug);

    return (
      <div className="bg-white text-[#0B1C15]">
        <section
          data-nav-surface="dark"
          className="relative overflow-hidden bg-[#051F16] text-white pt-16 sm:pt-[72px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-10 h-[520px] hero-grid-pattern hero-grid-fade overflow-hidden"
          >
            <div
              className="hero-scan-beam h-24 w-full"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(185,245,75,0) 0%, rgba(185,245,75,0.08) 55%, rgba(185,245,75,0) 100%)',
              }}
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[500px] h-[500px] rounded-full opacity-55 blur-[130px]"
            style={{
              background:
                'radial-gradient(circle, rgba(185,245,75,0.65) 0%, rgba(28,120,58,0.38) 48%, rgba(5,31,22,0) 76%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 w-[420px] h-[420px] rounded-full opacity-45 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(169,240,62,0.55) 0%, rgba(32,126,56,0.35) 50%, rgba(5,31,22,0) 76%)',
            }}
          />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-14 sm:pb-18">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#B5CCC2] hover:text-white transition-colors mb-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9F54B] rounded"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>All Journal articles</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums mb-4">
              <span className="text-[#B9F54B] font-semibold">{activeArticle.category}</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <time dateTime={activeArticle.publishedIso} className="text-[#B5CCC2]">
                {activeArticle.date}
              </time>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="text-[#B5CCC2]">{activeArticle.readTime}</span>
            </div>

            <h1 className="text-[clamp(1.9rem,4vw,3.15rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white [text-wrap:balance]">
              {activeArticle.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#B5CCC2] leading-relaxed max-w-3xl">
              {activeArticle.excerpt}
            </p>

            <div className="mt-7 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B5CCC2]">
              <span className="text-white font-semibold">{activeArticle.author}</span>

              <button
                type="button"
                onClick={() => handleCopyArticleLink(activeArticle.slug)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-medium text-white transition-colors"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#B9F54B]" />
                    <span>Link copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        <article className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[#0B1C15] leading-snug">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-[15.5px] sm:text-base text-[#4A5E56] leading-[1.78]">
                    {p}
                  </p>
                ))}

                {sec.codeExample && (
                  <div className="mt-5 rounded-xl bg-[#051F16] text-white border border-[#124532] p-5 sm:p-6">
                    <div className="font-mono text-[11px] text-[#B9F54B] mb-3">
                      {sec.codeExample.label}
                    </div>
                    <div className="space-y-2 font-mono text-xs sm:text-[13px] text-[#D8ECE3] leading-relaxed">
                      {sec.codeExample.lines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}

            <div className="pt-8 border-t border-[#E2EBE6]">
              <div className="rounded-2xl bg-[#F5F8F6] border border-[#E2EBE6] p-6 sm:p-7">
                <h3 className="text-sm font-semibold text-[#0B1C15] tracking-tight mb-4">
                  Key takeaways
                </h3>
                <ul className="space-y-2.5">
                  {activeArticle.takeaways.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#4A5E56] leading-relaxed"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-[#B9F54B] text-[#052017] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>

        <section className="pt-12 sm:pt-14 bg-[#F5F8F6] border-t border-[#E2EBE6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between gap-4">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0B1C15]">
              More from the Journal
            </h2>
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="text-xs sm:text-sm font-medium text-[#124532] hover:text-[#0B1C15] hover:underline underline-offset-4 transition-colors"
            >
              View all articles
            </button>
          </div>

          <div className="w-full bg-white border-y border-[#E2EBE6]">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2EBE6]">
              {otherArticles.map((article) => (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => onSelectArticle(article.slug)}
                  className="group text-left px-6 sm:px-10 lg:px-12 py-8 hover:bg-[#F5F8F6]/70 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#5B7067] tabular-nums mb-2.5">
                      <span className="text-[#124532] font-semibold">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.publishedIso}>{article.date}</time>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#0B1C15] group-hover:text-[#124532] tracking-tight leading-snug transition-colors">
                      {article.title}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#124532]">
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-18 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl bg-[#051F16] text-white px-6 sm:px-10 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 cta-dot-pattern"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 w-80 h-80 rounded-full opacity-40 blur-[100px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(185,245,75,0.8) 0%, rgba(5,31,22,0) 70%)',
                }}
              />
              <div className="relative z-10">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  See Torkq’s security gateway in action.
                </h2>
                <p className="mt-1.5 text-sm text-[#A5BDB3] max-w-xl">
                  Walk through local PII redaction, prompt-injection defense, and VPC deployment
                  with our engineering team.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('demo')}
                className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Demo</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* -------------------- JOURNAL INDEX VIEW -------------------- */
  const leadArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <div className="bg-white text-[#0B1C15]">
      <section
        id="journal-top"
        data-nav-surface="dark"
        className="relative overflow-hidden bg-[#051F16] text-white pt-16 sm:pt-[72px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 h-[520px] hero-grid-pattern hero-grid-fade overflow-hidden"
        >
          <div
            className="hero-scan-beam h-24 w-full"
            style={{
              background:
                'linear-gradient(to bottom, rgba(185,245,75,0) 0%, rgba(185,245,75,0.08) 55%, rgba(185,245,75,0) 100%)',
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full opacity-55 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(185,245,75,0.65) 0%, rgba(28,120,58,0.38) 48%, rgba(5,31,22,0) 76%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 w-[440px] h-[440px] rounded-full opacity-45 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(169,240,62,0.55) 0%, rgba(32,126,56,0.35) 50%, rgba(5,31,22,0) 76%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#B5CCC2] hover:text-white transition-colors mb-8 sm:mb-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9F54B] rounded"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Torkq</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-[clamp(2.25rem,4.8vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white [text-wrap:balance]">
                The Torkq{' '}
                <span className="font-serif italic font-medium text-[#B9F54B]">journal.</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#B5CCC2] leading-relaxed">
                Engineering notes, threat research, and architectural guidance on securing
                enterprise AI interactions from the Torkq engineering team.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter Journal articles by topic"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#041711]/90 border border-white/15 self-start lg:self-end backdrop-blur-sm"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#B9F54B] text-[#052017] font-semibold'
                        : 'text-[#B5CCC2] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {leadArticle && (
        <section className="py-12 sm:py-16 bg-white border-b border-[#E2EBE6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onSelectArticle(leadArticle.slug)}
              className="group w-full text-left rounded-2xl border border-[#E2EBE6] bg-[#F5F8F6] hover:border-[#9EC0AF] transition-colors overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="relative overflow-hidden lg:col-span-8 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 opacity-[0.07]"
                >
                  <TorkqMark className="w-48 h-48" color="#124532" />
                </div>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5B7067] tabular-nums mb-4">
                    <span className="text-[#124532] font-semibold">{leadArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={leadArticle.publishedIso}>{leadArticle.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0B1C15] group-hover:text-[#124532] leading-[1.2] transition-colors [text-wrap:balance]">
                    {leadArticle.title}
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-[#4A5E56] leading-relaxed max-w-2xl">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-5 border-t border-[#E2EBE6] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#5B7067]">{leadArticle.author}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1C15] group-hover:text-[#124532] transition-colors">
                    <span>Read full article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>

              <div className="relative overflow-hidden lg:col-span-4 bg-[#051F16] text-white p-7 sm:p-10 flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 -right-12 opacity-[0.12]"
                >
                  <TorkqMark className="w-44 h-44" color="#B9F54B" />
                </div>

                <div className="relative z-10">
                  <div className="font-mono text-xs text-[#B9F54B] pb-4 border-b border-white/10">
                    In this essay
                  </div>
                  <ol className="mt-4 space-y-3.5">
                    {leadArticle.sections.map((sec, idx) => (
                      <li key={sec.heading} className="flex items-start gap-3 text-xs sm:text-sm">
                        <span className="font-mono text-[11px] text-[#B9F54B] tabular-nums mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="text-white/90 leading-snug">{sec.heading}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-white/10 text-xs text-[#B5CCC2]">
                  Featured in {leadArticle.category}
                </div>
              </div>
            </button>
          </div>
        </section>
      )}

      {secondaryArticles.length > 0 && (
        <section className="pt-12 sm:pt-14 bg-[#F5F8F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0B1C15]">
              Recent articles
            </h2>
          </div>

          <div className="w-full bg-white border-y border-[#E2EBE6]">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2EBE6]">
              {secondaryArticles.map((article) => (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => onSelectArticle(article.slug)}
                  className="group text-left px-6 sm:px-10 lg:px-12 py-9 sm:py-11 hover:bg-[#F5F8F6]/70 transition-colors flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5B7067] tabular-nums mb-3">
                      <span className="text-[#124532] font-semibold">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.publishedIso}>{article.date}</time>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold text-[#0B1C15] group-hover:text-[#124532] tracking-tight leading-snug transition-colors [text-wrap:balance]">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#4A5E56] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2EBE6] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#5B7067]">{article.author}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#124532]">
                      <span>Read article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#051F16] px-6 sm:px-10 lg:px-14 py-10 sm:py-12 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 cta-dot-pattern"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 w-96 h-96 rounded-full opacity-45 blur-[100px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(185,245,75,0.85) 0%, rgba(5,31,22,0) 70%)',
              }}
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-tight">
                  Want to dive deeper into{' '}
                  <span className="font-serif italic font-medium text-[#B9F54B]">
                    Torkq’s architecture?
                  </span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#A5BDB3] leading-relaxed">
                  Review our inline redaction engine, prompt-injection controls, and deployment
                  topologies directly with our security engineers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('demo')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3.5 rounded-xl bg-[#B9F54B] hover:bg-[#CCFA75] text-[#052017] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Demo</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
