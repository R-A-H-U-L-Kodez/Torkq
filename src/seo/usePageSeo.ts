import { useEffect } from 'react';
import { getJournalArticleBySlug } from '../data/journal';

export type PageKey = 'home' | 'journal' | 'about' | 'leads' | 'notfound';

interface SeoRouteInput {
  page: PageKey;
  articleSlug: string | null;
}

const DEFAULT_TITLE = 'Torkq — Enterprise AI Security & Governance';
const DEFAULT_DESCRIPTION =
  'Torkq identifies AI apps, agents, and SDKs on endpoints, inspects supported requests locally with Sentinel, and reports events to a central dashboard.';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let script = document.head.querySelector<HTMLScriptElement>(`script[data-seo-ld="${id}"]`);
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-ld', id);
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function usePageSeo({ page, articleSlug }: SeoRouteInput) {
  useEffect(() => {
    const origin = window.location.origin;
    const ogImageUrl = `${origin}/og-image.svg`;
    const article = page === 'journal' ? getJournalArticleBySlug(articleSlug) : null;

    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;
    let canonicalPath = '/';
    let ogType: 'website' | 'article' = 'website';
    let jsonLd: Record<string, unknown>;

    if (page === 'journal' && article) {
      title = `${article.title} | Torkq Journal`;
      description = article.excerpt.length > 158 ? `${article.excerpt.slice(0, 155)}...` : article.excerpt;
      canonicalPath = `/journal/${article.slug}`;
      ogType = 'article';
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedIso,
        dateModified: article.publishedIso,
        articleSection: article.category,
        author: {
          '@type': 'Organization',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Torkq',
          logo: {
            '@type': 'ImageObject',
            url: ogImageUrl,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${origin}${canonicalPath}`,
        },
      };
    } else if (page === 'journal') {
      title = 'Journal — Torkq AI Security & Governance';
      description =
        'Engineering notes, threat research, and architectural guidance on PII redaction, shadow AI governance, and prompt-injection defense.';
      canonicalPath = '/journal';
      ogType = 'website';
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'The Torkq Journal',
        description,
        url: `${origin}${canonicalPath}`,
        publisher: {
          '@type': 'Organization',
          name: 'Torkq',
        },
      };
    } else if (page === 'about') {
      title = 'About Torkq — Enterprise AI Security & Governance';
      description =
        'Learn how Torkq protects enterprise data across 100+ AI providers with inline PII redaction, prompt-injection defense, and VPC deployment.';
      canonicalPath = '/about';
      ogType = 'website';
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Torkq',
        description,
        url: `${origin}${canonicalPath}`,
        mainEntity: {
          '@type': 'Organization',
          name: 'Torkq',
          url: `${origin}/`,
        },
      };
    } else if (page === 'leads') {
      title = 'Demo Requests Sheet — Torkq';
      description = 'Connect Google Sheets to record and review Torkq demo requests.';
      canonicalPath = '/leads';
      ogType = 'website';
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Demo Requests Sheet — Torkq',
        description,
        url: `${origin}/leads`,
      };
    } else if (page === 'notfound') {
      title = 'Page Not Found (404) — Torkq';
      description = 'The page you requested could not be found. Return to Torkq to explore endpoint AI discovery, Sentinel inspection, and central governance.';
      canonicalPath = '/';
      ogType = 'website';
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Page Not Found — Torkq',
        description,
        url: `${origin}/`,
      };
    } else {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Torkq',
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Cloud, Kubernetes, Docker, On-Premise',
        description: DEFAULT_DESCRIPTION,
        url: `${origin}/`,
        image: ogImageUrl,
        offers: {
          '@type': 'Offer',
          category: 'Enterprise',
          availability: 'https://schema.org/InStock',
        },
      };
    }

    const canonicalUrl = `${origin}${canonicalPath}`;

    document.title = title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      page === 'notfound' || page === 'leads' ? 'noindex, nofollow' : 'index, follow'
    );
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'Torkq');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImageUrl);
    upsertJsonLd('route', jsonLd);
  }, [page, articleSlug]);
}
