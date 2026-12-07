import type { Practice } from '@/components/expertise/expertise-page'

const LEGAL = '/expertise/legal-engineering'
const AI = '/expertise/ai-automation'
const RWA = '/expertise/rwa-tokenization'
const CAPITAL = '/expertise/capital-formation'

export const legalEngineering: Practice = {
  slug: 'legal-engineering',
  num: '01',
  category: 'STRUCTURE',
  name: 'Legal Engineering',
  headline: 'Turn your counsel’s playbook into rules the system enforces.',
  subhead:
    'General counsel signs off on what they can verify. We translate privilege, data-handling and contract playbooks into data boundaries, approval gates and audit trails your counsel can review line by line, then build them into the software that runs.',
  difference: {
    kicker: 'The difference',
    headline: 'A policy memo describes a system. We build the system the memo describes.',
    intro:
      'Most AI governance lives in documents: an acceptable-use policy, a vendor questionnaire, a memo on privilege. Each one is reasonable. None of them is enforced by the software that actually touches the data. Legal engineering starts from the other end. We map which data can go where, which actions need a person, and what has to be logged, then write those rules into the system, so the thing your GC approves is the thing that runs.',
    rows: [
      { before: 'Data rules live in a policy PDF', after: 'Data boundaries enforced by where the system runs and what it keeps' },
      { before: 'Every vendor contract reviewed from scratch', after: 'Your playbook encoded once, applied to every redline, with deviations flagged' },
      { before: 'Approvals happen in email threads', after: 'Signed, logged human approval on every high-risk action' },
    ],
  },
  whenPeopleCall: {
    kicker: 'When people call',
    headline: 'Sign-off usually stalls at a moment like this.',
    items: [
      { title: 'Your GC won’t sign off on the pilot.', body: 'Usually with good reason: nobody can show where the data goes, what the model keeps, or who approved what.' },
      { title: 'Privilege is on the table.', body: 'AI is touching legal work, and counsel needs to know which systems see privileged material, and under what arrangement.' },
      { title: 'Contract review is the bottleneck.', body: 'BAAs, MSAs and payer contracts are redlined by hand, one at a time, against a playbook that lives in someone’s head.' },
      { title: 'A buyer will ask how it all works.', body: 'Exit diligence will want the data map, the approval record and who owns the code. You want those answers written down first.' },
    ],
    cta: 'Recognize one of these? Book a call',
  },
  deliverables: {
    kicker: 'Deliverables',
    headline: 'Three layers your counsel can review.',
    items: [
      { title: 'Data-boundary specification', whatItIs: 'Where each category of data may flow, which systems and vendors can see it, and what is retained, prepared for your counsel’s privilege and compliance review.', whatItPrevents: 'A pilot that quietly sends regulated data somewhere nobody approved.' },
      { title: 'Playbook as code', whatItIs: 'Your contract and compliance playbooks translated into rules the system applies and checks, with every deviation flagged for a person to decide.', whatItPrevents: 'Each reviewer applying the playbook a little differently, and nobody noticing.' },
      { title: 'Approval & audit trail', whatItIs: 'Who can approve what, at which portfolio company, recorded in a log your auditors and a buyer’s diligence team can follow.', whatItPrevents: 'A consequential decision with no record of who made it or why.' },
    ],
  },
  delivery: {
    kicker: 'Delivery',
    headline: 'Clarity at every gate.',
    intro: "Nothing moves to the next phase until you and your counsel have approved the last one in writing.",
    steps: [
      { title: 'Map', body: 'We document the data flows, vendors, decisions and playbooks in scope. You get a current-state map and the gaps your counsel will care about most.', gate: 'You and your GC approve the map.' },
      { title: 'Design', body: 'We design the data boundaries, approval rules and logging, with the tradeoffs on risk, cost and speed laid out plainly.', gate: 'Your counsel reviews and approves the design.' },
      { title: 'Build', body: 'The rules are implemented in the system, tested against your own cases, and documented for counsel, security and auditors.', gate: 'You sign off on the final record.' },
    ],
    guardrails: { title: 'Guardrails, built in.', body: 'Legal determinations stay with your general counsel or outside counsel, who direct and approve them. We design and build; they decide. Every rule is documented, testable and traceable to the playbook it came from.' },
  },
  oneArchitecture: {
    kicker: 'One architecture',
    headline: 'The rules come first. Everything else runs on them.',
    links: [
      { name: 'AI Automation', href: AI, body: 'The production system enforces the boundaries and approval gates designed here, inside your own cloud.' },
      { name: 'Capital & Exit Readiness', href: CAPITAL, body: 'A documented data map and approval record is the first thing a buyer’s technical diligence asks for.' },
      { name: 'RWA Tokenization', href: RWA, body: 'Tokenized assets carry eligibility and transfer rules that run on the same approval and audit model.' },
    ],
    footer:
      'Delivered where your teams already work: specifications for counsel, rules in the codebase, and logs inside your own environment.',
  },
  work: {
    kicker: 'Work',
    headline: 'Legal engineering, in the literal sense.',
    items: [
      { tag: 'Built experience', title: 'AgentCorp', body: 'A formation protocol that gives each AI agent its own Delaware Series LLC. Authority, liability, and governance defined for software that acts on its own.' },
      { tag: 'Built experience', title: 'Agent compliance middleware', body: 'Open-source middleware that encodes Delaware corporate law into the decision path of AI agents. Every action checked against the rules, every decision written to a hash-chained evidence log.' },
    ],
  },
}

export const aiAutomation: Practice = {
  slug: 'ai-automation',
  num: '02',
  category: 'INTELLIGENCE',
  name: 'AI Automation',
  headline: 'Get portfolio AI out of the pilot and into production.',
  subhead:
    "Most AI projects stall between demo and production. The model works. What's missing is where it runs, what it keeps, who approves what, and how anyone knows it's paying off. We build that layer, inside your own cloud.",
  difference: {
    kicker: 'Why pilots stall',
    headline: 'The model is rarely the problem.',
    intro:
      'Most people assume AI projects stall on capability. In practice they stall on three questions nobody designed answers for: who can see what, who answers for it, and whether it is working. Answer those three, and production stops being a debate.',
    rows: [
      { before: 'A system that retrieves across the whole company shows someone a document they should not see, so security says no.', after: 'A private deployment that keeps no data with vendors, and retrieval that respects the access rights people already have.' },
      { before: 'An agent sends, signs, or spends, and no one is accountable, so legal says no.', after: 'Signed, logged human approval on every consequential action.' },
      { before: 'No baseline and no measure, so finance says no.', after: 'A baseline per workflow, so value is measured, not estimated.' },
    ],
  },
  whenPeopleCall: {
    kicker: 'When people call',
    headline: "Usually it's one of these.",
    items: [
      { title: 'The pilot worked, and nothing happened next.', body: "The demo impressed people. Six months later it's still a demo." },
      { title: 'Security or legal keeps saying no.', body: "Usually with good reason: nobody can show what the system sees, what it keeps, or who's responsible when it acts." },
      { title: 'One company got it working. The others want it.', body: 'Sister portfolio companies need the same workflow on their own data, with nothing crossing between them.' },
      { title: 'Nobody can say what AI is saving you.', body: "Lots of tools, lots of usage, and no number you'd put in front of a board or a buyer." },
    ],
    cta: 'Recognize one of these? Book a call',
  },
  deliverables: {
    kicker: 'Deliverables',
    headline: 'Three layers between a model and production.',
    items: [
      { title: 'Workflow economics', whatItIs: 'A map of where work actually happens, which steps AI should take on, and a baseline for each one, so value is measured, not estimated.', whatItPrevents: 'Automating the wrong thing, then being unable to prove anything paid off.' },
      { title: 'Private deployment & connectors', whatItIs: 'A system running inside your own AWS, Google Cloud or Azure account that keeps no data with model vendors, with retrieval that respects existing access rights and connectors to your ERP, EHR or contract systems.', whatItPrevents: 'Regulated data leaving your environment, or the assistant that shows an intern the board deck.' },
      { title: 'Evaluation, approval & monitoring', whatItIs: 'An evaluation suite built from your own documents that gates every release, human approval where decisions are consequential, and weekly checks that catch drift after launch.', whatItPrevents: 'A model upgrade that quietly gets worse, with nobody finding out until a customer does.' },
    ],
  },
  delivery: {
    kicker: 'Delivery',
    headline: 'Clarity at every gate.',
    intro: "Nothing reaches production until you've approved how it behaves, what it sees, and how it will be measured.",
    steps: [
      { title: 'Map', body: 'We document the workflows, data, and decisions in scope, set a baseline for each, and rank candidates by value and risk.', gate: 'You approve the shortlist and the success measures.' },
      { title: 'Build', body: 'We deploy the system inside your environment and connect it to your data and tools, with permissions, approval steps, and logging designed in from the start.', gate: 'It ships only after passing your evaluation suite, on your own test cases.' },
      { title: 'Run', body: 'A controlled rollout with monitoring live from day one, then a readout against the original baseline.', gate: 'You decide whether to scale, clone to a sister company, adjust, or stop, based on numbers.' },
    ],
    guardrails: { title: 'Guardrails, built in.', body: 'Each system runs inside your own cloud account, sees only the data its users are already allowed to see, keeps nothing longer than it needs, and sends consequential decisions to a human. Every evaluation and approval is logged, so you can show an auditor or a buyer what happened and why.' },
  },
  oneArchitecture: {
    kicker: 'One architecture',
    headline: "An agent's authority has to come from somewhere.",
    links: [
      { name: 'Legal Engineering', href: LEGAL, body: 'Data boundaries and approval rules are designed with your counsel first, then enforced by the system.' },
      { name: 'Capital & Exit Readiness', href: CAPITAL, body: 'A measured, tested AI operation is an asset in a sale. An undocumented one is a discount.' },
      { name: 'RWA Tokenization', href: RWA, body: 'Automated compliance checks, investor eligibility, and reporting run on the same permission and audit model.' },
    ],
    footer:
      'Built on your infrastructure, not ours. Private model deployment, retrieval, workflow orchestration, and monitoring, deployed inside your environment.',
  },
  work: {
    kicker: 'Work',
    headline: 'We build the controls we recommend.',
    items: [
      { tag: 'Built experience', title: 'Agent compliance middleware', body: 'Open-source middleware that checks every agent action against encoded corporate-law rules before it executes, and writes each decision to a hash-chained evidence log.' },
    ],
  },
}

export const rwaTokenization: Practice = {
  slug: 'rwa-tokenization',
  num: '03',
  category: 'ASSETS',
  name: 'RWA Tokenization',
  headline: 'Bring a real asset on-chain, designed to hold up.',
  subhead:
    'Tokenizing a real asset fails when the SPV, investor eligibility, and custody are designed separately. We design issuance structures where the asset, the legal wrapper, and the on-chain rails are built together from day one.',
  difference: {
    kicker: 'The difference',
    headline: 'A token is only as sound as the structure underneath it.',
    intro:
      "A token's economics depend on how the issuing entity is structured. That entity's governance depends on what the software can actually enforce. And the offering depends on whether investors can see all of it clearly in diligence. When the SPV, the eligibility rules, and the custody arrangement are designed by three different parties, the gaps between them surface late and cost the most to fix. We start from the whole issuance and engineer each connection deliberately.",
    rows: [
      { before: 'SPV, token, and custody designed separately', after: 'Asset, legal wrapper, and on-chain rails designed together' },
      { before: 'Investor eligibility bolted on at the sale', after: 'Eligibility rules encoded into issuance from day one' },
      { before: 'Off-chain asset and on-chain token drift apart', after: 'A verifiable link between the asset and its token' },
    ],
  },
  whenPeopleCall: {
    kicker: 'When people call',
    headline: "Usually it's one of these.",
    items: [
      { title: 'A fund or portfolio company is bringing a real asset on-chain.', body: 'Issuance, custody, and investor eligibility all have to line up, and each advisor only sees one of them.' },
      { title: 'Your token and your equity have to coexist.', body: "Token holders and equity investors both have claims, and the two structures can't contradict each other." },
      { title: 'The off-chain asset needs to be provable.', body: 'Buyers and auditors need to trust that the token maps to something real, measured rather than asserted.' },
      { title: 'A registry or regulator sits in the path.', body: 'Carbon credits, securities, or commodities bring rules on what can be tokenized, transferred, and sold, and to whom.' },
    ],
    cta: 'Recognize one of these? Book a call',
  },
  deliverables: {
    kicker: 'Deliverables',
    headline: 'The asset, the wrapper, and the rails, designed as one.',
    items: [
      { title: 'Issuance & SPV structure', whatItIs: 'The legal wrapper that holds the asset and issues the token: entity, jurisdiction, and custody arrangement designed around the asset and its buyers.', whatItPrevents: 'A token with no enforceable claim on the thing it represents.' },
      { title: 'Eligibility & transfer rules', whatItIs: 'Who can buy, hold, and transfer, encoded into the token and its offering so compliance is built in, not policed after the fact.', whatItPrevents: 'A sale that reaches people it legally should not.' },
      { title: 'Proof & on-chain rails', whatItIs: 'The link between the off-chain asset and its on-chain representation, with the chain, custody, and reporting chosen to fit the asset.', whatItPrevents: 'An on-chain record nobody can reconcile to the real asset.' },
    ],
  },
  delivery: {
    kicker: 'Delivery',
    headline: 'Clarity at every gate.',
    intro: "Nothing moves to the next phase until you've approved the last one in writing.",
    steps: [
      { title: 'Map', body: 'We document the asset, the parties, the registries or regulators in the path, and the buyers you intend to reach. You get a current-state map and the riskiest seam in it.', gate: 'You approve the map.' },
      { title: 'Design', body: 'We design the SPV, eligibility rules, custody, and on-chain rails together, with tradeoffs on jurisdiction, cost, and compliance laid out plainly.', gate: 'You approve the design, after counsel review in each relevant jurisdiction.' },
      { title: 'Implement', body: 'Entity formed, offering documented, token and rails stood up, and everything handed over in a form investors and auditors can follow.', gate: 'You sign off on the final record.' },
    ],
    guardrails: { title: 'Guardrails, built in.', body: 'Securities characterization and offering restrictions reviewed by qualified counsel. The link between the asset and its token is documented and verifiable, not assumed.' },
  },
  oneArchitecture: {
    kicker: 'One architecture',
    headline: 'A token touches every other practice.',
    links: [
      { name: 'Legal Engineering', href: LEGAL, body: 'Every token sits on a legal wrapper. The SPV, investor eligibility, and custody are designed in the legal structure first.' },
      { name: 'Capital & Exit Readiness', href: CAPITAL, body: 'When a raise or a sale involves a token, equity and token rights have to be designed together, or one will undermine the other.' },
      { name: 'AI Automation', href: AI, body: 'Compliance checks, eligibility, and reporting can run on the same permission and audit model as the rest of your operation.' },
    ],
    footer:
      'Built to be checked. Issuance records, eligibility rules, and the asset-to-token link land where your counsel, custodian, and auditors can follow them.',
  },
  work: {
    kicker: 'Work',
    headline: 'We tokenize assets we would hold ourselves.',
    items: [
      { tag: 'RWA · Infrastructure', title: 'Mālama Labs', body: 'A network of environmental sensors that sign their own data in hardware, then anchor it on-chain. Measured, not estimated. (Specific anchoring dates and record counts are being reconciled before publication.)' },
    ],
  },
}

export const capitalFormation: Practice = {
  slug: 'capital-formation',
  num: '04',
  category: 'GROWTH',
  name: 'Capital & Exit Readiness',
  headline: 'Be ready before a buyer or investor starts looking.',
  subhead:
    "Deals don't lose value in the pitch. They lose time and leverage in diligence, when the structure, the systems and the numbers don't line up. For portfolio companies, that now includes the AI stack. We close those gaps before anyone else finds them.",
  difference: {
    kicker: 'Where deals lose value',
    headline: 'Diligence is where leverage goes to die.',
    intro:
      'Most teams assume the hard part is getting to a term sheet or an LOI. The expensive part comes after. Every unanswered question costs time, and every surprise costs leverage. Buyers now send technical diligence teams to ask who owns the code, where the data goes, and how the AI is tested. Close those gaps before anyone else finds them.',
    rows: [
      { before: 'The structure surprises them', after: 'A clean entity map that answers ownership and control up front' },
      { before: 'The AI stack is a black box', after: 'Documented data flows, ownership and test results a buyer can verify' },
      { before: "The numbers don't reconcile", after: 'Model, data room and materials that tell the same story' },
    ],
  },
  whenPeopleCall: {
    kicker: 'When people call',
    headline: "Usually it's one of these.",
    items: [
      { title: 'An exit is 12 to 24 months out.', body: "Early enough to fix the structure and document the systems. Late enough that it can't wait." },
      { title: 'A buyer’s technical diligence is coming.', body: 'They will ask who owns the code, prompts and data, which vendors see what, and how the system is tested.' },
      { title: 'A portfolio company is raising or refinancing.', body: 'An add-on financing, a recap or a minority raise, with an instrument that has to fit the next transaction too.' },
      { title: 'A previous deal left a mess.', body: 'Stacked SAFEs, side letters nobody tracks, or a cap table that takes an hour to explain.' },
    ],
    cta: 'Recognize one of these? Book a call',
  },
  deliverables: {
    kicker: 'Deliverables',
    headline: 'Three things buyers check. All ready before they ask.',
    items: [
      { title: 'Technical diligence readiness', whatItIs: 'Documentation a buyer’s technical team can follow: ownership of code, prompts and evaluation sets, data flows and vendors, test results and change history.', whatItPrevents: 'A price cut, or an escrow, for an AI stack nobody can explain.' },
      { title: 'Diligence room', whatItIs: 'A data room organized around the questions buyers and investors actually ask, with the model, the materials and the documents telling the same story.', whatItPrevents: 'Weeks lost to follow-up requests, and trust lost to inconsistencies.' },
      { title: 'Capital architecture & term analysis', whatItIs: 'The right instrument for this transaction and the next, and a plain-language read of each term sheet or LOI, coordinated with your counsel through close.', whatItPrevents: 'Terms whose consequences show up a deal later.' },
    ],
  },
  delivery: {
    kicker: 'Delivery',
    headline: 'Clarity at every gate.',
    intro: 'You see every finding before a buyer does, and nothing goes into the data room without your approval.',
    steps: [
      { title: 'Assess', body: "We review the structure, systems, cap table, and materials the way a buyer's diligence team would, and rank what needs fixing.", gate: 'You approve the readiness plan.' },
      { title: 'Prepare', body: 'We fix the structure, document the systems, and build the model, data room, and materials so they reconcile.', gate: 'You and your counsel approve the disclosures.' },
      { title: 'Support', body: 'As LOIs and term sheets arrive, we analyze them, answer diligence questions, and coordinate with counsel through close.', gate: 'Every term is your decision, made with a clear read of the consequences.' },
    ],
    guardrails: { title: 'Guardrails, built in.', body: 'Offering restrictions and investor eligibility reviewed by qualified securities counsel. Financial assumptions checked against source data. Every disclosure consistent across every document, with access controlled and logged.' },
  },
  oneArchitecture: {
    kicker: 'One architecture',
    headline: 'Every other practice shows up in diligence.',
    links: [
      { name: 'Legal Engineering', href: LEGAL, body: 'The entity map, IP chain of title and approval record are the first things a diligence team checks.' },
      { name: 'AI Automation', href: AI, body: "A measured, tested AI operation is a value story a buyer can verify. An undocumented one is a risk they'll price in." },
      { name: 'RWA Tokenization', href: RWA, body: 'When a transaction involves a token, equity and token rights have to be designed together, or one will undermine the other.' },
    ],
    footer:
      'Ready in the tools buyers expect. Financial models, cap table platforms, and diligence rooms, set up so every number traces back to its source.',
  },
  work: {
    kicker: 'Work',
    headline: "We prepare deals we'd be willing to sit across the table from.",
    items: [
      { tag: 'Capital Formation · AI Automation', title: 'Proofable (formerly NEUS Network)', body: 'A repositioning from the ground up: a new name and brand, new product descriptions, and a rebuilt data room, all pointing to one clear use case. Relaunched as Proofable in September 2026.' },
    ],
  },
}

export const PRACTICES: Practice[] = [legalEngineering, aiAutomation, rwaTokenization, capitalFormation]
