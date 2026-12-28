import React from 'react';
import { FlaskConical } from 'lucide-react';
import HalftoneWordmarkFooter from './HalftoneWordmarkFooter';
import { TorkqMark, TorkqWordmark } from './TorkqLogo';
import type { SolutionKey } from './LandingSections';
import type { PageKey } from '../seo/usePageSeo';

interface SiteFooterProps {
  onNavigate: (page: PageKey, target?: string) => void;
  onSelectSolution: (key: SolutionKey) => void;
  onOpenModal: (mode: 'demo' | 'signin') => void;
}

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    handle: '/company/torkq',
    href: 'https://www.linkedin.com/company/torkq',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    handle: '@torkq.ai',
    href: 'https://www.instagram.com/torkq.ai',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-none stroke-current"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Medium',
    handle: '@torkqtechnologies',
    href: 'https://medium.com/@torkqtechnologies',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    handle: '@torkqai',
    href: 'https://x.com/torkqai',
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export function SiteFooter({ onNavigate, onSelectSolution, onOpenModal }: SiteFooterProps) {
  return (
    <HalftoneWordmarkFooter
      wordmark="torkq"
      label={
        <span className="inline-flex items-center gap-2.5">
          <TorkqMark className="w-6 h-6 shrink-0" color="#B9F54B" />
          <TorkqWordmark className="h-[22px] w-auto translate-y-[2px]" color="#E6F4EE" />
          <span className="sr-only">Torkq</span>
        </span>
      }
      description="AI security gateway for PII redaction, prompt-injection defense, policy enforcement, and audit logging across 100+ AI providers."
      brandExtra={
        <div
          aria-label="Torkq social media profiles"
          className="flex items-center gap-2.5"
        >
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className="group w-10 h-10 rounded-xl bg-white/[0.04] border border-white/12 hover:border-[#B9F54B]/65 hover:bg-white/[0.09] text-[#A5BDB3] hover:text-[#B9F54B] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9F54B]"
            >
              {social.icon}
            </a>
          ))}
        </div>
      }
      meta="© 2026 Torkq"
      credit={
        <>
          <span>Built by Reditus Labs</span>
          <FlaskConical className="w-3.5 h-3.5 text-[#B9F54B] shrink-0" aria-hidden="true" />
        </>
      }
      backToTop={false}
      crop={0}
      height="660px"
      palette={{
        background: '#051F16',
        ink: '#FFFFFF',
        warm: '#B9F54B',
      }}
      columns={[
        {
          title: 'Platform',
          links: [
            { label: 'AI Gateway & Modules', onClick: () => onNavigate('home', 'platform') },
            { label: 'Logical Architecture', onClick: () => onNavigate('home', 'architecture') },
            { label: '100+ AI Providers', onClick: () => onNavigate('home', 'integrations') },
            { label: 'Cloud, VPC & Hybrid', onClick: () => onNavigate('home', 'deployment') },
          ],
        },
        {
          title: 'Use Cases',
          links: [
            {
              label: 'Data Loss Prevention',
              onClick: () => {
                onSelectSolution('dlp');
                onNavigate('home', 'solutions');
              },
            },
            {
              label: 'Shadow AI Control',
              onClick: () => {
                onSelectSolution('shadow');
                onNavigate('home', 'solutions');
              },
            },
            {
              label: 'Compliance & Audit',
              onClick: () => {
                onSelectSolution('compliance');
                onNavigate('home', 'solutions');
              },
            },
            { label: 'Live Redaction Demo', onClick: () => onNavigate('home') },
          ],
        },
        {
          title: 'Enterprise',
          links: [
            { label: 'About Us', onClick: () => onNavigate('about') },
            { label: 'Custom Licensing', onClick: () => onNavigate('home', 'pricing') },
            { label: 'Journal', onClick: () => onNavigate('journal') },
            { label: 'Demo Requests Sheet', onClick: () => onNavigate('leads') },
            { label: 'Request a Demo', onClick: () => onOpenModal('demo') },
          ],
        },
      ]}
    />
  );
}
