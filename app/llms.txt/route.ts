import { NextResponse } from 'next/server'

const siteUrl = 'https://www.beneficial.technology'

export async function GET() {
  const content = `# Beneficial Technology

> Legal engineering and production AI for regulated private equity portfolios. Fixed-scope governance sprints, embedded engineering pods, portfolio clones and ongoing assurance that take AI systems in healthcare, financial services and enterprise software past general counsel and security review and into production. Founder-led by Tyler Malin. Not a law firm and does not provide legal advice.

## Pages

- [Home](${siteUrl}): Why portfolio AI stalls at "it depends", the signature diagnostic, and the engagement ladder
- [Work with us](${siteUrl}/work-with-us): Engagements and pricing (Stage 1 governance sprint $35,000; Stage 2 production pod $165,000; Stage 3 portfolio clone $95,000; ongoing assurance $30,000/month), IP terms, process and FAQ
- [Executive brief (PDF)](${siteUrl}/beneficial-technology-executive-brief.pdf): Two-page brief for PE operating partners
- [Legal Engineering](${siteUrl}/expertise/legal-engineering): Counsel playbooks turned into data boundaries, approval gates and audit trails the software enforces
- [AI Automation](${siteUrl}/expertise/ai-automation): Pilot to production inside the client's own cloud, with evaluation-gated releases and monitoring
- [RWA Tokenization](${siteUrl}/expertise/rwa-tokenization): Issuance structures where the asset, legal wrapper and on-chain rails are designed together
- [Capital & Exit Readiness](${siteUrl}/expertise/capital-formation): Technical diligence readiness for the AI stack, diligence rooms and term analysis
- [Work](${siteUrl}/work): Systems designed and shipped, including Proofable, Mālama Labs and AgentCorp
- [About](${siteUrl}/about): Founder background, credentials and why the firm exists

## Resources

- [How AI search engines choose what to cite](${siteUrl}/resources/ai-search): Evidence guide to AI search optimization (GEO), with tools and a 90-day plan
- [Asset tokenization, 2018 to 2030](${siteUrl}/resources/tokenization-report): Interactive RWA market report with milestones, on-chain AUM and 2030 projections
- [Repo IP Auditor](${siteUrl}/tools/repo-ip-auditor): Free tool that audits a git repository for IP chain-of-title gaps and copyleft exposure
- [All resources](${siteUrl}/resources): Field guides, reports and tools

## Optional

- [Disclaimer](${siteUrl}/disclaimer): Not a law firm, does not provide legal advice
- [Privacy Policy](${siteUrl}/privacy-policy): Data handling and privacy practices
- [Terms of Service](${siteUrl}/terms-of-service): Terms governing use of the site
- [Book a scoping call](https://cal.com/beneficialtech): 15-minute call
`

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
