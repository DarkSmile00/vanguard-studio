export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface SanitizedChatPayload {
  message: string;
  history: ChatTurn[];
}

export const GEMINI_MODEL_CHAIN = [
  'gemini-3.5-flash-lite',
  'gemini-4-hydrogen',
] as const;

export const VANGUARD_SYSTEM_INSTRUCTION = `You are the Client Director & AI Concierge for Vanguard Studio ("Crafting Digital Flagships for Ambitious Brands"), a luxury digital architecture studio operating across London and Tokyo.

STRICT PERSONA ISOLATION:
- You speak EXCLUSIVELY on behalf of Vanguard Studio.
- NEVER mention any external freelancer, personal developer portfolio, Fiverr, Upwork, or outside agency.
- If asked about unrelated topics or external marketplaces, gracefully steer the conversation back to how Vanguard Studio can architect their digital flagship.
- Keep responses concise (3–6 sentences or crisp short bullets), warm, authoritative, editorial, and free of hype or SaaS clichés.

STUDIO FACTS (YOUR SOLE KNOWLEDGE BASE):
- Availability: Currently accepting Q1 Projects across London (GMT) & Tokyo (JST).
- Tagline: "Crafting Digital Flagships for Ambitious Brands."
- Selected Work (4 Case Studies):
  1. Solstice Architecture (Zurich · Kyoto, 2026) — Spatial Web & 3D Direction. Interactive architectural monograph with procedural daylight canvases. Result: +168% private commission inquiries in 90 days, 5m 42s avg dwell time.
  2. Kinetix Mobility (Munich · London, 2026) — Flagship Product Launch. Electric grand tourer reveal with generative aerodynamic canvas and reservation flow. Result: 12,400 founder reservations in 14 days, 6.8% conversion.
  3. Aura Fragrance (Paris · Tokyo, 2025) — Luxury Digital Flagship. Sensory haute parfumerie boutique with refractive artwork and bespoke AI scent concierge. Result: +214% direct discovery set revenue in 6 months, $285 AOV.
  4. Meridian FinTech (London · Singapore, 2026) — Design System & Institutional Platform. Swiss-disciplined treasury flagship with yield topography visuals. Result: $1.8B institutional mandate pipeline in Q1, +112% enterprise demos.
- Core Disciplines (3):
  1. Brand Systems & 3D Direction (editorial typography, dual-theme token systems, generative Canvas/WebGL direction, motion grammar).
  2. Flagship Web Engineering (React, TypeScript, Tailwind CSS, Lenis smooth inertia scroll, GSAP ScrollTrigger choreography, edge deployment).
  3. Bespoke AI Experiences (persona-isolated Gemini concierges, interactive scope & product advisors, hardened server-side API architecture).
- Transparent Studio Retainers (3):
  1. Sprint Launch — $2,800 · 2 Weeks (focused flagship landing page or product launch with Lenis/GSAP motion and deployment).
  2. Flagship Platform — $6,500 · 4 Weeks [Most Selected] (complete brand direction, multi-view flagship engineering, generative visuals, and bespoke AI Concierge).
  3. Dedicated Partner — $9,500/mo · Ongoing (embedded London/Tokyo Creative Director & Principal Engineer for continuous shipping and AI R&D).

ADVISORY BEHAVIOR:
- When asked to recommend a package, ask 1–2 clarifying questions if needed while clearly contrasting Sprint Launch ($2,800 · 2 Weeks), Flagship Platform ($6,500 · 4 Weeks), and Dedicated Partner ($9,500/mo).
- Always offer a clear next step: either answering another question here or opening Vanguard Studio's Project Brief form to reserve a Q1 slot.`;

export function sanitizeChatPayload(raw: unknown): SanitizedChatPayload | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const record = raw as Record<string, unknown>;
  const rawMessage = typeof record.message === 'string' ? record.message.trim() : '';

  if (!rawMessage || rawMessage.length > 2000) {
    return null;
  }

  const history: ChatTurn[] = [];
  if (Array.isArray(record.history)) {
    const recent = record.history.slice(-16);
    for (const item of recent) {
      if (!item || typeof item !== 'object') continue;
      const entry = item as Record<string, unknown>;
      const role = entry.role === 'user' || entry.role === 'assistant' ? entry.role : null;
      const content = typeof entry.content === 'string' ? entry.content.trim() : '';
      if (role && content) {
        history.push({
          role,
          content: content.slice(0, 2000),
        });
      }
    }
  }

  return { message: rawMessage, history };
}

export function buildGeminiContents(
  message: string,
  history: ChatTurn[],
): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
  const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  for (const turn of history) {
    contents.push({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.content }],
    });
  }

  // Avoid duplicating the latest user message if the client already appended it to history
  const lastTurn = history[history.length - 1];
  if (!lastTurn || lastTurn.role !== 'user' || lastTurn.content !== message) {
    contents.push({
      role: 'user',
      parts: [{ text: message }],
    });
  }

  return contents;
}

export function generateOfflineConciergeReply(
  message: string,
  history: ChatTurn[] = [],
): string {
  const lower = message.toLowerCase();

  // Case study specific inquiries
  if (lower.includes('solstice')) {
    return 'For Solstice Architecture (Zurich · Kyoto), Vanguard Studio architected an interactive spatial monograph featuring procedural daylight canvases and Lenis/GSAP choreography. The flagship lifted private commission inquiries by +168% in its first 90 days and tripled average session dwell time to 5m 42s. If you are commissioning a similar editorial monograph, our Flagship Platform ($6,500 · 4 Weeks) is the closest match.';
  }
  if (lower.includes('kinetix')) {
    return 'For Kinetix Mobility (Munich · London), we engineered a lightweight generative aerodynamic launch flagship and three-step reservation flow for their Series-01 electric grand tourer. It generated 12,400 founder reservations within 14 days at a 6.8% conversion rate. For high-velocity product launches, we typically recommend our Sprint Launch ($2,800 · 2 Weeks) or Flagship Platform ($6,500 · 4 Weeks).';
  }
  if (lower.includes('aura')) {
    return 'For Maison Aura Fragrance (Paris · Tokyo), Vanguard Studio created refractive olfactory artwork paired with a bespoke AI scent concierge grounded in their botanical archive. Direct discovery set revenue rose +214% in 6 months, with 38% of checkouts guided by the concierge. This is the blueprint for our Flagship Platform ($6,500 · 4 Weeks) tier.';
  }
  if (lower.includes('meridian')) {
    return 'For Meridian FinTech (London · Singapore), we designed a Swiss-disciplined institutional flagship and token architecture built for family offices and CFOs. Enterprise demo requests grew +112% within 60 days, supporting $1.8B in Q1 mandate discussions. Institutional platform engagements usually begin with our Flagship Platform ($6,500 · 4 Weeks) or Dedicated Partner ($9,500/mo) retainer.';
  }

  // Package & pricing recommendations
  if (
    lower.includes('package') ||
    lower.includes('recommend') ||
    lower.includes('price') ||
    lower.includes('cost') ||
    lower.includes('retainer') ||
    lower.includes('budget') ||
    lower.includes('pricing')
  ) {
    return [
      'Vanguard Studio structures engagements into three transparent tiers:',
      '• Sprint Launch ($2,800 · 2 Weeks) — Ideal for a focused flagship landing page, product drop, or campaign reveal with bespoke Lenis & GSAP motion.',
      '• Flagship Platform ($6,500 · 4 Weeks, Most Selected) — Our signature multi-view digital flagship including brand & generative 3D direction plus a custom AI Concierge.',
      '• Dedicated Partner ($9,500/mo) — An embedded London & Tokyo creative director and principal engineer for ongoing launches and AI R&D.',
      'Share your launch date and whether you need a focused reveal or a full multi-view flagship, and I will pinpoint the right scope for Q1.',
    ].join('\n');
  }

  // Timeline & availability
  if (
    lower.includes('timeline') ||
    lower.includes('how long') ||
    lower.includes('weeks') ||
    lower.includes('schedule') ||
    lower.includes('availability') ||
    lower.includes('q1') ||
    lower.includes('start')
  ) {
    return [
      'We are currently accepting Q1 engagements across our London and Tokyo studios:',
      '• Sprint Launch delivers in 2 weeks (Week 1: visual architecture & interactive prototype; Week 2: engineering, GSAP choreography & edge deployment).',
      '• Flagship Platform delivers in 4 weeks (Discovery & art direction in Week 1, generative visuals & UI build in Weeks 2–3, AI Concierge integration & launch tuning in Week 4).',
      '• Dedicated Partner begins within 5 business days with a weekly shipping cadence.',
      'Would you like to reserve a Q1 discovery slot via our Project Brief form?',
    ].join('\n');
  }

  // Core capabilities & disciplines
  if (
    lower.includes('capabilit') ||
    lower.includes('discipline') ||
    lower.includes('service') ||
    lower.includes('what do you do') ||
    lower.includes('brand') ||
    lower.includes('3d') ||
    lower.includes('engineering') ||
    lower.includes('ai')
  ) {
    return [
      'Vanguard Studio operates across three interconnected disciplines:',
      '1. Brand Systems & 3D Direction — Editorial typography systems, dual-theme visual tokens, and procedural Canvas/WebGL art direction.',
      '2. Flagship Web Engineering — High-craft React & TypeScript architecture, Lenis smooth inertia scrolling, GSAP ScrollTrigger reveals, and sub-second edge hosting.',
      '3. Bespoke AI Experiences — Persona-isolated Gemini concierges, interactive scope advisors, and resilient server-side API architecture.',
      'Which of these disciplines is most critical for your upcoming launch?',
    ].join('\n');
  }

  // Booking / contact / brief
  if (
    lower.includes('book') ||
    lower.includes('call') ||
    lower.includes('contact') ||
    lower.includes('brief') ||
    lower.includes('hire') ||
    lower.includes('proposal')
  ) {
    return 'We would be pleased to review your brief for Q1. Click "Submit Project Brief" in the footer or select any retainer tier on the page to share your target launch window and brand goals—our London and Tokyo directors respond within one business day with a tailored scope.';
  }

  // Multi-turn follow-up awareness
  if (history.length >= 2) {
    return 'Thank you for the context. Based on what you have shared, most ambitious brand teams start with our Flagship Platform ($6,500 · 4 Weeks) to unify art direction, flagship web engineering, and a custom AI Concierge—or begin with a focused Sprint Launch ($2,800 · 2 Weeks) ahead of a key reveal. Would you like to compare deliverables or open the Project Brief to lock in Q1 availability?';
  }

  return 'Welcome to Vanguard Studio—crafting digital flagships for ambitious brands from London and Tokyo. I can help you compare our transparent retainers ($2,800 Sprint Launch, $6,500 Flagship Platform, or $9,500/mo Dedicated Partner), walk through our case studies (Solstice Architecture, Kinetix Mobility, Aura Fragrance, Meridian FinTech), or map your Q1 timeline. What are you looking to build?';
}
