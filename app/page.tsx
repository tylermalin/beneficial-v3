import type { Metadata } from 'next'
import { HomeWorldflight } from '@/components/worldflight/home-worldflight'

export const metadata: Metadata = {
  title: { absolute: 'Beneficial Technology · Production AI for regulated PE portfolios' },
  description:
    'Get portfolio AI pilots past legal and security review and into production. Fixed-scope governance sprints and embedded engineering pods for PE-backed healthcare, financial services and enterprise software companies. Not a law firm.',
  alternates: { canonical: 'https://www.beneficial.technology/' },
  openGraph: {
    title: 'Beneficial Technology · Production AI for regulated PE portfolios',
    description:
      'When every AI rollout stalls at "it depends": fixed-scope sprints and embedded pods that ship the system your GC and CISO can sign.',
    url: 'https://www.beneficial.technology/',
    type: 'website',
  },
}

export default function HomePage() {
  return <HomeWorldflight />
}
