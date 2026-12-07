export type ResourceKind = 'download' | 'external'

export type Resource = {
  slug: string
  title: string
  subtitle: string
  format: string
  size?: string
  pages?: number
  author: string
  excerpt: string
  url: string
  status: 'available' | 'coming-soon'
  /** 'download' gates a PDF behind the email modal. 'external' links straight out. */
  kind: ResourceKind
  /** Label for the button on an external resource. */
  cta?: string
  /** Small print under the button. Omitted resources fall back to the download line. */
  note?: string
}

export const resources: Resource[] = [
  {
    slug: 'ai-search',
    title: 'How AI search engines choose what to cite',
    subtitle:
      'An evidence guide to AI search optimization: how Google AI Overviews, ChatGPT, Perplexity and Claude pick sources, which tactics work, and how to check they describe you accurately.',
    format: 'Field guide · Interactive',
    author: 'Tyler Malin',
    excerpt:
      'When Google shows an AI Overview, clicks to websites fall about 40%. This guide grades every common tactic against the evidence, builds your AI crawler rules, checks whether a passage is citable, and lays out a dated 90-day plan, including a version a small team can actually run.',
    url: '/resources/ai-search',
    status: 'available',
    kind: 'external',
    cta: 'Read the guide',
    note: 'Free. No signup. 27 sources.',
  },
  {
    slug: 'everyday-legal-ai-playbook',
    title: 'The Everyday Legal AI Playbook',
    subtitle:
      'A practical guide to reading contracts, leases, employment agreements, NDAs, and other legal documents with AI assistance.',
    format: 'Book · Amazon',
    author: 'Tyler Malin',
    excerpt:
      'AI systems are powerful, but they can be confidently wrong. They miss context, misread law, and hallucinate citations. Use AI to understand, translate, and ask better questions. Use a licensed attorney to make decisions that carry real consequences. This book will help you do the rest.',
    url: 'https://www.amazon.com/dp/B0HH42MWCB',
    status: 'available',
    kind: 'external',
    cta: 'Get it on Amazon',
    note: 'Available in paperback and Kindle.',
  },
  {
    slug: 'repo-ip-auditor',
    title: 'Repo IP Auditor',
    subtitle:
      'Audit a git repository for IP chain-of-title gaps and copyleft exposure. Reads commit history, root license, and package manifests before an investor\u2019s counsel does.',
    format: 'Tool · Free',
    author: 'Beneficial Technology',
    excerpt:
      'Unassigned contractor commits and AGPL dependencies are ordinary problems that become expensive during diligence, because they surface after the term sheet rather than before it. The web audit runs entirely in your browser and stores nothing. The CLI and the GitHub Action read local git, scan file headers, and score against the same published rubric. MIT licensed, no runtime dependencies.',
    url: '/tools/repo-ip-auditor',
    status: 'available',
    kind: 'external',
    cta: 'Run a free audit',
    note: 'No signup. Nothing uploaded, stored, or logged.',
  },
  {
    slug: 'tokenization-report',
    title: 'Asset tokenization, 2018 to 2030',
    subtitle:
      'An interactive market report on real-world asset tokenization: the milestones from security tokens to tokenized Treasuries, on-chain AUM by asset class, and the 2030 projections.',
    format: 'Report · Interactive',
    author: 'Beneficial Technology',
    excerpt:
      'From the first security token offerings to tokenized Treasuries: the milestones that built the real-world asset market, on-chain AUM by asset class as of September 2026, and analyst projections of $2T to $16T by 2030.',
    url: '/resources/tokenization-report',
    status: 'available',
    kind: 'external',
    cta: 'Open the report',
    note: 'Free. No signup.',
  },
]

export function findResource(slug: string): Resource | undefined {
  return resources.find((r) => r.slug === slug)
}
