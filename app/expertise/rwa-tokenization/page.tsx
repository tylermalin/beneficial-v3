import type { Metadata } from 'next'
import { ExpertisePage } from '@/components/expertise/expertise-page'
import { rwaTokenization } from '@/lib/expertise-data'

export const metadata: Metadata = {
  title: 'RWA Tokenization',
  description:
    'Issuance structures for funds and portfolio companies bringing real assets on-chain, where the asset, the legal wrapper, and the on-chain rails are designed together. Built to hold up in diligence.',
  alternates: { canonical: 'https://www.beneficial.technology/expertise/rwa-tokenization' },
  openGraph: {
    title: 'RWA Tokenization — Beneficial Technology',
    description: 'Issuance structures where the asset, the legal wrapper, and the on-chain rails are designed together.',
    url: 'https://www.beneficial.technology/expertise/rwa-tokenization',
    type: 'website',
  },
}

export default function Page() {
  return <ExpertisePage p={rwaTokenization} />
}
