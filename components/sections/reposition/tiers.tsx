'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Reveal, StaggerGroup, staggerItem } from '@/components/ui/reveal'
import { Button, Eyebrow, Tag } from '@/components/ui/obsidian'
import { TierCard } from './tier-card'
import { ENGAGEMENTS, TERMS } from '@/lib/engagements'

export function Tiers() {
  return (
    <section className="border-b border-line-hairline bg-section py-24 sm:py-32" id="engagements">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="mb-14 max-w-measure">
          <Reveal>
            <Eyebrow index="04">Engagements</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-[clamp(1.75rem,4vw,2.25rem)] font-light leading-[1.1] tracking-[-0.02em] text-body">
              Fixed scope. Prices on the page. <span className="headline-em">Each stage earns the next</span>.
            </h2>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2" stagger={0.08}>
          {ENGAGEMENTS.map((e) => (
            <motion.div key={e.name} className="flex" variants={staggerItem}>
              <TierCard featured={e.featured}>
                <div>
                  <div className="font-mono text-[12px] uppercase tracking-wider text-faint">
                    {e.stage === 'Ongoing' ? 'Ongoing' : `Stage ${e.stage}`}
                  </div>
                  <div className="mt-2 text-2xl font-light tracking-[-0.02em] text-ink">{e.name}</div>
                  {e.featured && (
                    <div className="mt-2">
                      <Tag tone="lime" dot>Most engagements</Tag>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-baseline gap-2">
                  <span className="tabular text-[40px] font-medium leading-none text-ink">{e.price}</span>
                  <span className="text-sm text-faint">{e.cadence}</span>
                </div>

                <p className="mt-5 max-w-measure text-[18px] leading-[1.6] text-body">{e.desc}</p>

                <div className="eyebrow mt-7 text-faint">What you get</div>
                <ul className="mt-3 space-y-2.5">
                  {e.list.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-body">
                      <Check size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-lime-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Button
                    href="https://cal.com/beneficialtech"
                    external
                    variant={e.featured ? 'accent' : 'secondary'}
                    size="md"
                    className="w-full"
                  >
                    {e.cta}
                  </Button>
                </div>
              </TierCard>
            </motion.div>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-8 border-t border-line-hairline pt-8 lg:grid-cols-2">
            <p className="max-w-measure text-[15px] leading-[1.6] text-faint">
              <span className="text-ink">You own what we build for you.</span> {TERMS.ip}
            </p>
            <p className="max-w-measure text-[15px] leading-[1.6] text-faint">
              <span className="text-ink">One agreement for the portfolio.</span> {TERMS.msa}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Button href="https://cal.com/beneficialtech" external variant="primary" size="md">
              Book a 15-minute scoping call
            </Button>
            <Button href="/beneficial-technology-executive-brief.pdf" variant="ghost" size="md">
              Read the executive brief (PDF)
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
