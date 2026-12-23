export type OrbitalFilterPreset =
  | 'all'
  | 'demand'
  | 'trust'
  | 'conversion';

export interface OrbitalServiceNode {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  classification: string;
  presetGroup: Exclude<OrbitalFilterPreset, 'all'>;
  problemSolved: string;
  execution: string;
  commercialOutcome: string;
  connectedTo: string[];
  chordHz: number[];
}

export const ORBITAL_PRESETS: Array<{
  id: OrbitalFilterPreset;
  label: string;
}> = [
  { id: 'all', label: 'All 8 Systems' },
  { id: 'demand', label: 'Hooks & Content' },
  { id: 'trust', label: 'Trust, Search & API' },
  { id: 'conversion', label: 'Funnels & Scaling' },
];

export const ORBITAL_SERVICE_NODES: OrbitalServiceNode[] = [
  {
    id: 'strategy-planning',
    index: '01',
    title: 'Scroll Stopping Strategy & Hook Architecture',
    shortLabel: 'Hooks & Plan',
    classification: 'Strategic Direction',
    presetGroup: 'demand',
    problemSolved:
      'Eliminates filler posting and mobile phone randomness lacking attention grabbing openings or clear marketing objectives.',
    execution:
      'Monthly content calendar engineering strong 3 second hooks, pattern interruptions, relatable memes, trending formats, and purposeful CTAs.',
    commercialOutcome:
      'Every Reel and static asset works toward awareness, human trust, or landing page conversion.',
    connectedTo: ['static-art', 'reels-production', 'smo-management'],
    chordHz: [261.63, 329.63, 392.0, 493.88],
  },
  {
    id: 'static-art',
    index: '02',
    title: '8 Monthly Editorial Static & Art Posts',
    shortLabel: '8 Static Posts',
    classification: 'Brand Clarity & Education',
    presetGroup: 'demand',
    problemSolved:
      'Replaces discount cluttered frames with concise editorial communication across unisex services.',
    execution:
      'Eight intentionally crafted posts monthly covering stylist spotlights, haircare education, Facial rituals, client quotes, FAQs, and curated packages.',
    commercialOutcome:
      'Reinforces visual credibility and answers client doubts before they enquire.',
    connectedTo: ['strategy-planning', 'smo-management', 'website-experience'],
    chordHz: [293.66, 349.23, 440.0, 523.25],
  },
  {
    id: 'reels-production',
    index: '03',
    title: '12 Studio Reels & Human Interaction Production',
    shortLabel: '12 Studio Reels',
    classification: 'Video & Human Trust',
    presetGroup: 'demand',
    problemSolved:
      'Replaces flat phone clips with directed studio lighting, stylists on camera, genuine client reactions, and relatable humor.',
    execution:
      'On location JAS Tower production producing 12 monthly Reels featuring 3 second hooks, seamless transitions, before and afters, memes, and staff banter.',
    commercialOutcome:
      'Builds recognizable personalities like top market benchmarks and validates organic winners in Months 1 and 2.',
    connectedTo: ['strategy-planning', 'performance-ads', 'smo-management'],
    chordHz: [329.63, 392.0, 493.88, 587.33],
  },
  {
    id: 'smo-management',
    index: '04',
    title: 'WhatsApp Business API & SMO Automation',
    shortLabel: 'WhatsApp API',
    classification: 'Enquiry & Retention Engine',
    presetGroup: 'trust',
    problemSolved:
      'Eliminates slow manual Instagram DM handling, missed enquiries, and forgotten client follow ups.',
    execution:
      'Approved WhatsApp Business API welcome messages, service info replies, booking confirmations, reminders, post visit follow ups, and opt in retention flows.',
    commercialOutcome:
      'Turns incoming social and landing page clicks into confirmed appointments faster with lower front desk strain.',
    connectedTo: ['static-art', 'reels-production', 'website-experience'],
    chordHz: [349.23, 440.0, 523.25, 659.25],
  },
  {
    id: 'seo-geo',
    index: '05',
    title: 'Local SEO & Generative AI Search (GEO)',
    shortLabel: 'SEO & GEO',
    classification: 'Karachi Search Capture',
    presetGroup: 'trust',
    problemSolved:
      'Stops local searchers in DHA Phase 8 from discovering competitors first when looking for unisex grooming or Facials.',
    execution:
      'Targets Best Unisex Salon in Karachi, Men Haircut, Women Hair Salon DHA, and Facial in Karachi across Google Business Profile and JSON LD schema.',
    commercialOutcome:
      'Captures high intent local Maps and AI search queries continuously without ongoing ad click cost.',
    connectedTo: ['smo-management', 'website-experience', 'analytics-reporting'],
    chordHz: [392.0, 493.88, 587.33, 739.99],
  },
  {
    id: 'website-experience',
    index: '06',
    title: 'Official Website & 5 Service Landing Pages',
    shortLabel: 'Web & Funnels',
    classification: 'Acquisition Infrastructure',
    presetGroup: 'conversion',
    problemSolved:
      'Builds CUT & CO. very first owned website, dedicated landing pages, and structured booking funnel from the ground up.',
    execution:
      'Dedicated pages for Men Grooming, Women Hair Services, Facial Services, Hair Treatments, and Packages with integrated WhatsApp API booking links.',
    commercialOutcome:
      'Gives organic Reels and Months 3 to 6 Meta Ads a high converting destination built to close bookings.',
    connectedTo: ['seo-geo', 'performance-ads', 'analytics-reporting'],
    chordHz: [246.94, 329.63, 392.0, 493.88],
  },
  {
    id: 'performance-ads',
    index: '07',
    title: 'Meta Ad Scaling After Organic Proof (M3 to M6)',
    shortLabel: 'Paid Scaling',
    classification: 'Growth Acceleration',
    presetGroup: 'conversion',
    problemSolved:
      'Avoids burning ad spend prematurely on unproven creatives or leaky destinations.',
    execution:
      'Months 3 to 6 Meta campaigns amplify proven Months 1 and 2 hooks across DHA targeting, landing page funnels, WhatsApp API ads, and retargeting.',
    commercialOutcome:
      'Scales predictable customer acquisition through disciplined ongoing testing and media optimization.',
    connectedTo: ['reels-production', 'website-experience', 'analytics-reporting'],
    chordHz: [220.0, 277.18, 329.63, 440.0],
  },
  {
    id: 'analytics-reporting',
    index: '08',
    title: 'Attribution Analytics & Retention Loop',
    shortLabel: 'Analytics',
    classification: 'Commercial Accountability',
    presetGroup: 'conversion',
    problemSolved:
      'Ends guesswork around whether Reels, memes, SEO, and ads actually translate into studio visits.',
    execution:
      'Monthly tracking connecting hook retention, landing page traffic, WhatsApp API enquiries, confirmed bookings, and cost per acquisition.',
    commercialOutcome:
      'Focuses budget and studio shoots strictly on formats delivering real recurring salon revenue.',
    connectedTo: ['seo-geo', 'website-experience', 'performance-ads'],
    chordHz: [261.63, 311.13, 392.0, 466.16],
  },
];

export function filterOrbitalNodes(
  preset: OrbitalFilterPreset,
): OrbitalServiceNode[] {
  if (preset === 'all') return ORBITAL_SERVICE_NODES;
  return ORBITAL_SERVICE_NODES.filter((node) => node.presetGroup === preset);
}

export function computeOrbitalNodePosition(
  index: number,
  total: number,
  spreadFactor: number,
  rotationOffsetRad: number,
  baseRadiusX: number,
  baseRadiusY: number,
): { x: number; y: number; angleRad: number } {
  const step = (Math.PI * 2) / Math.max(1, total);
  const angleRad = index * step - Math.PI / 2 + rotationOffsetRad;
  const radiusScale = 0.72 + clampSpread(spreadFactor) * 0.42;
  return {
    x: Math.cos(angleRad) * baseRadiusX * radiusScale,
    y: Math.sin(angleRad) * baseRadiusY * radiusScale,
    angleRad,
  };
}

function clampSpread(v: number): number {
  if (v < 0) return 0;
  if (v > 1) return 1;
  return v;
}

export function dampValue(
  current: number,
  target: number,
  lambda: number,
  dt: number,
): number {
  return current + (target - current) * (1 - Math.exp(-lambda * Math.max(0, dt)));
}
