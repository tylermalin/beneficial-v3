import type { Metadata } from 'next'
import { ExpertisePage } from '@/components/expertise/expertise-page'
import { aiAutomation } from '@/lib/expertise-data'

export const metadata: Metadata = {
  title: 'AI Automation',
  description:
    'Get portfolio AI out of the pilot and into production: private deployments inside your own cloud that keep no data with vendors, evaluation suites that gate every release, human approval on consequential actions, and connectors to your existing systems.',
  alternates: { canonical: 'https://www.beneficial.technology/expertise/ai-automation' },
  openGraph: {
    title: 'AI Automation — Beneficial Technology',
    description: 'The layer between a model and production: where it runs, what it keeps, who approves what, and whether it is working.',
    url: 'https://www.beneficial.technology/expertise/ai-automation',
    type: 'website',
  },
}

export default function Page() {
  return <ExpertisePage p={aiAutomation} />
}
