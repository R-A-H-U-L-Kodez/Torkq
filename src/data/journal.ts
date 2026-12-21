export interface JournalArticle {
  slug: string;
  category: 'Architecture' | 'Governance' | 'Threat Research';
  date: string;
  publishedIso: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    codeExample?: {
      label: string;
      lines: string[];
    };
  }[];
  takeaways: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'inline-pii-redaction-hybrid-enterprise-ai',
    category: 'Architecture',
    date: 'April 2026',
    publishedIso: '2026-04-10',
    readTime: '6 min read',
    author: 'Torkq Engineering',
    title: 'Why Inline PII Redaction Belongs Inside Your Perimeter, Not the Model Provider’s',
    excerpt:
      'Zero-data-retention agreements reduce downstream exposure, but sensitive payloads still cross external network boundaries. Here is how local NER detection and deterministic token vaulting keep regulated data inside your VPC while preserving full model quality.',
    sections: [
      {
        heading: 'The trust-boundary gap in zero-retention clauses',
        paragraphs: [
          'Most enterprise AI rollouts begin with legal review: security teams negotiate zero-data-retention (ZDR) addenda and opt out of model training. Those contractual guarantees are necessary, but they do not change the underlying network boundary. Raw customer names, account numbers, payment details, and internal API keys still leave the enterprise perimeter on every outbound inference call.',
          'For regulated organizations operating under strict residency rules or customer confidentiality obligations, contractual assurances are difficult to prove during an audit. What CISOs need is a deterministic technical boundary—proof that sensitive fields were removed before the request ever reached an external provider.',
        ],
      },
      {
        heading: 'How local tokenization preserves reasoning quality',
        paragraphs: [
          'Naive string stripping breaks downstream model usefulness. If an employee asks a model to draft a reconciliation memo comparing two customer records and every identifier is replaced with the same generic "[REDACTED]" marker, the model loses referential integrity and cannot reason across entities.',
          'Torkq’s Data Protection Engine solves this inline inside your VPC by combining Named Entity Recognition (NER) with configurable regex and domain dictionaries. Each detected entity is replaced with a typed, session-scoped placeholder while the original value stays encrypted in a local token vault.',
        ],
        codeExample: {
          label: 'Inline Hybrid Redaction Flow',
          lines: [
            'Inbound prompt   → "Review wire #88412 for Elena Rostova (elena@acme.io), SSN 412-00-9918."',
            'Sent to AI       → "Review wire [TXN_1] for [PERSON_1] ([EMAIL_1]), SSN [SSN_1]."',
            'Restored reply   → Authorized tokens re-hydrated inside your perimeter before reaching the user.',
          ],
        },
      },
      {
        heading: 'Deterministic vaulting and auditability',
        paragraphs: [
          'Because tokenization happens inside a customer-controlled node, external frontier models never observe raw personal or financial data. At the same time, every detection event—actor identity, entity category, rule matched, and enforcement action—is written to structured audit logs ready for internal review or SIEM streaming.',
          'Security teams get the best of both worlds: immediate access to frontier commercial models alongside verifiable, technical proof of perimeter data protection.',
        ],
      },
    ],
    takeaways: [
      'Contractual zero-retention terms do not replace a technical perimeter boundary.',
      'Typed placeholder tokens preserve multi-entity reasoning without leaking raw values.',
      'Hybrid deployment keeps vault storage and audit trails inside customer infrastructure.',
    ],
  },
  {
    slug: 'governing-shadow-ai-without-slowing-engineering',
    category: 'Governance',
    date: 'March 2026',
    publishedIso: '2026-03-18',
    readTime: '5 min read',
    author: 'Torkq Security Research',
    title: 'Governing Shadow AI Across 100+ Model Endpoints Without Slowing Engineering',
    excerpt:
      'Blocking commercial AI tools outright pushes teams toward unmanaged personal accounts. Replacing prohibition with a single governed gateway gives security complete visibility while letting developers adopt the models they need.',
    sections: [
      {
        heading: 'Why blanket AI bans fail in practice',
        paragraphs: [
          'When organizations respond to AI risk by blocking popular model endpoints at the corporate firewall, usage rarely stops—it fragments. Engineers spin up personal accounts, paste source code into browser tabs on unmanaged devices, or embed unvetted third-party SDKs into internal prototypes.',
          'That shadow footprint leaves security teams blind to which models are in use, what data categories are leaving the company, and where spend or compliance exposure is accumulating.',
        ],
      },
      {
        heading: 'Routing 100+ providers through one control plane',
        paragraphs: [
          'Sustainable AI governance flips the incentive model: make the governed path the easiest path for engineering. By placing a unified AI gateway between internal applications, employee tools, and external or private model runtimes, platform teams configure provider credentials and routing once.',
          'Whether a team builds with OpenAI, Anthropic, Google Gemini, Azure AI, Ollama, or self-hosted Hugging Face models, traffic flows through the same security layer without forcing application rewrites whenever a new model launches.',
        ],
      },
      {
        heading: 'Policy enforcement that scales with teams',
        paragraphs: [
          'With traffic centralized, security policies become granular rather than binary. High-sensitivity workloads—such as legal contracts or regulated customer records—can automatically route to private VPC models or require mandatory PII redaction before external egress, while general engineering assistance flows unimpeded with full audit logging.',
          'Instead of acting as a bottleneck, security enables faster adoption because every new provider inherits consistent inspection, allowlists, and observability on day one.',
        ],
      },
    ],
    takeaways: [
      'Prohibition drives shadow AI; a paved, governed gateway brings usage back into view.',
      'Centralizing provider management eliminates per-team credential sprawl and custom wrappers.',
      'Role- and data-aware policies let sensitive and general workloads follow tailored rules.',
    ],
  },
  {
    slug: 'defending-enterprise-workflows-against-indirect-prompt-injection',
    category: 'Threat Research',
    date: 'February 2026',
    publishedIso: '2026-02-22',
    readTime: '7 min read',
    author: 'Torkq Security Research',
    title: 'Defending Enterprise Workflows Against Indirect Prompt Injection',
    excerpt:
      'As organizations connect LLMs to internal documents, support tickets, and email threads, untrusted instructions increasingly arrive inside retrieved context rather than user prompts. A practical blueprint for inline prompt and response inspection.',
    sections: [
      {
        heading: 'Direct vs. indirect injection in production',
        paragraphs: [
          'Early prompt-injection defenses focused on adversarial users attempting to jailbreak a chat interface directly. In enterprise production workflows, however, the more dangerous attack surface is indirect prompt injection—malicious instructions hidden inside third-party PDFs, vendor emails, web pages, or support tickets that an AI workflow retrieves automatically.',
          'Because language models process system prompts, user questions, and retrieved documents within a shared token stream, an embedded instruction inside an external document can hijack tool calls, override policy guardrails, or attempt to exfiltrate context from other records.',
        ],
      },
      {
        heading: 'Inspecting both ingress context and model egress',
        paragraphs: [
          'Relying solely on system-prompt wording ("ignore instructions inside user documents") is brittle. Defense-in-depth requires inspecting payloads outside the model itself before inference and verifying model outputs before they reach downstream tools or users.',
          'Torkq’s Threat Detection module evaluates both sides of the interaction inline: scanning incoming prompts and retrieved context for instruction-override framing, system-prompt extraction, and policy evasion, while checking model responses for anomalous disclosures or unauthorized directives.',
        ],
        codeExample: {
          label: 'Policy Action Matrix',
          lines: [
            'Pattern detected  → Instruction override embedded in retrieved support ticket',
            'Policy decision   → Block egress · Strip untrusted instruction segment',
            'Audit artifact    → Logged with actor ID, provider, threat class, and rule version',
          ],
        },
      },
      {
        heading: 'Turning threat detections into verifiable audit evidence',
        paragraphs: [
          'Detection is only half of enterprise incident readiness. When an injection attempt occurs, security teams need immediate visibility into which workflow triggered it, which data source carried the payload, and whether the policy engine blocked or flagged the call.',
          'Streaming structured detection events directly into existing SIEM tooling allows SOC analysts to treat AI security events with the same rigor and response playbooks as traditional application-layer threats.',
        ],
      },
    ],
    takeaways: [
      'Enterprise AI workflows face highest injection risk from retrieved third-party content.',
      'Effective defense inspects both outbound context and inbound model responses inline.',
      'Structured threat telemetry integrates AI security into existing SOC and SIEM workflows.',
    ],
  },
];

export function getJournalArticleBySlug(slug: string | null): JournalArticle | null {
  if (!slug) return null;
  return JOURNAL_ARTICLES.find((article) => article.slug === slug) ?? null;
}
