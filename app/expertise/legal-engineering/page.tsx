import type { Metadata } from 'next'
import { ExpertisePage } from '@/components/expertise/expertise-page'
import { legalEngineering } from '@/lib/expertise-data'

export const metadata: Metadata = {
  title: 'Legal Engineering',
  description:
    'Turn your general counsel’s privilege, data-handling and contract playbooks into data boundaries, approval gates and audit trails the software enforces. Legal engineering for regulated PE portfolio companies. Not a law firm.',
  alternates: { canonical: 'https://www.beneficial.technology/expertise/legal-engineering' },
  openGraph: {
    title: 'Legal Engineering — Beneficial Technology',
    description: 'Your counsel’s playbook, written into rules the system enforces: data boundaries, approval gates and audit trails.',
    url: 'https://www.beneficial.technology/expertise/legal-engineering',
    type: 'website',
  },
}

export default function Page() {
  return <ExpertisePage p={legalEngineering} />
}
