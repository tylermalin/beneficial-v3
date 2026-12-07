// Single source for the PE engagement ladder shown on /work-with-us.
// Keep in step with the homepage pricing block and the Executive Brief PDF.

export type Engagement = {
  stage: string
  name: string
  price: string
  cadence: string
  desc: string
  list: string[]
  cta: string
  featured?: boolean
}

export const ENGAGEMENTS: Engagement[] = [
  {
    stage: '1',
    name: 'Governance sprint',
    price: '$35,000',
    cadence: '2 weeks, fixed',
    desc: 'Get your GC and CISO to a yes, or to a clear list of what stands between you and one.',
    list: [
      'Data-boundary specification, prepared for your counsel’s privilege and compliance review',
      'Architecture for a private deployment that keeps no data',
      'A 50-case evaluation set built from your own documents',
      'A working prototype in a sandbox',
      '$10,000 credited toward stage 2',
    ],
    cta: 'Start with a sprint',
  },
  {
    stage: '2',
    name: 'Production pod',
    price: '$165,000',
    cadence: '7 weeks, fixed',
    desc: 'Ship the system to production, inside your environment.',
    list: [
      'An embedded team of four: a forward-deployed lead and three senior AI engineers',
      'Connectors to your ERP, EHR or contract systems',
      'Signed, logged human approval on every high-risk action',
      'Ships only after passing a 250-case evaluation at 92% accuracy or better, with zero critical errors',
    ],
    cta: 'Scope a pod',
    featured: true,
  },
  {
    stage: '3',
    name: 'Portfolio clone',
    price: '$95,000',
    cadence: '3–4 weeks, fixed',
    desc: 'Bring a proven workflow to a sister company.',
    list: [
      'Calibrated to the new company’s playbooks and data',
      'Strict separation between each company’s data',
      'Evaluation suite re-run on the new company’s own data before launch',
      'Volume pricing under the portfolio agreement',
    ],
    cta: 'Plan a clone',
  },
  {
    stage: 'Ongoing',
    name: 'Assurance',
    price: '$30,000',
    cadence: '/ month, 6-month term',
    desc: 'Keep it working as models, rules and the business change.',
    list: [
      'Weekly evaluation runs to catch drift and regressions',
      'Model upgrades tested before they go live',
      'Rule and playbook updates as regulations change',
      'Four-hour response on critical incidents',
    ],
    cta: 'Add assurance',
  },
]

export const TERMS = {
  ip: 'Code, prompts, evaluation sets and data built for your company are yours, and transfer with the company in a sale. We keep our general-purpose tooling and license it to you, which is what makes a portfolio clone fast.',
  msa: 'Built for lower-middle-market funds ($250M to $1.5B AUM): one umbrella MSA, each portfolio company contracting for its own work, with 10 to 15% volume pricing as more companies join.',
}
