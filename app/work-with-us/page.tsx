import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Tiers } from '@/components/sections/reposition/tiers'
import { FinalCTA } from '@/components/sections/reposition/cta'
import { Eyebrow, Button, Card } from '@/components/ui/obsidian'
import { PRACTICES } from '@/lib/expertise-data'

const url = 'https://www.beneficial.technology/work-with-us'

export const metadata: Metadata = {
  title: 'Work with us',
  description:
    'Get portfolio AI pilots past legal and security review and into production. Fixed-scope governance sprints, embedded engineering pods, portfolio clones and ongoing assurance for PE-backed healthcare, financial services and enterprise software companies.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Work with us — Beneficial Technology',
    description: 'One system your GC and CISO can sign. Fixed-scope engagements, prices on the page.',
    url,
    type: 'website',
  },
}

const CALLS = [
  { title: 'The AI pilot has been in committee for months.', body: 'The demo worked. Legal, security and the vendor review are still going back and forth, and the value-creation plan is waiting on them.' },
  { title: 'Your GC and CISO each have a different list of blockers.', body: 'Data retention, privilege, BAAs, hallucinated citations. Every objection is reasonable, and nobody owns the answer to all of them.' },
  { title: 'One portfolio company got it working, and the others want it.', body: 'Sister companies need the same workflow, on their own data, without the first company’s data crossing over.' },
  { title: 'Exit is on the horizon and the AI stack is undocumented.', body: 'A buyer will ask who owns the code, where the data goes and how the system is tested. You want clean answers before diligence starts.' },
]

// Work With Us framing for each discipline, keyed by expertise slug.
const PRACTICE_CARDS: Record<string, { problem: string; get: string }> = {
  'legal-engineering': {
    problem: 'Your GC needs to sign off, and the system’s rules live in a policy memo nobody can test.',
    get: 'Your legal playbook translated into rules the software enforces: data boundaries, approval gates and audit trails your counsel can review line by line.',
  },
  'ai-automation': {
    problem: 'The demo impressed people. Six months later it’s still a demo.',
    get: 'A production system inside your own cloud: private model deployment, connectors to your existing systems, and an evaluation suite that gates every release.',
  },
  'rwa-tokenization': {
    problem: 'A fund or portfolio company is bringing a real asset on-chain, and each advisor only sees one piece.',
    get: 'The structure, custody and eligibility rules designed together, with an auditable link between the asset and its token.',
  },
  'capital-formation': {
    problem: 'The next raise or exit will look hard at how the AI stack was built.',
    get: 'Documentation a buyer’s diligence team can follow: who owns what, where the data goes, and how the system is tested.',
  },
}

const PROCESS = [
  { title: 'Scoping call (15 min).', body: 'Tell us the workflow that’s stuck and who has to sign off. You leave with the two or three variables production actually turns on.' },
  { title: 'Fixed-scope proposal.', body: 'Scope, deliverables, timeline and price, sent for e-signature, usually within 48 hours. No open-ended hourly billing.' },
  { title: 'Build.', body: 'An embedded team designs, builds and tests the system inside your environment, and hands over documentation your GC, CISO and auditors can follow.' },
]

const FAQ = [
  { q: 'Are you a law firm?', a: 'No. We design the system architecture and build the software. Legal determinations, privilege protocols and anything requiring a licensed attorney stay with your general counsel or outside counsel, who direct and approve that work.' },
  { q: 'Who is this for?', a: 'Private equity operating teams and their portfolio companies in regulated sectors, especially healthcare and life sciences, financial services and insurance, and enterprise software, where AI has to clear legal and security review before it can ship.' },
  { q: 'What does an engagement cost?', a: 'Plainly, and on this page. A governance sprint is $35,000 over two weeks, a production pod is $165,000 over seven weeks, a portfolio clone is $95,000 over three to four weeks, and ongoing assurance is $30,000 a month on a six-month term.' },
  { q: 'Who owns what you build?', a: 'You do. Code, prompts, evaluation sets and data built for your company are yours and transfer with the company in a sale. We keep our general-purpose tooling and license it to you.' },
  { q: 'Do you work with our GC, CISO and existing vendors?', a: 'Yes, that is the point. Every deliverable is built to be reviewed by your general counsel and security team, and the system runs inside your own cloud account alongside the tools you already use.' },
  { q: 'Is the first call really free?', a: 'Yes. The scoping call is 15 minutes, free, and carries no obligation. If we are not the right fit, we will say so.' },
]

export default function WorkWithUsPage() {
  return (
    <main className="obsidian min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line-hairline pt-[136px] pb-16 sm:pt-40 sm:pb-20">
        <div aria-hidden className="grid-texture pointer-events-none absolute inset-0" />
        <div aria-hidden className="veil-top pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="max-w-4xl">
            <Eyebrow>Work with us</Eyebrow>
            <h1 className="mt-6 text-[clamp(2.25rem,5.5vw,3.5rem)] font-light leading-[1.05] tracking-[-0.03em] text-body">
              One system your GC and CISO can sign,{' '}
              <span className="headline-em">and your team can run</span>.
            </h1>
            <p className="mt-8 max-w-measure text-[18px] leading-[1.6] text-body">
              Portfolio AI rarely stalls on the model. It stalls between legal, security and
              engineering, where every objection is reasonable and nobody owns the answer. We take
              one workflow from &ldquo;it depends&rdquo; to production, then help you reuse it across
              the portfolio.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href="https://cal.com/beneficialtech" external variant="accent" size="lg">Book a scoping call</Button>
              <Button href="#engagements" variant="secondary" size="lg">See engagements &amp; pricing</Button>
            </div>
          </div>
        </div>
      </section>

      {/* When people call */}
      <section className="bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Eyebrow>When people call</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.6rem,3.6vw,2.5rem)] font-light tracking-[-0.02em] text-ink">Usually we get the call when…</h2>
          <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {CALLS.map((c, i) => (
              <div key={i} className="border-t border-line-hairline pt-5">
                <div className="flex gap-4">
                  <span className="tabular font-mono text-[13px] text-lime-400">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-[18px] font-medium text-ink">{c.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-faint">{c.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[18px] text-body">Sound familiar? <a href="https://cal.com/beneficialtech" className="border-b border-line-accent text-ink hover:text-lime-400">Book a call</a></p>
        </div>
      </section>

      {/* How we think */}
      <section className="border-t border-line-hairline bg-section py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>How we think</Eyebrow>
            <h2 className="mt-6 text-[clamp(1.8rem,4vw,2.75rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink">
              Built together.<br />Not bolted on.
            </h2>
          </div>
          <div className="mt-8 lg:col-span-7 lg:mt-0">
            <p className="max-w-measure text-[18px] leading-[1.6] text-body">
              Most teams treat compliance and engineering as separate workstreams. They aren&rsquo;t.
              They&rsquo;re one design problem.
            </p>
            <p className="mt-5 max-w-measure text-[18px] leading-[1.6] text-body">
              Whether a model can touch patient data depends on where it runs and what it keeps.
              Whether a reviewer can trust its output depends on whether every answer traces back to
              a source. And whether a buyer pays for it at exit depends on whether all of that is
              documented and tested.
            </p>
            <p className="mt-5 max-w-measure text-[18px] leading-[1.6] text-body">
              When legal writes a memo and engineering builds around it, the gaps show up late and
              cost the most to fix. We write the rules into the system itself, so the thing your GC
              approves is the thing that runs.
            </p>
            <div className="mt-8 flex flex-col gap-3 font-mono text-[13px] text-faint sm:flex-row sm:gap-8">
              <span className="flex items-center gap-2"><span className="text-lime-400">→</span> Rules in the code, not in a memo</span>
              <span className="flex items-center gap-2"><span className="text-lime-400">→</span> Every system built to survive diligence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="border-t border-line-hairline bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Eyebrow>Expertise</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.6rem,3.6vw,2.5rem)] font-light tracking-[-0.02em] text-ink">Four disciplines behind every engagement.</h2>
          <p className="mt-6 max-w-measure text-[18px] leading-[1.6] text-body">
            Most engagements lead with legal engineering and AI automation. Tokenization and capital-formation work come in when a fund or portfolio company needs them, designed on the same system.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {PRACTICES.map((p) => (
              <Card key={p.slug} variant="flat" interactive className="p-8">
                <Link href={`/expertise/${p.slug}`} className="block">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular font-mono text-xs text-lime-400">{p.num}</span>
                    <h3 className="text-[22px] font-light tracking-[-0.01em] text-ink">{p.name}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.6] text-faint">{PRACTICE_CARDS[p.slug]?.problem ?? p.whenPeopleCall.items[0].body}</p>
                  <div className="mt-5 font-mono text-[12px] uppercase tracking-wider text-faint">What you get</div>
                  <p className="mt-2 max-w-measure text-[15px] leading-[1.6] text-body">{PRACTICE_CARDS[p.slug]?.get ?? p.deliverables.items[0].whatItIs}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-lime-400">How this works →</span>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engagements / Tiers */}
      <div id="engagements" className="scroll-mt-24">
        <Tiers />
      </div>

      {/* Founder */}
      <section className="border-t border-line-hairline bg-section py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Founder-led</Eyebrow>
            <h2 className="mt-6 text-[clamp(1.8rem,4vw,2.75rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink">
              You&rsquo;ll talk to the person doing the work.
            </h2>
            <div className="mt-6 font-mono text-sm text-faint">Tyler Malin · Founder</div>
            <div className="mt-8">
              <Button href="https://cal.com/beneficialtech" external variant="accent" size="md">Book a call with Tyler</Button>
            </div>
          </div>
          <div className="mt-8 lg:col-span-7 lg:mt-0">
            <p className="max-w-measure text-[18px] leading-[1.6] text-body">
              I&rsquo;m Tyler Malin. I&rsquo;ve spent my career where law, technology, and capital collide:
              carbon markets, blockchain-based measurement and verification, and now production AI
              systems that have to hold up in front of a general counsel, a CISO and a buyer.
            </p>
            <p className="mt-5 max-w-measure text-[18px] leading-[1.6] text-body">
              I started Beneficial because I kept watching good projects stall in the gaps between
              their advisors. The lawyers were right. The engineers were right. The security team was
              right. The system still didn&rsquo;t ship.
            </p>
            <p className="mt-5 max-w-measure text-[18px] leading-[1.6] text-body">
              Every engagement starts with me. I lead the embedded team, work directly with your
              counsel and security leads, and keep the whole system coherent from first call to
              production.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line-hairline bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Eyebrow>Process</Eyebrow>
          <h2 className="mt-6 text-[clamp(1.6rem,3.6vw,2.5rem)] font-light tracking-[-0.02em] text-ink">From first call to signed scope in about a week.</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PROCESS.map((p, i) => (
              <div key={i} className="rounded-lg border border-line-hairline bg-section p-8">
                <span className="tabular text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-none text-lime-400">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-[18px] font-medium text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-faint">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button href="https://cal.com/beneficialtech" external variant="secondary" size="md">Book the first call</Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line-hairline bg-section py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>Before you book</Eyebrow>
            <h2 className="mt-6 text-[clamp(1.6rem,3.2vw,2.2rem)] font-light tracking-[-0.02em] text-ink">Questions, answered plainly.</h2>
          </div>
          <div className="mt-8 lg:col-span-8 lg:mt-0">
            <div className="flex flex-col">
              {FAQ.map((f, i) => (
                <details key={i} className="group border-t border-line-hairline py-5" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] text-ink marker:content-none">
                    {f.q}
                    <span className="font-mono text-lime-400 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-measure text-[15px] leading-[1.6] text-faint">{f.a}</p>
                </details>
              ))}
              <div className="border-t border-line-hairline" />
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
      <Footer />
    </main>
  )
}
