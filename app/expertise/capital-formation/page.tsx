import type { Metadata } from 'next'
import { ExpertisePage } from '@/components/expertise/expertise-page'
import { capitalFormation } from '@/lib/expertise-data'

export const metadata: Metadata = {
  title: 'Capital & Exit Readiness',
  description:
    'Be ready before a buyer or investor starts looking: technical diligence readiness for the AI stack, a reconciled diligence room, and plain-language term analysis for portfolio companies approaching a raise or an exit.',
  alternates: { canonical: 'https://www.beneficial.technology/expertise/capital-formation' },
  openGraph: {
    title: 'Capital & Exit Readiness — Beneficial Technology',
    description: 'Close the gaps before a buyer finds them: AI stack documentation, a reconciled diligence room, and plain-language term analysis.',
    url: 'https://www.beneficial.technology/expertise/capital-formation',
    type: 'website',
  },
}

export default function Page() {
  return <ExpertisePage p={capitalFormation} />
}
