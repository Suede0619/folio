import imageManifest from './images.json'

export type Discipline = 'ai' | 'product' | 'brand' | 'web'

export interface ProjectImage {
  src: string
  w: number
  h: number
}

export interface Project {
  slug: string
  title: string
  discipline: Discipline
  group: string
  /** Display order within a group. Tier 1 projects can also appear on the homepage. */
  tier: 1 | 2 | 3
  hook: string
  problem: string
  solution: string
  role: string
  client?: string
  stack: string[]
  links?: { label: string; url: string }[]
}

export interface DisciplineMeta {
  id: Discipline
  name: string
  path: string
  tagline: string
  intro: string
  groups: string[]
}

export const disciplines: DisciplineMeta[] = [
  {
    id: 'ai',
    name: 'AI & Agent Systems',
    path: '/work/ai',
    tagline: 'A production fleet of autonomous agents — and 30+ live products it shipped.',
    intro:
      'I run an AI consulting practice on one thesis: accelerate humans, never replace them. Behind it sits a fleet of eight autonomous agents (OpenClaw on dedicated hardware, orchestrated by a primary agent, Sedim3nt) that I architect, direct, and operate — plus hands-on builds of my own. Everything here is shipped, documented, and public.',
    groups: [
      'The Fleet',
      'Autonomous Pipelines',
      'AI Products & Research',
      'Reference & Knowledge',
      'AI Characters',
    ],
  },
  {
    id: 'product',
    name: 'Product & UX Design',
    path: '/work/product',
    tagline: 'From user research to 65-screen design systems to shipped iOS apps.',
    intro:
      'Product design that starts with the actual problem — smart-contract mechanics, executive logistics, contemplative practice — and ends in interfaces people can use. Research, flows, high-fidelity UI, prototypes, and the front-end code to make them real.',
    groups: ['Apps & Platforms', 'Web3 Product Design', 'Design Tools'],
  },
  {
    id: 'brand',
    name: 'Brand & Identity',
    path: '/work/brand',
    tagline: 'Identities with a point of view — from DAOs to Main Street.',
    intro:
      'Twenty-five years of logos, identity systems, and campaign graphics across every kind of client — plus full brand stewardship for one of Web3’s best-known collectives. Strategy first, then craft.',
    groups: ['Brand Systems', 'Identity & Illustration', 'Event & Community'],
  },
  {
    id: 'web',
    name: 'Web Engineering',
    path: '/work/web',
    tagline: 'Responsive, production websites — WordPress to Astro to React.',
    intro:
      'Full site builds where design and code are the same job: information architecture, visual design, and hand-written front-end shipped to production. WordPress and PHP when it fits, modern frameworks when it counts.',
    groups: ['Client Builds', 'Nrvana Properties'],
  },
]

const P = (p: Project) => p

export const projects: Project[] = [
  // ============================================================
  // PRODUCT & UX DESIGN
  // ============================================================
  P({
    slug: 'rumi',
    title: 'The Rumi App',
    discipline: 'product',
    group: 'Apps & Platforms',
    tier: 1,
    hook: 'A sanctuary, not a feed — Rumi as a living teacher.',
    problem:
      'The complete works of the 13th-century mystic Rumi — 25,000 verses of the Masnavi — existed as scholarship, not as practice. Thrshld Inc. needed a native iOS experience with real reverence for the Sufi tradition: depth without overwhelm, wisdom without dogma, and none of the engagement-bait mechanics of a feed.',
    solution:
      'As co-founder and Chief Design Officer I designed the full brand and design system — illuminated-manuscript motifs, contemplative type and color — and translated it directly into the iOS UI: daily verse card, poetry/prose toggle, guided journeys, contemplation space. I also produced the investor pitch deck end to end and ran product management for the founding team, using Claude Code to track sprints and synthesize beta feedback into the roadmap. Shipped to private TestFlight beta.',
    role: 'Chief Design Officer, Co-Founder · Brand, UX/UI, PM',
    client: 'Thrshld Inc.',
    stack: ['Figma', 'iOS design system', 'Pitch deck', 'Claude Code (PM)'],
  }),
  P({
    slug: 'hats-signer-gate',
    title: 'Hats Signer Gate',
    discipline: 'product',
    group: 'Web3 Product Design',
    tier: 1,
    hook: '65 screens that make a smart contract feel simple.',
    problem:
      'Hats Protocol’s Signer Gate contract lets DAOs control multisig signing rights on-chain — powerful, but its setup, configuration, and claiming flows lived at raw contract level, unusable for the governance facilitators who needed them most.',
    solution:
      'I researched the smart-contract mechanics directly, mapped every method and interaction into user journeys, and designed 65 high-fidelity screens that turn contract calls into a guided, human-readable flow. An interactive Figma prototype enabled real-time user testing, and I fine-tuned the visual system inside the React/Chakra UI implementation itself.',
    role: 'UX/UI Designer · Research, Prototyping, Front-End Collaboration',
    client: 'Hats Protocol (onchain roles)',
    stack: ['Figma', 'React', 'Chakra UI'],
    links: [{ label: 'Interactive prototype', url: 'https://tinyurl.com/yc8k94yc' }],
  }),
  P({
    slug: 'design-system-atlas',
    title: 'Design System Atlas',
    discipline: 'product',
    group: 'Design Tools',
    tier: 1,
    hook: '40 world-class design systems, made comparable — and machine-readable.',
    problem:
      'Design references are screenshots from forty different websites — you can admire Stripe or Teenage Engineering, but you can’t compare them, and you certainly can’t hand one to an AI coding agent as working tokens.',
    solution:
      'I built a living atlas that distills 40 award-winning design systems into comparable token sets and re-skins one identical mock site live, so any two systems can be judged apples-to-apples. Every system exports as a downloadable “atomic kit” — tokens.json, Tailwind config, component atoms, and AGENTS.md instructions — ready to hand straight to a coding agent. Cmd-K palette, keyboard-driven browsing, zero dependencies.',
    role: 'Designer & Developer',
    stack: ['HTML/CSS/JS (no build step)', 'W3C design tokens', 'AI-agent kits'],
    links: [
      { label: 'Live — atomic.nrvana.com', url: 'https://atomic.nrvana.com' },
      { label: 'GitHub', url: 'https://github.com/Suede0619/design-system' },
    ],
  }),
  P({
    slug: 'groundwork',
    title: 'Groundwork Control Center',
    discipline: 'product',
    group: 'Apps & Platforms',
    tier: 1,
    hook: 'Real-time executive security ops, designed and coded into Angular.',
    problem:
      'Corporate security teams using Savoya’s executive ground-transportation platform had no way to monitor their people in real time, and new reservation workflows had to land inside a live Angular application with an established design language.',
    solution:
      'I designed a map-based Control Center and 15 supporting screens through 16 rounds of stakeholder revision, then wrote the production front-end myself in Pug and Stylus inside the existing Angular app — reusing the responsive flexbox system I had originally authored, and delivering a style guide so backend developers could stay on spec.',
    role: 'UI Designer & Front-End Developer (4-person dev team)',
    client: 'Savoya — executive ground transportation',
    stack: ['Sketch', 'Angular', 'Pug', 'Stylus', 'MapBox', 'PivotalTracker'],
  }),
  P({
    slug: 'collab-land',
    title: 'Collab.Land Token Gate',
    discipline: 'product',
    group: 'Web3 Product Design',
    tier: 2,
    hook: 'A wallet check that feels like a game console.',
    problem:
      'Collab.Land needed a demo dapp that checks a user’s wallet for tokens and grants access — a dry, technical handshake that had to feel like a branded, memorable moment instead.',
    solution:
      'Working directly with the dev team on technical requirements, I designed an immersive token-gating journey around the platform’s iconic flying mascot — vector structures, futuristic aesthetics, console-style inputs — then tuned styles, spacing, and layout inside the React/Tailwind implementation.',
    role: 'UI Designer · React Collaboration',
    client: 'Collab.Land — token-gating platform',
    stack: ['Figma', 'React', 'Tailwind', 'Illustrator'],
    links: [
      { label: 'Live demo', url: 'https://collabland-tokengate-react-context.vercel.app' },
    ],
  }),
  P({
    slug: 'threshr',
    title: 'Threshr',
    discipline: 'product',
    group: 'Web3 Product Design',
    tier: 2,
    hook: 'A solarpunk landing page for an NFT data startup.',
    problem:
      'Threshr, an NFT utility-data aggregator, needed a B2B landing page that could carry business development, early-access signups, and market segmentation — while standing out in a sea of identical Web3 gradients.',
    solution:
      'I designed the app and B2B landing UI around a futuristic, utopian world built from AI-generated artwork and solarpunk page elements, and collaborated on copy that speaks to a business audience rather than crypto Twitter. Distinctive atmosphere, working funnel.',
    role: 'UI Designer · User Research, Typography',
    client: 'Threshr — NFT utility data platform',
    stack: ['Figma', 'Midjourney', 'Photoshop', 'Illustrator'],
  }),
  P({
    slug: 'pocket-arbitrage',
    title: 'Pocket Arbitrage Dashboard',
    discipline: 'product',
    group: 'Web3 Product Design',
    tier: 2,
    hook: 'DeFi complexity, organized into one legible dashboard.',
    problem:
      'A DeFi arbitrage product needed bridge-and-swap, market data, TVL distribution, price comparisons, and liquidity-pool metrics in a single interface — dense financial data that usually collapses into noise.',
    solution:
      'UX research and UI design for the full dashboard: a bridge-and-swap module, POKT cumulative market data, liquidity TVL distribution, price-comparison charts, and pool metrics, each given a clear visual hierarchy so a trader can read state at a glance.',
    role: 'UX Researcher & UI Designer',
    client: 'Pocket Network ecosystem',
    stack: ['Figma', 'Data visualization'],
  }),
  P({
    slug: 'filmfunds',
    title: 'FilmFunds',
    discipline: 'product',
    group: 'Apps & Platforms',
    tier: 2,
    hook: 'A social platform where filmmakers, actors, and fans each get their own experience.',
    problem:
      'An independent-film startup needed a social platform serving three very different audiences at once — filmmakers and actors expecting sophistication, fans expecting fun — with one codebase and one brand.',
    solution:
      'I ran user research, built segmentation and personas, and devised the gamification strategy, then designed distinct interaction models per segment — clean and editorial for industry, playful for fans — created the iconography and page systems, and wrote the responsive front-end in agile cycles alongside the PHP backend team.',
    role: 'UX/UI Designer & Front-End Developer',
    client: 'FilmFunds — film industry social platform',
    stack: ['Photoshop', 'Illustrator', 'HTML/CSS', 'PHP', 'GitHub'],
  }),

  // ============================================================
  // BRAND & IDENTITY
  // ============================================================
  P({
    slug: 'raidguild',
    title: 'RaidGuild',
    discipline: 'brand',
    group: 'Brand Systems',
    tier: 1,
    hook: 'Brand steward for Web3’s mercenary guild.',
    problem:
      'RaidGuild — a DAO of battle-tested Web3 builders who win work on reputation, not résumés — needed a brand that carries genuine fantasy-guild energy (raids, quests, earning your seat) across a marketing site and a recruitment funnel without ever tipping into gimmick.',
    solution:
      'I built the identity, type, iconography, and illustrated guild-warrior artwork from the ground up, published the system as a public reference at brand.raidguild.org, and designed then shipped two live production sites — the main site (services, member directory, completed quests, client bar) and the cohort funnel (“Forge Your Path. Earn Your Seat.”) — designed in Figma, vibe-coded into React with Claude Code, and maintained as the guild’s ongoing brand steward.',
    role: 'Brand Steward · Identity, Design System, UI, Front-End',
    client: 'RaidGuild — Web3 design & dev collective',
    stack: ['Figma', 'React', 'Claude Code', 'Illustration'],
    links: [
      { label: 'raidguild.org', url: 'https://www.raidguild.org/' },
      { label: 'Cohort funnel', url: 'https://www.raidguild.org/join' },
      { label: 'brand.raidguild.org', url: 'https://www.brand.raidguild.org/' },
    ],
  }),
  P({
    slug: 'logos-brands',
    title: 'Logos & Brands',
    discipline: 'brand',
    group: 'Identity & Illustration',
    tier: 1,
    hook: 'Two decades of identities, from catering companies to financial firms.',
    problem:
      'Twenty-plus businesses across food, photography, construction, hospitality, jewelry, and finance — each needing a mark that positions them precisely for their customers, not a template with their name swapped in.',
    solution:
      'For each client: business-strategy review, customer research, positioning, art direction, type and palette, logo design with layout variations, and a usable marketing toolkit. Clients range from Vitreous Partners and CVREPS (full corporate identity documents) to North Tahoe Catering, Riverside Inn & Cabins, Keystone Hardwood Floors, and dozens more.',
    role: 'Brand Designer · Strategy through Production',
    stack: ['Illustrator', 'Photoshop', 'Identity systems'],
  }),
  P({
    slug: 'delegate-match',
    title: 'Delegate Match',
    discipline: 'brand',
    group: 'Brand Systems',
    tier: 2,
    hook: 'Governance matchmaking, memes included.',
    problem:
      'Optimism governance suffers from delegation apathy: token holders don’t know which delegate shares their values, so voting power sits idle. Delegate Match needed a brand and UI that make governance feel approachable — even fun.',
    solution:
      'Built with RaidGuild: full brand identity, logo, and website UI for a Farcaster Frame survey that matches users to Optimism delegates based on their values and priorities — plus governance-themed meme graphics to give the project native social reach.',
    role: 'Brand & UI Designer',
    client: 'Delegate Match × RaidGuild',
    stack: ['Figma', 'Illustration', 'Farcaster Frames'],
  }),
  P({
    slug: '3d-poaps',
    title: '3D POAPs, Logos & Hype',
    discipline: 'brand',
    group: 'Identity & Illustration',
    tier: 2,
    hook: 'Digital mementos and brand artifacts for the Web3 era.',
    problem:
      'Web3 communities run on visual culture — event badges, drops, and hype graphics that have to feel collectible, not disposable.',
    solution:
      'A body of work spanning animated 3D POAP models, logo and brand marks, and graphic compositions for events and promotion — modeled in Blender, composed across Figma, Illustrator, Photoshop, and Midjourney.',
    role: 'Designer & 3D Artist',
    stack: ['Blender', 'Figma', 'Illustrator', 'Midjourney'],
  }),
  P({
    slug: 'skungkwurks',
    title: 'Skŭngkwûrks',
    discipline: 'brand',
    group: 'Identity & Illustration',
    tier: 2,
    hook: 'A skunkworks brand with actual teeth.',
    problem:
      'A RaidGuild skunkworks initiative needed an identity as irreverent as its name — recognizable at banner scale, with illustration that couldn’t have come from a stock library.',
    solution:
      'Brand identity, AI-assisted illustration, and banner design created in collaboration with RaidGuild — a mascot-driven system with the guild’s hand-crafted-meets-AI production style.',
    role: 'Brand Designer & Illustrator',
    client: 'Skŭngkwûrks × RaidGuild',
    stack: ['Illustrator', 'Midjourney', 'Photoshop'],
  }),
  P({
    slug: 'pokt-network',
    title: 'POKT Network',
    discipline: 'brand',
    group: 'Event & Community',
    tier: 2,
    hook: 'Making decentralized infrastructure legible — and worth showing up for.',
    problem:
      'POKT Network’s story — decentralized API infrastructure and the major “Shannon” protocol upgrade — is deeply technical, and its community events needed collateral that could carry that story to a mixed audience.',
    solution:
      'Event invite and POAP design for “DePIN Drinks” (featuring POKT co-founder Mike O’Rourke), plus information graphics: a decentralized-APIs architecture diagram and the Shannon upgrade timeline and feature graphics.',
    role: 'Graphic & Information Designer',
    client: 'POKT Network',
    stack: ['Illustrator', 'Information design', 'POAP'],
  }),
  P({
    slug: 'metacamp',
    title: 'MetaCamp × ETHDenver',
    discipline: 'brand',
    group: 'Event & Community',
    tier: 3,
    hook: 'A pura-vida invite for a crypto retreat.',
    problem:
      'MetaCamp needed an invite card for its ETHDenver presence that could sell a tropical co-living cohort in a single glance.',
    solution:
      'A “Pura Vida” themed invite card with QR onboarding to join the next MetaCamp cohort — tropical art direction that stands out in a conference-floor sea of dark-mode branding.',
    role: 'Graphic Designer',
    client: 'MetaCamp',
    stack: ['Illustrator', 'Photoshop'],
  }),
  P({
    slug: 'crypto-mondays',
    title: 'Crypto Mondays Asheville',
    discipline: 'brand',
    group: 'Event & Community',
    tier: 3,
    hook: 'A weekly meetup, given a face.',
    problem:
      'A recurring blockchain meetup in Asheville needed flyer design strong enough to build weekly attendance habit — “Connect, Learn, Build, Thrive.”',
    solution:
      'Event flyer system for Crypto Mondays with bold, repeatable art direction that works across print and social.',
    role: 'Graphic Designer',
    client: 'Crypto Mondays — Asheville, NC',
    stack: ['Illustrator', 'Photoshop'],
  }),

  // ============================================================
  // WEB ENGINEERING
  // ============================================================
  P({
    slug: 'tergar',
    title: 'Tergar Retreats',
    discipline: 'web',
    group: 'Client Builds',
    tier: 1,
    hook: 'A capital campaign for a thousand-year lineage.',
    problem:
      'Tergar Retreats is building the Samadhi Retreat Center on 70 forested acres in Portugal — anchored by a traditional Three-Year Retreat and a landmark neuroscience research partnership. Going public with the capital campaign required a full digital and print system serving four distinct audiences: retreatants, retreat applicants, donors, and the global Tergar community.',
    solution:
      'I led discovery and information architecture, then designed and built the WordPress site from wireframe to responsive production theme — including the donation flow and a campaign microsite nested within. I designed the full donor pitch deck (narrative, ecosystem infographic, gift-impact graphics, architectural renders) and the complete campaign collateral suite — case for support, gift pyramid, naming package — delivered as editable files ahead of the quiet-phase fundraising push.',
    role: 'Web Developer / Technical Lead · UX/UI & Brand Designer',
    client: 'Tergar Retreats — global meditation community of Yongey Mingyur Rinpoche',
    stack: ['WordPress (Enfold)', 'Figma', 'Claude Code', 'Information design'],
  }),
  P({
    slug: 'nrvana-ai',
    title: 'Nrvana AI',
    discipline: 'web',
    group: 'Nrvana Properties',
    tier: 1,
    hook: 'The consultancy site that is its own proof of craft.',
    problem:
      'An AI consulting practice built on “accelerate humans, never replace them” needed a marketing site whose own design discipline demonstrates the offer — with a priced service ladder a small business can actually reason about.',
    solution:
      'Built on Astro 5 + Tailwind 4 + MDX with a bespoke brand system — Playfair display over Inter, off-white and forest green with a Rivian-green accent — laying out the full ladder from a $450 Acceleration Snapshot through sprints, governance setup, and retainers, plus a memos section for published thinking. Production on Vercel with preview deploys per PR.',
    role: 'Designer & Developer · Founder',
    client: 'Nrvana AI (own practice)',
    stack: ['Astro 5', 'Tailwind 4', 'MDX', 'Vercel'],
    links: [{ label: 'ai.nrvana.com', url: 'https://ai.nrvana.com' }],
  }),
  P({
    slug: 'literacypro',
    title: 'LiteracyPro Systems',
    discipline: 'web',
    group: 'Client Builds',
    tier: 2,
    hook: '30 pages that sell software with an emotional core.',
    problem:
      'A Boulder ed-tech startup selling agency-management software (LACES serves 900+ adult-education agencies) needed a marketing site that could move both procurement committees and the service workers behind them.',
    solution:
      'Full build: information architecture and flowcharting, wireframes and prototypes, image curation and visual design, 30 page layouts, server setup, WordPress install and customization, and responsive CSS across desktop, tablet, and mobile — orderly enough for agencies, warm enough to tug at the mission.',
    role: 'Designer & WordPress Developer',
    client: 'LiteracyPro Systems — adult literacy software',
    stack: ['WordPress', 'PHP', 'Photoshop', 'Illustrator'],
  }),
  P({
    slug: 'savoya',
    title: 'Savoya SEO Engine',
    discipline: 'web',
    group: 'Client Builds',
    tier: 2,
    hook: '14,000 lines of XML became 416 SEO pages — automatically.',
    problem:
      'Savoya needed its public site to rank for every city and airport it serves — 416 service areas — but hand-building and maintaining those pages was impossible, and the data lived in the ops team’s Angular app database.',
    solution:
      'I devised an automation strategy using WordPress custom post types and imports: cleaned and formatted the XML, declared the post types in PHP, wrote a custom accordion-generation plugin, and wired WP All Import so a single re-run regenerates all 416 pages plus a three-tier country/state accordion search and smart search by city or airport code whenever the data changes.',
    role: 'WordPress Developer · Automation Architecture',
    client: 'Savoya — executive ground transportation',
    stack: ['WordPress', 'PHP', 'Custom post types', 'XML imports', 'Ajax Search Pro'],
  }),
  P({
    slug: 'vitreous-partners',
    title: 'Vitreous Partners',
    discipline: 'web',
    group: 'Client Builds',
    tier: 2,
    hook: 'A bilingual financial brand with a free gift: clarity.',
    problem:
      'A financial-services firm serving high-net-worth clients needed brand, bilingual website, and a free asset-allocation tool generous enough to open relationships — conservative and orderly without being lifeless.',
    solution:
      'Corporate identity document, responsive Bootstrap site with bilingual pages, and the ClearChoice asset-allocation tool: a guided questionnaire with a risk-tolerance slider that outputs a personalized investment plan and interactive allocation pie chart — UI designed by me, front end built in jQuery against a Java backend.',
    role: 'Brand Designer, UI Designer & Front-End Developer',
    client: 'Vitreous Partners — financial services',
    stack: ['Bootstrap', 'jQuery', 'PHP', 'Brand identity'],
  }),
  P({
    slug: 'studio-ai',
    title: 'Nrvana Studio',
    discipline: 'web',
    group: 'Nrvana Properties',
    tier: 2,
    hook: 'AI-augmented design services — with artists protected by design.',
    problem:
      'Digital artists are the people most threatened by generative AI — and the ones a design consultancy most needs to serve honestly. The studio arm needed its own site, visually distinct from Nrvana AI, with a dedicated artist path.',
    solution:
      'An ivory-and-noir editorial system — EB Garamond display, Ferrari-red accent, sharp corners, square uppercase buttons — carrying a priced ladder (Design Snapshot, Visual Cortex, Brand Sprint, Pitch Deck Sprint) plus an artist-specific track (Artist Style Snapshot, Artist Cortex). Astro 5 + Tailwind 4 + MDX on Vercel.',
    role: 'Designer & Developer · Founder',
    client: 'Nrvana Studio (own practice)',
    stack: ['Astro 5', 'Tailwind 4', 'MDX', 'Vercel'],
    links: [{ label: 'studio.nrvana.com', url: 'https://studio.nrvana.com' }],
  }),
  P({
    slug: 'cryptolumenati',
    title: 'cryptoLumenati',
    discipline: 'web',
    group: 'Client Builds',
    tier: 2,
    hook: 'A web home for guerrilla projection artists.',
    problem:
      'A collective projecting enormous, poignant images onto buildings to spotlight digital art and social issues needed a site that organizes seven working teams, documents real actions, and recruits DAO-curious creatives.',
    solution:
      'A dependency-free static site on a custom domain: seven-team architecture navigated from a single page, photo masonry galleries built from real projection documentation (including InfoComm Las Vegas), partner integrations, and the DAOist Jamboree event — no framework, no build step, loads instantly.',
    role: 'Designer & Developer',
    client: 'cryptoLumenati — projection art collective',
    stack: ['HTML/CSS', 'GitHub Pages', 'Custom domain'],
    links: [{ label: 'GitHub', url: 'https://github.com/Suede0619/cryptolumenti' }],
  }),
  P({
    slug: 'nrvana-site',
    title: 'Nrvana Site (v1)',
    discipline: 'web',
    group: 'Nrvana Properties',
    tier: 3,
    hook: 'The first digital home of the Nrvana brand.',
    problem:
      'The Nrvana brand needed a web presence before the current Astro-based properties existed.',
    solution:
      'A Next.js + Tailwind portfolio site deployed to Vercel — the predecessor that the current Nrvana AI and Nrvana Studio sites evolved from, kept as a record of the brand’s trajectory.',
    role: 'Designer & Developer',
    stack: ['Next.js', 'Tailwind', 'Vercel'],
    links: [{ label: 'GitHub', url: 'https://github.com/Suede0619/nrvana-site' }],
  }),
  P({
    slug: 'nrvana-literature',
    title: 'Nrvana Literature',
    discipline: 'web',
    group: 'Nrvana Properties',
    tier: 3,
    hook: 'Poetry and stories for our place and time.',
    problem:
      'The Nrvana umbrella needed a non-commercial literary outlet alongside its consulting properties.',
    solution:
      'A Next.js scaffold for the publishing arm of the Nrvana brand — early-stage, ready for content and design layers.',
    role: 'Developer',
    stack: ['Next.js', 'TypeScript'],
    links: [{ label: 'GitHub', url: 'https://github.com/Suede0619/lit-nrvana' }],
  }),

  // ============================================================
  // AI & AGENT SYSTEMS — The Fleet
  // ============================================================
  P({
    slug: 'spirittree',
    title: 'SpiritTree',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 1,
    hook: 'The front door to an eight-agent production fleet.',
    problem:
      'Thirty-plus shipped products from a network of autonomous agents is an incoherent pile of URLs without a hub that names the agents, states the mission, and ties the ecosystem into one story.',
    solution:
      'A single-page scroll experience introducing the operation — public-benefit tools at the intersection of AI automation, worker displacement, and mutual aid — showcasing the live fleet by name and role (Sedim3nt, Riptid3, Granit3, Glaci3r, Tid3pool) with a portfolio grid linking every shipped property, under a custom sapphire/amethyst/burgundy dark brand.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Vite + React', 'Tailwind', 'Framer Motion'],
    links: [
      { label: 'spirittree.dev', url: 'https://spirittree.dev' },
      { label: 'GitHub', url: 'https://github.com/sedim3nt/spirittree-site' },
    ],
  }),
  P({
    slug: 'agent-vitals',
    title: 'Agent Vitals',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 1,
    hook: 'Mission control for a live agent fleet.',
    problem:
      'Running eight-plus autonomous agents in production is a black box without monitoring: which agents are online, what tasks are running, what it all costs in tokens.',
    solution:
      'A real-time operational dashboard pulling live data from the OpenClaw gateway — status cards per agent, token and throughput sparklines, a cron table for scheduled tasks, and an auto-generated plain-English health summary (“all agents healthy, one cron overdue”), with a 30-second cache so the dashboard stays responsive without hammering the API. Shipped as a paid tier of the AgentOrchard ecosystem.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'Recharts', 'Framer Motion', 'OpenClaw Gateway'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/agent-vitals' }],
  }),
  P({
    slug: 'spore',
    title: 'Spore',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 1,
    hook: 'The fleet’s entire playbook, open-sourced under MIT.',
    problem:
      'Agent configurations are commoditizing fast. Hoarding them fights the tide; the durable value is the operational knowledge of keeping agents reliable in production.',
    solution:
      'Spore open-sources the actual configuration library running the SpiritTree fleet: 14 complete agent personas with full system prompts, 15 plug-and-play skill modules, 20 deployable packages, and 14 setup guides — organized into composable layers, installable via CLI (npx @spirittree/spore) or copied as plain Markdown. Framework-agnostic, zero lock-in; the paid AgentOrchard tier sells orchestration and hosting on top.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Markdown config library', 'CLI (@spirittree/spore)', 'MIT'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/spore' }],
  }),
  P({
    slug: 'agentorchard',
    title: 'AgentOrchard',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 2,
    hook: 'Selling what running a real fleet teaches you.',
    problem:
      'Operational knowledge from a production agent fleet — configs, skill templates, orchestration patterns — was being given away as documentation instead of packaged as product.',
    solution:
      'A Next.js storefront with a Supabase-backed catalog, pricing, and auth — the commercial arm of the SpiritTree operation, referencing companion paid tiers (Agent Vitals, managed hosting) directly from the store. Replaced an earlier static marketplace prototype, carrying its content structure forward into a production app.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'Supabase', 'Tailwind'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/agentorchard' }],
  }),
  P({
    slug: 'agentic-diagnostic',
    title: 'Agentic Diagnostic',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 2,
    hook: 'Is your agent setup actually working, or does it just look like it is?',
    problem:
      'Teams adopting AI agents in 2026 rarely know whether their setup is sound — and vendors have no qualified way to meet them at their actual gap.',
    solution:
      'A multi-step diagnostic quiz covering infrastructure, workflows, and outcomes, with an AI analysis layer that produces a personalized readiness report — radar-and-bar-chart scores across orchestration, memory, tooling, and monitoring, plus concrete recommendations. Doubles as a qualified-lead funnel into AgentOrchard’s products.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter (Vercel AI SDK)', 'Recharts', 'Framer Motion'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/agentic-diagnostic' }],
  }),
  P({
    slug: 'agent-blueprint',
    title: 'Agent Blueprint',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 2,
    hook: 'Architecture before implementation.',
    problem:
      'Multi-agent builds usually start with code and end in tangles — the “how do I even architect this” question gets skipped.',
    solution:
      'An interactive planning tool for agent architectures: a structured, scroll-driven framework for reasoning through agent roles, communication patterns, tool access, and orchestration before a line of implementation is written — plus the B3dRock config layer with its own validation tooling.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'Tailwind', 'Vercel'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/agent-blueprint' }],
  }),
  P({
    slug: 'agent-wallet',
    title: 'Agent Wallet',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 2,
    hook: 'How much spending authority do you give an autonomous agent?',
    problem:
      'The agent economy has an unsolved question: agents need budgets and transaction ability, but handing an AI the keys outright is untenable.',
    solution:
      'A working prototype dashboard for per-agent smart wallets built on production Web3 primitives (RainbowKit, wagmi, viem): fleet-wide balance and daily-spend overview, per-agent spend-limit progress bars, live status, and on-chain transaction history — treasury management for agents framed as an operational discipline.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'RainbowKit', 'wagmi/viem', 'Recharts'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/agent-wallet' }],
  }),
  P({
    slug: 'claude-remote',
    title: 'Claude Remote',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 2,
    hook: 'Claude Code on the Mac Mini, operated from a phone.',
    problem:
      'A fleet operator isn’t always at the desk — but the agents, and Claude Code, live on a Mac Mini at home.',
    solution:
      'A self-installing bridge with two paths: a private Telegram bot forwarding to a live claude session with list/resume/fork commands, and a documented SSH + Tailscale + tmux path for a real terminal on the phone. The install runs by opening the repo in Claude Code itself — it reads its own docs, provisions the launchd service, and smoke-tests the result in about five minutes.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Python', 'Telegram Bot API', 'launchd', 'Tailscale'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/claude-remote' }],
  }),
  P({
    slug: 'agent-memory-sprint',
    title: 'Agent Memory Sprint',
    discipline: 'ai',
    group: 'The Fleet',
    tier: 3,
    hook: 'One shared memory for all your AI tools — as a fixed-price product.',
    problem:
      'People re-explain their context to Claude, ChatGPT, and Cursor separately, every day, forever.',
    solution:
      'A productized done-for-you engagement — fixed $750 pilot scope, not open-ended consulting — connecting a client’s scattered AI tools to one shared memory system, sold through a zero-dependency static page.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Static HTML/CSS', 'GitHub Pages'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/agent-memory-sprint' }],
  }),

  // ============================================================
  // AI & AGENT SYSTEMS — Autonomous Pipelines
  // ============================================================
  P({
    slug: 'cmprssn-signal',
    title: 'CMPRSSN Signal',
    discipline: 'ai',
    group: 'Autonomous Pipelines',
    tier: 1,
    hook: '100 sources, scored and routed, four times a day, for $0 in inference.',
    problem:
      'Tracking what a hundred thought leaders across X, Bluesky, and RSS are actually saying is a full-time job — and API-metered LLM scoring makes automated curation expensive.',
    solution:
      'A retargetable signal bot: two-stage scoring (quantitative engagement gate, then Claude-CLI qualitative scoring against a custom rubric), SQLite dedup, Telegram publishing into five themed topics, and an admin digest after every run — running unattended on launchd with zero marginal inference cost. Every component (sources, rubric, LLM, publisher, cadence, storage) is a documented swap point, so the same harness can be retargeted to any domain by editing a CSV and a prompt file.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Python', 'Claude CLI', 'X API v2', 'Bluesky/AT Protocol', 'RSS', 'SQLite'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/cmprssn-signal' }],
  }),
  P({
    slug: 'telegram-knowledge-graph',
    title: 'Telegram Knowledge Graph',
    discipline: 'ai',
    group: 'Autonomous Pipelines',
    tier: 1,
    hook: 'A community’s chat history, rebuilt nightly into a citable knowledge site.',
    problem:
      'Telegram communities generate real collective intelligence that scrolls away forever — thousands of messages of evolving consensus with no memory.',
    solution:
      'A self-hostable agent that reads every message, classifies each one with Claude Haiku, clusters thousands of raw topics into ~50 durable concepts with a one-shot Sonnet pass, and publishes versioned concept pages — with causal versioning so superseded ideas keep their lineage — through Quartz 4 behind HMAC-cookie auth on Cloudflare Pages. Runs nightly, unattended, at $0 marginal inference cost, with a live reference deployment in production.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Python', 'Telethon', 'Claude CLI (Haiku + Sonnet)', 'Quartz 4', 'Cloudflare Pages'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/telegram-knowledge-graph' }],
  }),
  P({
    slug: 'signal-intelligence',
    title: 'Signal Intelligence Dashboard',
    discipline: 'ai',
    group: 'Autonomous Pipelines',
    tier: 2,
    hook: 'YouTube’s best thinkers, distilled into a daily dashboard.',
    problem:
      'The sharpest AI/tech/finance analysis increasingly ships as hour-long videos — unsearchable, unskimmable, and scattered across dozens of channels.',
    solution:
      'A full content-intelligence pipeline: RSS discovery, yt-dlp transcript pulls, AI summarization into structured JSON, cross-source narrative synthesis, and a seven-view static dashboard (Today, Signal Map, Creators, Topics, Videos, Sources, Ops). GitHub Actions regenerates everything nightly and deploys to Vercel automatically; without an LLM key it still runs end-to-end on heuristic summaries.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['React + Vite', 'yt-dlp', 'OpenAI', 'SQLite', 'GitHub Actions'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/signal' }],
  }),
  P({
    slug: 'trading-research-agent',
    title: 'Trading Research Agent',
    discipline: 'ai',
    group: 'Autonomous Pipelines',
    tier: 2,
    hook: 'A 12-role analyst debate in a single slash command.',
    problem:
      'Serious stock research means synthesizing technicals, news, sentiment, and fundamentals — then stress-testing the conclusion. Multi-agent frameworks that do this require orchestrators, API keys, and infrastructure.',
    solution:
      'A faithful reimplementation of the TradingAgents framework entirely in Claude Code subagents: /trade-research TICKER runs four parallel analysts, a bull/bear debate, research manager, trader, three-way risk debate, and portfolio manager — producing a structured decision with full reasoning trail and a persistent lesson memory. An optional monitoring layer watches holdings on cron and alerts via email, push, SMS, or macOS banner.',
    role: 'Builder & Developer',
    stack: ['Claude Code subagents', 'Python', 'yfinance', 'cron/launchd'],
    links: [{ label: 'GitHub', url: 'https://github.com/Suede0619/trading-research-agent' }],
  }),
  P({
    slug: 'contact-enrichment',
    title: 'Contact Enrichment Agent',
    discipline: 'ai',
    group: 'Autonomous Pipelines',
    tier: 2,
    hook: 'A raw contact export in, a ranked outreach list out.',
    problem:
      'A contacts CSV is full of latent business — but researching hundreds of people by hand doesn’t happen, and letting an LLM guess produces garbage you can’t trust.',
    solution:
      'A reusable batch-research workflow with a strict, auditable evidence policy: public information only, phone-first matching, source URLs preserved on every merged field, ambiguous rows left blank rather than guessed. An AGENT.md execution contract lets any LLM agent run the inspect → research → merge → score pipeline consistently; client data stays gitignored by design.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Python', 'LLM batch research', 'CLI workflow'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/contact-enrich-agent' }],
  }),

  // ============================================================
  // AI & AGENT SYSTEMS — AI Products & Research
  // ============================================================
  P({
    slug: 'trad3wise',
    title: 'Trad3wise',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 1,
    hook: 'Filings in. Signals out.',
    problem:
      'SEC filings hold the real signal — insider trades, 13F flow, congressional trades, dilution risk — but no human reads them all, and most screeners bury the story in tables.',
    solution:
      'A next-generation financial screener with an AI agent that reads every filing: companies, insiders, politicians, institutions, ETFs, filings, news, watchlists, alerts, and portfolio tracking, all behind a clean data-provider seam so mock data swaps for live feeds without touching the UI. The AI layer runs on the local Claude Code CLI — no API key — and the whole product ships with Cmd-K palette, live ticker strip, dynamic OG images, and full docs.',
    role: 'Builder & Developer',
    stack: ['Next.js 16', 'React 19', 'Tailwind 4', 'SEC EDGAR', 'Claude Code CLI'],
    links: [
      { label: 'Live — trad3wise.vercel.app', url: 'https://trad3wise.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/Suede0619/trad3wise' },
    ],
  }),
  P({
    slug: 'lexstack',
    title: 'LexStack',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'An operating stack for a solo law practice — ethics guardian included.',
    problem:
      'Solo attorneys drown in the business around the law: intake, conflicts, billing, marketing. Generic AI tools can’t be trusted anywhere near legal work without hard guardrails.',
    solution:
      '26 Claude Code subagents across five pillars (Recruit, Manage, Serve, Grow, Govern) with slash-command workflows for the full client lifecycle — /intake, /new-matter, /draft-contract, /invoice — backed by dependency-free Python tools for CRM, timekeeping, and conflict checking. A dedicated ethics-guardian agent enforces mandatory conflict checks, no unauthorized practice, no outcome guarantees; the attorney signs everything.',
    role: 'Builder & Developer',
    stack: ['Claude Code subagents', 'Python (stdlib only)', 'ETHICS.md guardrails'],
    links: [{ label: 'GitHub', url: 'https://github.com/Suede0619/lexstack' }],
  }),
  P({
    slug: 'displacement-index',
    title: 'Displacement Index',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'AI job-displacement risk, scored per occupation.',
    problem:
      'AI-and-jobs coverage is either doom or denial; workers deciding what to do next need per-occupation data, not vibes.',
    solution:
      'A tracker built on a proprietary Displacement Risk Index weighing task repeatability, data availability, AI capability match, adoption velocity, and human-value premium — with fuzzy occupation search, quarterly trend deltas, rising/declining skills per role, and an AI compare tool that analyzes transition feasibility between any two occupations.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'Recharts', 'Fuse.js', 'OpenRouter'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/displacement-index' }],
  }),
  P({
    slug: 'displacement-weather',
    title: 'Displacement Weather',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'Your career, as a weather forecast.',
    problem:
      'Industry-level displacement statistics don’t answer the question people actually have: what happens to *my* job, and when?',
    solution:
      'Enter industry, role, experience, and skills; receive an AI-generated personal forecast — likelihood, timeline, concrete next steps — written to be specific and actionable rather than alarmist, atop a macro dashboard with animated industry trend data.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter', 'Recharts', 'Framer Motion'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/displacement-weather' }],
  }),
  P({
    slug: 'cmprssn-diagnostic',
    title: 'CMPRSSN Field Study',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'A research instrument for how AI compression actually lands on workers.',
    problem:
      'The CMPRSSN Q2 2026 Field Study needed a research-grade instrument measuring AI-driven task automation, role consolidation, and skill devaluation — capturing both the organizational and human sides in one sitting.',
    solution:
      'A 22-question combined instrument (10-question organizational diagnostic + 12-question worker survey) in one continuous flow with an animated phase transition, algorithmic scoring, Recharts visualization, dual Supabase + Airtable storage, and a password-gated aggregate results view for researchers.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'Supabase', 'Airtable', 'Recharts'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/cmprssn-combined' }],
  }),
  P({
    slug: 'safety-net',
    title: 'Safety Net',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'A civic toolkit for workers on the wrong side of automation.',
    problem:
      'Workers displaced by AI face a maze — unemployment benefits, COBRA, WARN Act, retraining programs, organizing rights — with no single tool that turns knowledge into action.',
    solution:
      'A tiered action system from immediate crisis response through long-term structural organizing: a kanban task board, an AI civic advisor grounded in unemployment law and retraining programs (WIOA, TAA, NLRA), an AI letter composer for employers and legislators, plus risk calculators, skill mappers, and a worker-cooperative formation checklist.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter', 'Tailwind'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/safety-net' }],
  }),
  P({
    slug: 'spirittree-dashboards',
    title: 'SpiritTree Dashboards',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'Bloomberg Terminal meets protest art.',
    problem:
      'Data about AI’s effect on work, money, and power mostly reads as neutral charts — accurate, and inert.',
    solution:
      'Ten-plus standalone visualizations, each making an opinionated argument: Thought Clock races frontier models through a human day’s worth of thinking (~248,000 tokens) on a live clock face with fully sourced methodology; Last Worker, Sørn’s Law, Debasement, and Agent Economy translate automation data into visceral visual arguments. Pure client-side, lazy-loaded, no backend.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Vite + React', 'Tailwind', 'Framer Motion'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/spirittree-dashboards' }],
  }),
  P({
    slug: 'narrativedb',
    title: 'NarrativeDB',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'Treat the stories markets tell like data.',
    problem:
      'Analysts and strategists track narratives professionally, but their conviction lives in scattered notes with no structure, no trajectory, and no way to detect their own contradictions.',
    solution:
      'A thinking tool where each narrative is structured data — claim, 1–10 conviction score, evidence, counterarguments, trajectory — with visual conviction bars, fuzzy search, and an AI batch analysis that surfaces patterns, contradictions, and convergence across the whole collection. Everything persists locally in the browser.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter', 'Fuse.js', 'Recharts'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/narrative-db' }],
  }),
  P({
    slug: 'enough-gauge',
    title: 'Enough Gauge',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'A finance tool that asks “how much is enough?”',
    problem:
      'FIRE calculators and net-worth trackers define wealth as “more.” There was no tool for measuring your position against a sufficiency target you define yourself.',
    solution:
      'Enter expenses, savings target, giving goal, and balance; a real-time gauge shows where you stand relative to your own “enough.” The Philosopher — an AI reflection layer grounded in Henry George, Buckminster Fuller, and Buddhist economics — responds to your specific numbers and closes with one reframing question. Fully local-storage; no account.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter', 'localStorage-first'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/enough-gauge' }],
  }),
  P({
    slug: 'clean-slate',
    title: 'Clean Slate',
    discipline: 'ai',
    group: 'AI Products & Research',
    tier: 2,
    hook: 'Recovery tracking without guilt mechanics.',
    problem:
      'Sobriety apps lean on streaks-as-punishment and gamified shame — exactly wrong for people doing recovery work, and careless with deeply sensitive data.',
    solution:
      'Milestone and daily check-in tracking (mood, cravings, journaling) with a 7-day mood sparkline and an AI companion that reflects patterns back in a warm, non-judgmental voice, always ending with one gentle question. Privacy is architectural: localStorage by default, opt-in sync only, and an Explore Mode for trying the app before entering anything real.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'Supabase (opt-in)', 'OpenRouter'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/clean-slate' }],
  }),

  // ============================================================
  // AI & AGENT SYSTEMS — Reference & Knowledge
  // ============================================================
  P({
    slug: 'rootwork',
    title: 'Rootwork',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: '100 medicinal plants — tradition and safety science, side by side.',
    problem:
      'Herbal knowledge online splits into two camps that don’t talk: traditional-use lore with no safety data, and clinical skepticism with no tradition.',
    solution:
      'An ethnobotanical database of 100 plants pairing traditional uses and preparations with contraindications, drug interactions, dosages, and evidence ratings — illustrated with historical botanical artwork (1675–1900) and searchable by name, family, or therapeutic category. The Oracle, an AI Q&A layer, answers only from the site’s own vetted content.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter', 'Tailwind'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/rootwork' }],
  }),
  P({
    slug: 'sacred-compounds',
    title: 'Sacred Compounds',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: 'Harm reduction built on the premise that misinformation is the real danger.',
    problem:
      'People make their own choices about psychoactive substances; what they lack is accurate, safety-first information presented like it matters.',
    solution:
      'An evidence-based reference covering 30+ compounds with pharmacology, dosage ranges, duration, and — surfaced ahead of everything else — contraindications and drug interactions. The Pharmacologist, an AI Q&A layer, always leads with safety, cites clinical research, and never provides sourcing. Dark, serious, adult UI.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter', 'Tailwind'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/sacred-compounds' }],
  }),
  P({
    slug: 'mycomaps',
    title: 'MycoMaps',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: 'The map between mushroom curiosity and mushroom retail.',
    problem:
      'The functional-mushroom industry is booming, but enthusiasts can’t find retailers and beginners can’t safely tell species apart.',
    solution:
      'A directory and education platform: interactive Leaflet retailer map, species directory with cultivation and safety detail, Stripe subscription tiers, and The Mycologist — an AI assistant with hard safety rules (never confirms edibility from text, always leads with dangerous look-alikes, never gives foraging coordinates). Rebuilt from a static prototype into a full production app.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'Supabase', 'Leaflet', 'Stripe', 'OpenRouter'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/shroommaps' }],
  }),
  P({
    slug: 'safespace',
    title: 'SafeSpace',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: 'Every address tells a safety story — and a tenant-rights story.',
    problem:
      'Renters evaluating an address can’t see its health-and-safety history or its landlord’s track record, and the tenant law that protects them is scattered across city, county, state, and federal layers.',
    solution:
      'A property-lookup platform merging community safety reports and landlord reviews at the address level, with a jurisdiction-aware Know Your Rights library, an interactive emergency decision tree, a client-side legal-notice generator (no data leaves the browser), EXIF-stripped photo uploads, and an AI tenant-rights chat grounded in Colorado housing law. Stripe-gated landlord responses fund it.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Vite + React', 'Supabase', 'Stripe', 'OpenAI'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/SafeSpaceLite' }],
  }),
  P({
    slug: 'lost-america',
    title: 'Lost America',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: 'Abandoned places that speak in first person.',
    problem:
      'Ruin photography is everywhere; what’s missing is the memory — what a place was, who walked its floors, what the light looked like.',
    solution:
      'A curated archive of abandoned buildings, ghost towns, and forgotten roads, browsable by city and era — with a Ghost Narrator: AI first-person narration for each location, grounded in sensory detail, wistful without melodrama, closing on what the place is becoming rather than what it was.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'OpenRouter', 'Tailwind'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/lost-america' }],
  }),
  P({
    slug: 'health-records',
    title: 'Health Records',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: 'Medical records that live with the patient, not the portal.',
    problem:
      'Personal medical records end up scattered across hospital portals that patients don’t control and can barely export.',
    solution:
      'A local-first record vault shipped as an Electron desktop app: SQLite-backed storage that never leaves the machine, a request-cadence dashboard for chasing outstanding records, folder-watch intake that auto-archives incoming files, a packet builder that exports a shareable record folder — plus a Pet Health Vault pilot in the same shell.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Electron', 'Node.js', 'SQLite', 'local-first'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/health-records' }],
  }),
  P({
    slug: 'natural',
    title: 'Natural',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: 'A digital garden of 100 medicinal plants.',
    problem:
      'Botanical knowledge is most useful cross-linked — plant to family to preparation method — not trapped in alphabetical lists.',
    solution:
      'A wiki-style reference documenting 100 medicinal plants to a consistent standard — Latin name, habitat, full morphology, medicinal properties, safety — with family and preparation overview pages tying entries together. Built on Quartz for full-text search and organic cross-linking.',
    role: 'Builder & Developer',
    stack: ['Quartz', 'TypeScript', 'Vercel'],
    links: [
      { label: 'Live', url: 'https://natural-neon.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/Suede0619/natural' },
    ],
  }),
  P({
    slug: 'psychedelic',
    title: 'Psychedelic',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: '30 psychedelic medicines, documented like they matter.',
    problem:
      'Psychedelic-assisted therapy is going mainstream faster than reliable reference material about the substances themselves.',
    solution:
      'An educational reference covering 30 psychedelic medicines — chemistry, dosing and duration, subjective effects, set-and-setting guidance, legal status — with cross-cutting pages on classification and therapeutic application. Quartz-powered search and cross-linking, publicly deployed.',
    role: 'Builder & Developer',
    stack: ['Quartz', 'TypeScript', 'Vercel'],
    links: [
      { label: 'Live', url: 'https://psychedelic-beige.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/Suede0619/psychedelic' },
    ],
  }),
  P({
    slug: 'proof-of-care',
    title: 'Proof of Care',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 2,
    hook: 'Putting invisible labor on-chain, permanently.',
    problem:
      'Care work — mentorship, mutual aid, caregiving, emotional support — runs the world and appears on no record anywhere. Financial transactions get permanent infrastructure; care gets nothing.',
    solution:
      'A protocol on the Ethereum Attestation Service: describe care work in plain language, and The Witness (an AI layer) structures it into a formal attestation — category, summary, estimated hours, market value grounded in professional-rate baselines — ready to mint on-chain. No tokens, no speculation; reputation, one attestation at a time, with an impact dashboard across eight care categories.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'EAS SDK', 'RainbowKit/wagmi', 'OpenRouter'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/proof-of-care' }],
  }),
  P({
    slug: 'rootbound',
    title: 'Rootbound',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 3,
    hook: 'A desk-planter storefront that demos itself.',
    problem:
      'A family floral business’s static mirror site needed to become a real e-commerce product for desk planters and propagation stations — demonstrable without live payment credentials.',
    solution:
      'A full Next.js storefront built from a formal PRD — shop, product detail, collections, cart, guides — with Stripe Checkout that degrades gracefully into demo mode when no keys are configured, and a localStorage cart.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['Next.js 15', 'React 19', 'Stripe Checkout'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/postagefloral' }],
  }),
  P({
    slug: 'geolayers',
    title: 'GeoLayers',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 3,
    hook: 'Read any address through its geology.',
    problem:
      'Geologic data exists for every point in America — locked in scientific datasets nobody but geologists can read.',
    solution:
      'Enter an address; GeoLayers geocodes it, pulls live geologic-unit data from the Macrostrat API, and layers in curated “stack stories” narrating what’s actually underfoot — a focused data mashup with Airtable-backed feedback.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['JavaScript', 'Nominatim', 'Macrostrat API', 'OpenStreetMap'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/geolayers-site' }],
  }),
  P({
    slug: 'relational-layers',
    title: 'Relational Layers',
    discipline: 'ai',
    group: 'Reference & Knowledge',
    tier: 3,
    hook: 'One clear decision: deepen, hold, clarify, or step back.',
    problem:
      'Relationship apps try to do everything; people stuck on one relationship decision need a narrow tool, not a platform.',
    solution:
      'A deliberately single-purpose decision-support tool with a four-outcome model, local-only session data, and an Airtable feedback loop for iterating from real usage.',
    role: 'AI Agent Orchestrator — shipped via the Sedim3nt fleet',
    stack: ['JavaScript', 'Airtable', 'local-only data'],
    links: [{ label: 'GitHub', url: 'https://github.com/sedim3nt/relational-layers-site' }],
  }),

  // ============================================================
  // AI & AGENT SYSTEMS — AI Characters
  // ============================================================
  P({
    slug: 'regen-pioneers',
    title: 'Regen Pioneers',
    discipline: 'ai',
    group: 'AI Characters',
    tier: 2,
    hook: 'Seven dead economists, alive in the group chat.',
    problem:
      'Conversations about tokenomics, governance, and sustainability float free of the thinkers who actually solved these problems — Ostrom on commons, George on land value, Meadows on systems.',
    solution:
      'Seven AI character agents on the Eliza framework, each grounded in a real figure’s documented ideas — Donella Meadows, Jacque Fresco, Lewis Mumford, Jane Addams, Buckminster Fuller, Elinor Ostrom, Henry George — with structured bio, lore, domain knowledge, and worldview-consistent dialogue. Meadows answers a tokenomics question with leverage points, not generic advice. Iterated across three repo versions to the current build.',
    role: 'Builder & Developer',
    stack: ['Eliza framework', 'TypeScript', 'Discord/Twitter/Telegram connectors'],
    links: [{ label: 'GitHub', url: 'https://github.com/Suede0619/regen-pioneer-agents' }],
  }),
  P({
    slug: 'landon-ridge',
    title: 'Landon Ridge',
    discipline: 'ai',
    group: 'AI Characters',
    tier: 3,
    hook: 'A mountain-sage persona, scaffolded and ready.',
    problem:
      'Climbing and outdoor-adventure communities respond to personality-driven guides, not generic chatbots.',
    solution:
      'The infrastructure stage of a “mountain sage” AI character on the Eliza framework — connectors, multi-model support, and persistent memory stood up, ready for its custom voice and knowledge base. Included as evidence of range with the same agent-framework fluency as Regen Pioneers.',
    role: 'Builder & Developer',
    stack: ['Eliza framework', 'TypeScript'],
    links: [{ label: 'GitHub', url: 'https://github.com/Suede0619/landon-ridge' }],
  }),
]

const manifest = imageManifest as Record<string, ProjectImage[]>

/**
 * Live deployment URLs, discovered from the SpiritTree hub + repo homepages.
 * The card/detail imagery for these projects is a real screenshot of the site
 * below (not a GitHub social card). Merged ahead of each project's own links.
 */
export const liveUrls: Record<string, string> = {
  'agent-vitals': 'https://vitals.spirittree.dev',
  'agent-wallet': 'https://agentwallet.spirittree.dev',
  'clean-slate': 'https://cleanslate.spirittree.dev',
  'spirittree-dashboards': 'https://dashboards.spirittree.dev',
  'agentic-diagnostic': 'https://diagnostic.spirittree.dev',
  'displacement-weather': 'https://displacement.spirittree.dev',
  'displacement-index': 'https://displacementindex.spirittree.dev',
  'enough-gauge': 'https://enough.spirittree.dev',
  'lost-america': 'https://lostamerica.spirittree.dev',
  mycomaps: 'https://mycomaps.spirittree.dev',
  narrativedb: 'https://narrativedb.spirittree.dev',
  'proof-of-care': 'https://proofofcare.spirittree.dev',
  rootwork: 'https://rootwork.spirittree.dev',
  'sacred-compounds': 'https://sacredcompounds.spirittree.dev',
  safespace: 'https://safespace.spirittree.dev',
  'safety-net': 'https://safetynet.spirittree.dev',
  agentorchard: 'https://agentorchard.dev',
  'agent-blueprint': 'https://blueprint.spirittree.dev',
  'signal-intelligence': 'https://signal.spirittree.dev',
  'cmprssn-diagnostic': 'https://survey.spirittree.dev',
  'health-records': 'https://health.spirittree.dev',
  rootbound: 'https://postagefloral.spirittree.dev',
  'agent-memory-sprint': 'https://sedim3nt.github.io/agent-memory-sprint/',
  spirittree: 'https://spirittree.dev',
  geolayers: 'https://geolayers.spirittree.dev',
  'relational-layers': 'https://relational.spirittree.dev',
  natural: 'https://natural-neon.vercel.app',
  psychedelic: 'https://psychedelic-beige.vercel.app',
  trad3wise: 'https://trad3wise.vercel.app',
  'design-system-atlas': 'https://atomic.nrvana.com',
  'nrvana-ai': 'https://ai.nrvana.com',
  'studio-ai': 'https://studio.nrvana.com',
  'nrvana-site': 'https://nrvana-site.vercel.app',
  cryptolumenati: 'https://cryptolumenati.xyz',
}

export function imagesFor(slug: string): ProjectImage[] {
  return manifest[slug] ?? []
}

/** Effective link list: live deployment first (if any), then the project's own links, deduped by URL. */
export function linksFor(project: Project): { label: string; url: string }[] {
  const out: { label: string; url: string }[] = []
  const seen = new Set<string>()
  const live = liveUrls[project.slug]
  if (live) {
    out.push({ label: 'Visit live site', url: live })
    seen.add(live.replace(/\/$/, ''))
  }
  for (const l of project.links ?? []) {
    if (!seen.has(l.url.replace(/\/$/, ''))) {
      out.push(l)
      seen.add(l.url.replace(/\/$/, ''))
    }
  }
  return out
}

export function projectsByDiscipline(d: Discipline): Project[] {
  return projects.filter((p) => p.discipline === d)
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getDiscipline(id: string): DisciplineMeta | undefined {
  return disciplines.find((d) => d.id === id)
}
