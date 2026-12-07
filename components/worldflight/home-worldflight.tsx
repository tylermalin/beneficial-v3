'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { resources } from '@/lib/resources'

declare global {
  interface Window {
    ScrollCraft?: { mount: (el: Element, opts?: unknown) => { destroy?: () => void }; instances: unknown[] }
  }
}

type Owner = 'eng' | 'both' | 'counsel'
const OWNER_LABEL: Record<Owner, string> = { eng: 'Engineering', both: 'Engineering + GC', counsel: 'General counsel' }
const OWNER_CLASS: Record<Owner, string> = { eng: 'you', both: 'facts', counsel: 'counsel' }

const TREES: { q: string; vars: [string, Owner][] }[] = [
  { q: 'Can we run Claude or GPT on patient intake and vendor BAAs?', vars: [
    ['Where inference runs, and whether prompts are logged or retained', 'eng'],
    ['Whether each model vendor will sign a BAA for that deployment', 'both'],
    ['Whether extracted terms are checked word for word against the source document', 'eng'],
    ['Which deviations stop for a signed, logged human approval', 'both'],
    ['Which HIPAA obligations and contract thresholds govern sign-off', 'counsel'],
  ]},
  { q: 'Does our AI underwriting or Reg E workflow create regulatory exposure?', vars: [
    ['Which decisions the model makes, and which it only recommends', 'eng'],
    ['Whether every adverse outcome can be traced to its inputs and explained', 'eng'],
    ['What the audit trail records, and who can change it', 'eng'],
    ['Where a person must review before a consumer is affected', 'both'],
    ['Which lending, dispute and fair-lending rules apply', 'counsel'],
  ]},
  { q: 'How do we use AI on legal work without putting privilege at risk?', vars: [
    ['Which systems and vendors see privileged material', 'eng'],
    ['Whether any data is retained or used to train a model', 'eng'],
    ['How privileged and non-privileged work are kept apart', 'both'],
    ['Who directs the work, and under what engagement', 'counsel'],
    ['Whether and how privilege applies to the arrangement', 'counsel'],
  ]},
  { q: 'Will this AI system pass a buyer’s security review at exit?', vars: [
    ['Where customer data flows and where it is stored', 'eng'],
    ['Whether any third party trains on that data', 'eng'],
    ['Evaluation results and change history a buyer can inspect', 'eng'],
    ['Who owns the code, prompts and evaluation sets', 'both'],
    ['Which model-vendor contract terms survive a sale', 'counsel'],
  ]},
  { q: 'Can we reuse one portfolio company’s AI workflow across its sister companies?', vars: [
    ['Which parts are shared tooling and which are company-specific', 'eng'],
    ['How each company’s data stays separated', 'eng'],
    ['Re-running the evaluation suite on each company’s own data', 'eng'],
    ['Who owns what gets built, company by company', 'both'],
    ['Whether each company’s contracts and consents allow the reuse', 'counsel'],
  ]},
]

const WAYPOINTS = ['Surface', 'The seam', "What's built", 'Whole']

// Free tools and guides that live on this site (off-site items such as the book are left out).
const FEATURED = resources.filter((r) => r.status === 'available' && !r.url.startsWith('http'))

function FeaturedCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)

  function go(i: number) {
    const track = trackRef.current
    if (!track) return
    const n = Math.max(0, Math.min(FEATURED.length - 1, i))
    const card = track.children[n] as HTMLElement | undefined
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[]
      let best = 0
      let bestDist = Infinity
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - track.offsetLeft - track.scrollLeft)
        if (d < bestDist) { bestDist = d; best = i }
      })
      setIdx(best)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  if (!FEATURED.length) return null

  return (
    <div className="wf-car" role="region" aria-roledescription="carousel" aria-label="Featured resources">
      <div className="wf-car__track" ref={trackRef} tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1) } }}>
        {FEATURED.map((r, i) => (
          <a key={r.slug} href={r.url} className="wf-car__card" aria-roledescription="slide" aria-label={`${i + 1} of ${FEATURED.length}: ${r.title}`}>
            <span className="wf-car__tag">{r.format}</span>
            <h3 className="wf-car__title">{r.title}</h3>
            <p className="wf-car__sub">{r.subtitle}</p>
            <span className="wf-car__cta">{r.cta ?? 'Open'} <span aria-hidden="true">&rarr;</span></span>
            {r.note ? <span className="wf-car__note">{r.note}</span> : null}
          </a>
        ))}
      </div>
      <div className="wf-car__ctrl">
        <div className="wf-car__dots">
          {FEATURED.map((r, i) => (
            <button key={r.slug} type="button" className="wf-car__dot" aria-label={`Show ${r.title}`} aria-current={i === idx} onClick={() => go(i)} />
          ))}
        </div>
        <div className="wf-car__arrows">
          <button type="button" className="wf-car__arrow" aria-label="Previous resource" disabled={idx === 0} onClick={() => go(idx - 1)}>&larr;</button>
          <button type="button" className="wf-car__arrow" aria-label="Next resource" disabled={idx === FEATURED.length - 1} onClick={() => go(idx + 1)}>&rarr;</button>
        </div>
      </div>
    </div>
  )
}

export function HomeWorldflight() {
  const [dep, setDep] = useState(0)
  const [active, setActive] = useState(0)
  const apiRef = useRef<{ destroy?: () => void } | null>(null)

  function mountEngine() {
    if (!window.ScrollCraft || apiRef.current) return
    apiRef.current = window.ScrollCraft.mount(document.body)
    requestAnimationFrame(() => dispatchEvent(new Event('resize')))
  }

  useEffect(() => {
    // engine may already be present (client nav back to home)
    mountEngine()
    const onWaypoint = (e: Event) => setActive((e as CustomEvent).detail.index)
    addEventListener('sc:waypoint', onWaypoint)
    const relayout = () => dispatchEvent(new Event('resize'))
    addEventListener('load', relayout)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout)
    return () => {
      removeEventListener('sc:waypoint', onWaypoint)
      removeEventListener('load', relayout)
      apiRef.current?.destroy?.()
      apiRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function goToLeg(i: number) {
    const segs = Array.from(document.querySelectorAll('[data-sc-segment]'))
    const weights = segs.map((s) => parseFloat((s as HTMLElement).dataset.scW || '1.3'))
    let total = 0
    for (let k = 0; k < i; k++) total += weights[k]
    scrollTo({ top: (total + weights[i] * 0.4) * innerHeight, behavior: 'smooth' })
  }

  return (
    <>
      {/* engine stylesheet (homepage only) + script */}
      <link rel="stylesheet" href="/scrollcraft.css" />
      <Script src="/scrollcraft.js" strategy="afterInteractive" onLoad={mountEngine} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <span data-sc-progress />
      <div className="sc-grain" aria-hidden="true" />

      {/* full site nav, raised above the flight + landed layers so people can explore */}
      <div className="wf-nav">
        <Navigation />
      </div>

      {/* ============ THE FLIGHT ============ */}
      <div data-sc-mode="worldflight" data-sc-seam="0.16" data-sc-lerp="0.12">
        <div data-sc-world>
          {[1, 2, 3, 4].map((n, i) => (
            <div
              key={n}
              data-sc-segment
              data-sc-w={['1.3', '1.6', '1.3', '1.2'][i]}
              data-sc-linger={['0.32', '0.42', '0.34', '0.3'][i]}
              data-sc-waypoint={WAYPOINTS[i]}
            >
              <img className="sc-world__poster" src={`/flight/p0${n}.webp`} alt="" decoding="async" />
              <video data-sc-src={`/flight/leg${n}.mp4`} data-sc-src-mobile={`/flight/leg${n}-m.mp4`} muted playsInline />
            </div>
          ))}
        </div>

        <div data-sc-world-copy>
          <div className="sc-world__scrim sc-scrim sc-scrim--band" aria-hidden="true" />

          <div className="sc-copy sc-copy--lead" data-sc-copy data-sc-window="hero">
            <h1 className="sc-display">When every AI rollout stalls at <em>&ldquo;it depends,&rdquo;</em> you&rsquo;re in the right place.</h1>
          </div>
          <div className="sc-copy sc-copy--lead" data-sc-copy data-sc-window="0.13 0.27">
            <p className="sc-body">Your general counsel and CISO sit on one side. Your product and engineering teams sit on the other. The AI pilot sits between them, in committee, for months. That gap is where value-creation plans stall.</p>
          </div>
          <div className="sc-copy sc-copy--lead" data-sc-copy data-sc-window="0.31 0.52">
            <h2 className="sc-display sc-display--lg">Beneficial Technology is the layer that owns the seam.</h2>
          </div>
          <div className="sc-copy sc-copy--trail" data-sc-copy data-sc-window="0.57 0.74">
            <p className="sc-body">We ship the production system your GC and CISO can sign: private model deployments that keep no data, compliance checks written into the code, test suites that gate every release, and connectors to the systems you already run. Production code, not slideware.</p>
          </div>
          <div className="sc-copy sc-copy--lead" data-sc-copy data-sc-window="finale">
            <h2 className="sc-display sc-display--lg">One system. One embedded team that owns it, end to end.</h2>
          </div>
        </div>

        <div data-sc-spacer aria-hidden="true" />
      </div>

      <nav className="wf-rail" aria-label="Flight waypoints">
        {WAYPOINTS.map((w, i) => (
          <button
            key={w}
            className="wf-rail__leg"
            data-leg={i}
            aria-current={i === active}
            onClick={() => goToLeg(i)}
          >
            <span className="wf-rail__dot" />
            <span className="wf-rail__label">{w}</span>
          </button>
        ))}
      </nav>

      {/* ============ THE LANDED PAGE ============ */}
      <div className="wf-landed">
        {/* Depends On */}
        <section className="wf-sec" id="depends-on" aria-labelledby="dep-title">
          <p className="wf-kicker">The signature question</p>
          <h2 id="dep-title" className="sc-display sc-display--lg">&ldquo;It depends&rdquo; is an answer with the map torn off.</h2>
          <p className="sc-body wf-lede wf-muted" style={{ marginTop: '1rem' }}>Pick a question your portfolio team is stuck on. We&rsquo;ll show the variables it actually turns on: which your engineers control, and which need your general counsel. System architecture only. Not legal advice.</p>

          <div className="wf-dep__qs" role="tablist" aria-label="Questions">
            {TREES.map((t, i) => (
              <button key={t.q} role="tab" aria-selected={i === dep} className="wf-dep__q" onClick={() => setDep(i)}>{t.q}</button>
            ))}
          </div>

          <div className="wf-dep__panel" role="tabpanel">
            <h3 className="wf-dep__head">{TREES[dep].q}</h3>
            <p className="wf-muted" style={{ fontSize: 14, margin: 0 }}>The answer turns on how the system is built, not on a policy memo.</p>
            <ul className="wf-dep__vars">
              {TREES[dep].vars.map(([label, owner]) => (
                <li key={label} className="wf-dep__var">
                  <p>{label}</p>
                  <span className={`wf-tag wf-tag--${OWNER_CLASS[owner]}`}>{OWNER_LABEL[owner]}</span>
                </li>
              ))}
            </ul>
            <p className="wf-dep__note"><span className="mk">&#9633;</span> A map of what production sign-off depends on, not a 40-page deck. Built for your GC and CISO to review.</p>
            <a className="wf-btn" href="https://cal.com/beneficialtech" style={{ marginTop: '1.4rem' }}>Resolve yours. Book a scoping call</a>
          </div>
        </section>

        {/* Who it's for */}
        <section className="wf-sec wf-sec--line" aria-labelledby="who-title">
          <p className="wf-kicker">Who it&rsquo;s for</p>
          <h2 id="who-title" className="sc-display sc-display--lg">For PE operating teams and regulated platforms where &ldquo;mostly right&rdquo; isn&rsquo;t good enough.</h2>
          <ul className="wf-who">
            <li><h3>PE operating partners &amp; value-creation teams</h3><p>Moving portfolio companies from stalled AI pilots to production systems their CISO has cleared, then reusing what works across sister companies in weeks.</p></li>
            <li><h3>Healthcare &amp; life sciences platforms</h3><p>Vendor BAA review, payer-contract audits and clinical intake, run inside private, HIPAA-scoped deployments on AWS Bedrock or Google Vertex that keep no data.</p></li>
            <li><h3>Financial services &amp; insurance</h3><p>AI in disputes, underwriting and compliance review, with rule-based checks, answers tied word for word to their sources, and an audit trail nobody can edit.</p></li>
            <li><h3>Enterprise B2B &amp; legal-heavy software</h3><p>Clearing customers&rsquo; security reviews and a buyer&rsquo;s technical diligence, with code and data the company clearly owns and no third-party model training on it.</p></li>
          </ul>
        </section>

        {/* Featured resources */}
        <section className="wf-sec wf-sec--line" aria-labelledby="feat-title">
          <div className="wf-feat__head">
            <div>
              <p className="wf-kicker">Featured resources</p>
              <h2 id="feat-title" className="sc-display sc-display--lg">Free tools we built from the work.</h2>
            </div>
            <a className="wf-feat__all" href="/resources">All resources &rarr;</a>
          </div>
          <FeaturedCarousel />
        </section>

        {/* Tiers */}
        <section className="wf-sec wf-sec--line" aria-labelledby="tiers-title">
          <p className="wf-kicker">How it works</p>
          <h2 id="tiers-title" className="sc-display sc-display--lg">Fixed scope. Prices on the page.</h2>
          <div className="wf-tiers">
            <div className="wf-tier">
              <div className="wf-tier__top"><span className="wf-tier__name">1 · Governance sprint</span><span className="wf-tier__price">$35,000<span>&thinsp;/ 2 weeks</span></span></div>
              <p className="d">Get your GC and CISO to a yes, or to a clear list of what stands between you and one.</p>
              <ul className="wf-tier__list">
                <li>Data-boundary specification, prepared for your counsel&rsquo;s privilege and compliance review</li>
                <li>Architecture for a private deployment that keeps no data</li>
                <li>A 50-case evaluation set built from your own documents</li>
                <li>A working prototype in a sandbox</li>
                <li>$10,000 credited toward stage 2</li>
              </ul>
            </div>
            <div className="wf-tier wf-tier--feat">
              <div className="wf-tier__top"><span className="wf-tier__name">2 · Production pod</span><span className="wf-tier__price">$165,000<span>&thinsp;/ 7 weeks</span></span></div>
              <span className="wf-tier__feat-tag">Most engagements</span>
              <p className="d">Ship the system to production, inside your environment.</p>
              <ul className="wf-tier__list">
                <li>An embedded team of four: a forward-deployed lead and three senior AI engineers</li>
                <li>Connectors to your ERP, EHR or contract systems</li>
                <li>Signed, logged human approval on every high-risk action</li>
                <li>Ships only after passing a 250-case evaluation at 92% accuracy or better, with zero critical errors</li>
              </ul>
            </div>
            <div className="wf-tier">
              <div className="wf-tier__top"><span className="wf-tier__name">3 · Portfolio clone</span><span className="wf-tier__price">$95,000<span>&thinsp;/ 3&ndash;4 weeks</span></span></div>
              <p className="d">Bring a proven workflow to a sister company.</p>
              <ul className="wf-tier__list">
                <li>Calibrated to the new company&rsquo;s playbooks and data</li>
                <li>Strict separation between each company&rsquo;s data</li>
                <li>Evaluation suite re-run on the new company&rsquo;s own data before launch</li>
                <li>Volume pricing under the portfolio agreement</li>
              </ul>
            </div>
            <div className="wf-tier">
              <div className="wf-tier__top"><span className="wf-tier__name">Ongoing · Assurance</span><span className="wf-tier__price">$30,000<span>&thinsp;/ mo</span></span></div>
              <p className="d">Keep it working as models, rules and the business change. Six-month term.</p>
              <ul className="wf-tier__list">
                <li>Weekly evaluation runs to catch drift and regressions</li>
                <li>Model upgrades tested before they go live</li>
                <li>Rule and playbook updates as regulations change</li>
                <li>Four-hour response on critical incidents</li>
              </ul>
            </div>
          </div>
          <div className="wf-terms">
            <p><b>You own what we build for you.</b> Code, prompts, evaluation sets and data built for your company are yours. We keep our general-purpose tooling and license it to you, which is what makes a portfolio clone fast.</p>
            <p><b>One agreement for the portfolio.</b> Built for lower-middle-market funds ($250M to $1.5B AUM): one umbrella MSA, each portfolio company contracting for its own work, with 10 to 15% volume pricing as more companies join.</p>
          </div>
        </section>

        {/* Posture */}
        <section className="wf-sec wf-sec--line">
          <p className="wf-kicker">The posture</p>
          <p className="wf-posture">Not a law firm. We build what your general counsel <em>signs off on</em> and your team <em>runs</em> in production.</p>
        </section>

        {/* Close */}
        <section className="wf-sec wf-close wf-sec--line">
          <h2>Your compliance posture and your software architecture are one design problem. Let&rsquo;s solve it once.</h2>
          <a className="wf-btn" href="https://cal.com/beneficialtech">Book a 15-minute scoping call</a>
        </section>

        <Footer />
      </div>
    </>
  )
}

const CSS = `
:root { --sc-canvas:#070707; --sc-surface:#0f0f0f; --sc-ink:#fff; --sc-ink-soft:#b4b4b4; --sc-accent:#ccff00; --sc-accent-ink:#0a0a0a; --sc-font-display:var(--font-geist-sans),"Geist",system-ui,sans-serif; --sc-font-text:var(--font-geist-sans),"Geist",system-ui,sans-serif; }
/* raise the site nav above the flight (stage z1/copy z20) and the landed layer (z300) */
.wf-nav nav { z-index:500; }
body .sc-world__scrim.sc-scrim--band { background:linear-gradient(to top, rgba(0,0,0,.90) 0%, rgba(0,0,0,.72) 26%, rgba(0,0,0,.40) 48%, rgba(0,0,0,.12) 64%, transparent 78%); }
.sc-copy[data-sc-window="hero"] .sc-display { font-size:clamp(2rem,5vw,3.6rem); max-width:18ch; line-height:1.04; }
.sc-copy[data-sc-window="finale"] .sc-display { font-size:clamp(1.9rem,4.2vw,3rem); max-width:16ch; line-height:1.06; }
.sc-copy[data-sc-window="hero"] em, .sc-copy[data-sc-window="finale"] em { font-style:italic; color:var(--sc-accent); }
@media (max-width:760px){ .sc-copy[data-sc-window="hero"] .sc-display { font-size:clamp(1.75rem,7vw,2.4rem); max-width:14ch; } }
.wf-rail { position:fixed; right:clamp(1rem,3vw,2rem); top:50%; transform:translateY(-50%); z-index:410; display:flex; flex-direction:column; gap:.9rem; }
@media (max-width:760px){ .wf-rail { display:none; } }
.wf-rail__leg { display:flex; align-items:center; gap:.7rem; background:none; border:0; cursor:pointer; padding:0; font:500 11px var(--sc-font-mono,"JetBrains Mono",monospace); letter-spacing:.14em; text-transform:uppercase; color:rgba(255,255,255,.4); transition:color .25s var(--sc-ease-out); }
.wf-rail__dot { width:7px; height:7px; border-radius:50%; background:currentColor; transition:transform .25s var(--sc-ease-out); }
.wf-rail__leg[aria-current="true"] { color:var(--sc-accent); }
.wf-rail__leg[aria-current="true"] .wf-rail__dot { transform:scale(1.5); }
.wf-rail__label { opacity:0; transform:translateX(6px); transition:opacity .25s,transform .25s; }
.wf-rail__leg[aria-current="true"] .wf-rail__label, .wf-rail:hover .wf-rail__label { opacity:1; transform:none; }
.wf-landed { position:relative; z-index:300; background:var(--sc-canvas); }
.wf-sec { padding:clamp(5rem,11vw,9rem) clamp(1.25rem,5vw,3rem); max-width:1200px; margin:0 auto; }
.wf-sec--line { border-top:1px solid rgba(255,255,255,.08); }
.wf-kicker { font:500 12px var(--sc-font-mono,"JetBrains Mono",monospace); letter-spacing:.18em; text-transform:uppercase; color:var(--sc-accent); margin:0 0 1.4rem; }
.wf-lede { max-width:40ch; } .wf-muted { color:var(--sc-ink-soft); }
.wf-dep__qs { display:flex; flex-wrap:wrap; gap:.6rem; margin:2rem 0 2.5rem; }
.wf-dep__q { font:400 15px var(--sc-font-text); color:var(--sc-ink-soft); background:var(--sc-surface); border:1px solid rgba(255,255,255,.1); border-radius:999px; padding:.6rem 1.1rem; cursor:pointer; transition:color .15s,border-color .15s,background .15s; }
.wf-dep__q:hover { color:var(--sc-ink); border-color:rgba(255,255,255,.25); }
.wf-dep__q[aria-selected="true"] { color:var(--sc-accent-ink); background:var(--sc-accent); border-color:var(--sc-accent); }
.wf-dep__q:focus-visible { outline:2px solid var(--sc-accent); outline-offset:3px; }
.wf-dep__head { font-size:clamp(1.4rem,3vw,2rem); font-weight:300; letter-spacing:-.02em; line-height:1.1; margin:0 0 .4rem; max-width:20ch; }
.wf-dep__vars { list-style:none; margin:1.8rem 0 0; padding:0; border-top:1px solid rgba(255,255,255,.08); }
.wf-dep__var { display:flex; gap:1rem; align-items:baseline; padding:1rem 0; border-bottom:1px solid rgba(255,255,255,.08); }
.wf-dep__var p { margin:0; font-size:15px; color:var(--sc-ink); }
.wf-tag { flex:none; font:500 11px var(--sc-font-mono,"JetBrains Mono",monospace); letter-spacing:.08em; padding:.2rem .5rem; border-radius:4px; border:1px solid; white-space:nowrap; }
.wf-tag--you { color:#ccff00; border-color:rgba(204,255,0,.4); }
.wf-tag--counsel { color:#9ab7ff; border-color:rgba(154,183,255,.4); }
.wf-tag--facts { color:#b4b4b4; border-color:rgba(255,255,255,.2); }
.wf-dep__note { margin-top:1.6rem; font-size:13px; color:var(--sc-ink-soft); display:flex; gap:.6rem; align-items:flex-start; }
.wf-dep__note .mk { color:var(--sc-accent); flex:none; }
.wf-who { list-style:none; margin:2.5rem 0 0; padding:0; }
.wf-who li { display:grid; grid-template-columns:1fr; gap:.3rem; padding:1.6rem 0; border-top:1px solid rgba(255,255,255,.08); }
@media (min-width:760px){ .wf-who li { grid-template-columns:22ch 1fr; gap:2.5rem; align-items:baseline; } }
.wf-who h3 { margin:0; font-size:20px; font-weight:400; letter-spacing:-.01em; }
.wf-who p { margin:0; color:var(--sc-ink-soft); font-size:15px; max-width:56ch; }
.wf-tiers { display:grid; gap:1px; margin-top:2.5rem; background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.08); border-radius:10px; overflow:hidden; }
@media (min-width:900px){ .wf-tiers { grid-template-columns:repeat(2,1fr); } }
.wf-tier { background:var(--sc-surface); padding:clamp(1.6rem,3vw,2.2rem); display:flex; flex-direction:column; gap:1rem; }
.wf-tier--feat { background:#121207; }
.wf-tier__top { display:flex; align-items:baseline; justify-content:space-between; gap:1rem; }
.wf-tier__name { font-size:22px; font-weight:400; letter-spacing:-.01em; }
.wf-tier__price { font-variant-numeric:tabular-nums; font-size:clamp(1.8rem,3vw,2.4rem); font-weight:500; line-height:1; }
.wf-tier__price span { font-size:13px; color:var(--sc-ink-soft); font-weight:400; }
.wf-tier__feat-tag { font:500 11px var(--sc-font-mono,"JetBrains Mono",monospace); letter-spacing:.1em; text-transform:uppercase; color:var(--sc-accent); }
.wf-tier p.d { margin:0; color:var(--sc-ink-soft); font-size:14px; line-height:1.6; }
.wf-tier__list { list-style:none; margin:0; padding:0; border-top:1px solid rgba(255,255,255,.08); }
.wf-tier__list li { font-size:14px; line-height:1.5; color:var(--sc-ink); padding:.55rem 0 .55rem 1.1rem; border-bottom:1px solid rgba(255,255,255,.06); position:relative; }
.wf-tier__list li::before { content:""; position:absolute; left:0; top:1.05rem; width:5px; height:5px; background:var(--sc-accent); }
.wf-terms { display:grid; gap:1.2rem; margin-top:2rem; max-width:72ch; }
@media (min-width:900px){ .wf-terms { grid-template-columns:1fr 1fr; max-width:none; gap:2.5rem; } }
.wf-terms p { margin:0; font-size:14px; line-height:1.6; color:var(--sc-ink-soft); }
.wf-terms b { color:var(--sc-ink); font-weight:500; }
.wf-posture { max-width:24ch; font-size:clamp(2rem,5vw,3.4rem); font-weight:300; letter-spacing:-.03em; line-height:1.08; }
.wf-posture em { font-style:normal; color:var(--sc-accent); }
.wf-close { padding-block:clamp(6rem,13vw,10rem); }
.wf-close h2 { font-size:clamp(2.2rem,6vw,4rem); font-weight:300; letter-spacing:-.03em; line-height:1.05; max-width:16ch; margin:0; }
.wf-btn { display:inline-flex; align-items:center; gap:.5rem; margin-top:2.2rem; background:var(--sc-accent); color:var(--sc-accent-ink); font:500 15px var(--sc-font-text); text-decoration:none; padding:.9rem 1.5rem; border-radius:8px; transition:transform .12s var(--sc-ease-out),filter .15s; }
.wf-btn:hover { filter:brightness(1.06); } .wf-btn:active { transform:translateY(1px); }
.wf-btn:focus-visible { outline:2px solid var(--sc-accent); outline-offset:3px; }
.wf-feat__head { display:flex; justify-content:space-between; align-items:flex-end; gap:1.5rem; flex-wrap:wrap; }
.wf-feat__all { color:var(--sc-ink); font:500 15px var(--sc-font-text); text-decoration:none; border-bottom:1px solid rgba(255,255,255,.3); padding-bottom:2px; }
.wf-feat__all:hover { border-bottom-color:var(--sc-accent); color:var(--sc-accent); }
.wf-car { margin-top:2.5rem; }
.wf-car__track { display:flex; gap:1.25rem; overflow-x:auto; scroll-snap-type:x mandatory; scroll-behavior:smooth; scrollbar-width:none; padding-bottom:.25rem; }
.wf-car__track::-webkit-scrollbar { display:none; }
.wf-car__track:focus-visible { outline:2px solid var(--sc-accent); outline-offset:4px; border-radius:12px; }
.wf-car__card { flex:0 0 min(560px, 86%); scroll-snap-align:start; display:flex; flex-direction:column; gap:1rem; background:var(--sc-surface); border:1px solid rgba(255,255,255,.1); border-radius:12px; padding:clamp(1.6rem,3vw,2.4rem); color:var(--sc-ink); text-decoration:none; min-height:300px; transition:border-color .15s, background .15s; }
.wf-car__card:hover { border-color:rgba(204,255,0,.5); background:#121207; }
.wf-car__card:focus-visible { outline:2px solid var(--sc-accent); outline-offset:3px; }
.wf-car__tag { align-self:flex-start; font:500 11px var(--sc-font-mono,"JetBrains Mono",monospace); letter-spacing:.1em; text-transform:uppercase; color:var(--sc-accent); border:1px solid rgba(204,255,0,.4); border-radius:4px; padding:.25rem .55rem; }
.wf-car__title { margin:0; font-size:clamp(1.5rem,2.6vw,2rem); font-weight:300; letter-spacing:-.02em; line-height:1.1; }
.wf-car__sub { margin:0; color:var(--sc-ink-soft); font-size:15px; line-height:1.6; }
.wf-car__cta { margin-top:auto; font:500 15px var(--sc-font-text); color:var(--sc-ink); }
.wf-car__card:hover .wf-car__cta { color:var(--sc-accent); }
.wf-car__note { font-size:12px; color:var(--sc-ink-soft); }
.wf-car__ctrl { display:flex; justify-content:space-between; align-items:center; margin-top:1.5rem; }
.wf-car__dots { display:flex; gap:.5rem; }
.wf-car__dot { width:8px; height:8px; border-radius:50%; border:0; padding:0; background:rgba(255,255,255,.25); cursor:pointer; transition:background .15s, transform .15s; }
.wf-car__dot[aria-current="true"] { background:var(--sc-accent); transform:scale(1.3); }
.wf-car__arrows { display:flex; gap:.5rem; }
.wf-car__arrow { width:44px; height:44px; border-radius:50%; border:1px solid rgba(255,255,255,.2); background:transparent; color:var(--sc-ink); font-size:18px; cursor:pointer; transition:background .15s, color .15s, border-color .15s; }
.wf-car__arrow:hover:not(:disabled) { background:var(--sc-ink); color:var(--sc-accent-ink); }
.wf-car__arrow:disabled { opacity:.3; cursor:default; }
.wf-car__arrow:focus-visible, .wf-car__dot:focus-visible { outline:2px solid var(--sc-accent); outline-offset:3px; }
`
