export type CaseStudyId = 'solstice' | 'kinetix' | 'aura' | 'meridian';

export interface CaseStudyMetric {
  label: string;
  value: string;
  context: string;
}

export interface CaseStudy {
  id: CaseStudyId;
  index: string;
  title: string;
  client: string;
  category: string;
  year: string;
  location: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  metrics: CaseStudyMetric[];
  deliverables: string[];
  accentHex: string;
  secondaryHex: string;
}

export interface Discipline {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  sprintAllocation: string;
  deliverables: string[];
  featuredOutcome: string;
  conciergePrompt: string;
}

export interface RetainerTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  highlighted?: boolean;
  highlightLabel?: string;
  summary: string;
  idealFor: string;
  inclusions: string[];
  ctaLabel: string;
}

export const STUDIO_METRICS = [
  { value: '14', label: 'Flagships Shipped', detail: '2024–2026' },
  { value: '4.2×', label: 'Avg. Conversion Lift', detail: '90-Day Post-Launch' },
  { value: '2–4 Wks', label: 'Delivery Cadence', detail: 'Fixed-Scope Sprints' },
  { value: 'LDN / TYO', label: 'Dual-Studio Presence', detail: 'GMT & JST Coverage' },
] as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'solstice',
    index: '01',
    title: 'Solstice Architecture',
    client: 'Solstice Architectural Practice',
    category: 'Spatial Web & 3D Direction',
    year: '2026',
    location: 'Zurich · Kyoto',
    headlineMetric: '+168% Private Commission Inquiries in 90 Days',
    summary:
      'An interactive architectural monograph translating monolithic timber and limestone structures into a tactile, light-reactive spatial portfolio.',
    challenge:
      'Solstice’s legacy archive flattened sculptural spaces into static PDFs, failing to convey material daylight studies to international museum and hospitality patrons.',
    approach:
      'We engineered a calibrated editorial grid synchronized with Lenis inertia scrolling, procedural solar-azimuth shading canvases, and a bespoke typographic monograph system.',
    outcome:
      'Average monograph dwell time tripled within the first quarter, directly generating 11 shortlisted cultural and residential commissions across Europe and Japan.',
    metrics: [
      { label: 'Commission Inquiries', value: '+168%', context: 'First 90 days post-launch' },
      { label: 'Avg. Session Dwell', value: '5m 42s', context: 'Up from 1m 48s baseline' },
      { label: 'Lighthouse Performance', value: '99 / 100', context: 'Global edge delivery' },
    ],
    deliverables: [
      'Editorial Art Direction & Identity System',
      'Procedural Daylight Canvas Monograph',
      'Lenis & GSAP Spatial Scroll Choreography',
      'Multilingual Archive Architecture (EN / JP)',
    ],
    accentHex: '#e5c07b',
    secondaryHex: '#9e7425',
  },
  {
    id: 'kinetix',
    index: '02',
    title: 'Kinetix Mobility',
    client: 'Kinetix Electric Vehicles',
    category: 'Flagship Product Launch',
    year: '2026',
    location: 'Munich · London',
    headlineMetric: '12,400 Founder Reservations in 14 Days',
    summary:
      'A high-velocity launch flagship for Kinetix’s Series-01 electric grand tourer, pairing wind-tunnel telemetry aesthetics with instant reservation architecture.',
    challenge:
      'Launching an independent electric performance marque required communicating aerodynamic rigor and range engineering without relying on heavy video files that stall on mobile.',
    approach:
      'We designed a lightweight generative airflow canvas paired with monotonic GSAP typography reveals, real-time range calculators, and a three-step reservation drawer.',
    outcome:
      'The launch flagship sustained 84,000 concurrent reveal visitors with sub-second interactive paint and converted 12,400 refundable founder deposits within two weeks.',
    metrics: [
      { label: 'Founder Reservations', value: '12,400', context: '14-day launch window' },
      { label: 'Reservation Conversion', value: '6.8%', context: 'Qualified configurator sessions' },
      { label: 'First Input Delay', value: '18ms', context: 'Peak reveal traffic' },
    ],
    deliverables: [
      'Launch Narrative & Visual Direction',
      'Generative Aerodynamic Canvas Engine',
      'Interactive Trim & Range Specifier',
      'Edge-Cached Reservation Flow',
    ],
    accentHex: '#8b5cf6',
    secondaryHex: '#c4b5fd',
  },
  {
    id: 'aura',
    index: '03',
    title: 'Aura Fragrance',
    client: 'Maison Aura Paris',
    category: 'Luxury Digital Flagship',
    year: '2025',
    location: 'Paris · Tokyo',
    headlineMetric: '+214% Direct Discovery Set Revenue in 6 Months',
    summary:
      'A sensory digital boutique for an independent haute parfumerie, guiding collectors through olfactory accords via an interactive scent concierge.',
    challenge:
      'Translating rare botanical notes—smoked hinoki, bergamot rind, and mineral amber—into digital commerce without flattening the ritual of an in-boutique consultation.',
    approach:
      'We crafted refractive harmonic canvas artwork for each extract alongside a private AI scent advisor grounded strictly in Maison Aura’s botanical library.',
    outcome:
      'Online discovery set sales more than tripled in two quarters while average order value rose 41% as collectors upgraded to full 100ml flacons.',
    metrics: [
      { label: 'Direct Revenue Lift', value: '+214%', context: '6 months post-relaunch' },
      { label: 'Average Order Value', value: '$285', context: '+41% vs. legacy storefront' },
      { label: 'Concierge Assisted Orders', value: '38%', context: 'Of all checkout completions' },
    ],
    deliverables: [
      'Sensory Brand System & Packaging Typography',
      'Refractive Olfactory Generative Artwork',
      'Bespoke AI Scent Concierge Integration',
      'Headless Luxury Checkout Architecture',
    ],
    accentHex: '#e5c07b',
    secondaryHex: '#8b5cf6',
  },
  {
    id: 'meridian',
    index: '04',
    title: 'Meridian FinTech',
    client: 'Meridian Private Capital',
    category: 'Design System & Institutional Platform',
    year: '2026',
    location: 'London · Singapore',
    headlineMetric: '$1.8B Institutional Mandate Pipeline in Q1',
    summary:
      'A calm, Swiss-disciplined digital flagship and design system built for a cross-border private liquidity and treasury platform.',
    challenge:
      'Meridian needed to command immediate institutional trust among family offices and CFOs while distancing itself from noisy retail crypto and neo-bank clichés.',
    approach:
      'We established a strict tabular typography grammar, monochrome obsidian and champagne elevation layers, and interactive yield topography canvases.',
    outcome:
      'Institutional demo requests doubled within 60 days, contributing to $1.8B in qualified treasury mandate discussions across London and Singapore.',
    metrics: [
      { label: 'Qualified Mandate Pipeline', value: '$1.8B', context: 'Q1 institutional inbound' },
      { label: 'Enterprise Demo Lift', value: '+112%', context: '60 days post-launch' },
      { label: 'Design Token Reuse', value: '94%', context: 'Across 4 product surfaces' },
    ],
    deliverables: [
      'Institutional Brand & Token Architecture',
      'Topographic Yield Visualization System',
      'Executive Brief & Onboarding Experience',
      'Accessible React Component Library',
    ],
    accentHex: '#a78bfa',
    secondaryHex: '#e5c07b',
  },
];

export const DISCIPLINES: Discipline[] = [
  {
    id: 'brand-3d',
    index: '01',
    title: 'Brand Systems & 3D Direction',
    tagline: 'Architectural identity, generative canvases, and motion grammar.',
    description:
      'We define the visual authority of category-leading brands—from editorial typography hierarchies and dark-mode color architecture to bespoke procedural Canvas/WebGL art direction that makes your digital presence unmistakable.',
    sprintAllocation: 'Typical allocation · 1–2 Weeks within Sprint or Flagship',
    deliverables: [
      'Editorial Typography & Dual-Theme Token Systems',
      'Generative SVG, Canvas & Spatial Art Direction',
      'Motion Language & Micro-Interaction Guidelines',
      'Flagship Launch Narrative & Campaign Assets',
    ],
    featuredOutcome: 'Built to outlast seasonal trends with disciplined Swiss-editorial clarity.',
    conciergePrompt: 'Tell me more about your Brand Systems & 3D Direction capability and deliverables.',
  },
  {
    id: 'flagship-web',
    index: '02',
    title: 'Flagship Web Engineering',
    tagline: 'Lenis inertia choreography, GSAP ScrollTrigger, and sub-second React architecture.',
    description:
      'Every flagship is engineered from first principles in TypeScript and React—combining heavy editorial scroll momentum, monotonic GSAP reveal choreography, magnetic interaction physics, and production edge deployment.',
    sprintAllocation: 'Typical allocation · 2–4 Weeks end-to-end build',
    deliverables: [
      'Production React, TypeScript & Tailwind CSS Architecture',
      'Lenis + GSAP ScrollTrigger Monotonic Choreography',
      'Responsive Precision Across 360px–2560px Viewports',
      'Edge Hosting, Cloudflare Pages & Core Web Vitals Tuning',
    ],
    featuredOutcome: 'Zero layout shift, 95+ performance targets, and accessible semantic markup.',
    conciergePrompt: 'How does Vanguard Studio approach Flagship Web Engineering and performance?',
  },
  {
    id: 'bespoke-ai',
    index: '03',
    title: 'Bespoke AI Experiences',
    tagline: 'Private brand concierges, interactive scope advisors, and hardened Gemini routes.',
    description:
      'We replace generic chat widgets with editorial AI interfaces grounded strictly in your brand knowledge—engineered server-side with persona isolation, multi-turn memory, graceful resilience, and executive-grade UX.',
    sprintAllocation: 'Typical allocation · 1–2 Weeks integration or Dedicated Partner R&D',
    deliverables: [
      'Persona-Isolated Gemini Client Concierges',
      'Server-Side Express & Cloudflare Pages API Routes',
      'Interactive Scope, Product & Consultation Advisors',
      'Resilient Multi-Model Routing & Offline Fallbacks',
    ],
    featuredOutcome: 'Direct conversion lift through high-trust, instant client guidance.',
    conciergePrompt: 'How can Vanguard Studio build a bespoke AI Concierge for our brand?',
  },
];

export const RETAINER_TIERS: RetainerTier[] = [
  {
    id: 'sprint-launch',
    name: 'Sprint Launch',
    price: '$2,800',
    cadence: '2 Weeks',
    summary:
      'A focused, high-impact digital flagship or launch landing page engineered for immediate market authority.',
    idealFor: 'Product drops, seed-to-Series A reveals, and boutique brand launches.',
    inclusions: [
      'Editorial art direction & dual-theme design system',
      'Single flagship experience with Lenis + GSAP choreography',
      'Custom generative artwork & interactive inquiry flow',
      'Production deployment & handoff documentation',
    ],
    ctaLabel: 'Select Sprint Launch',
  },
  {
    id: 'flagship-platform',
    name: 'Flagship Platform',
    price: '$6,500',
    cadence: '4 Weeks',
    highlighted: true,
    highlightLabel: 'Most Selected',
    summary:
      'Our signature multi-section digital flagship combining bespoke generative visuals, full engineering, and a custom AI Concierge.',
    idealFor: 'Ambitious brands upgrading their global presence and conversion engine.',
    inclusions: [
      'Complete Brand System & procedural Canvas/3D direction',
      'Multi-view React & TypeScript flagship engineering',
      'Custom persona-isolated AI Concierge (server-side Gemini)',
      'Cloudflare Pages / edge deployment & 30-day post-launch polish',
    ],
    ctaLabel: 'Select Flagship Platform',
  },
  {
    id: 'dedicated-partner',
    name: 'Dedicated Partner',
    price: '$9,500/mo',
    cadence: 'Ongoing Retainer',
    summary:
      'An embedded London & Tokyo senior creative direction and principal engineering pod shipping continuously alongside your leadership.',
    idealFor: 'Scaling category leaders requiring continuous launches, design systems, and AI R&D.',
    inclusions: [
      'Dedicated Creative Director & Principal Web Engineer',
      'Weekly shipping cadence across web, product & campaigns',
      'Continuous AI Concierge training & feature expansion',
      'Priority dual-timezone GMT / JST Slack & advisory access',
    ],
    ctaLabel: 'Inquire for Partner',
  },
];

export const CONCIERGE_QUICK_PROMPTS = [
  'Recommend a package for my brand',
  'What is your typical timeline?',
  'Show your core capabilities',
] as const;
