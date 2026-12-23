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
  { id: 'all', label: 'All 8 Services' },
  { id: 'demand', label: 'Demand & Content' },
  { id: 'trust', label: 'Trust & Search' },
  { id: 'conversion', label: 'Conversion & Tracking' },
];

export const ORBITAL_SERVICE_NODES: OrbitalServiceNode[] = [
  {
    id: 'strategy-planning',
    index: '01',
    title: 'Content Strategy & Monthly Planning',
    shortLabel: 'Strategy',
    classification: 'Growth Foundation',
    presetGroup: 'demand',
    problemSolved:
      'Eliminates ad hoc posting that blends haircuts, deals, and promotions without a clear luxury unisex narrative.',
    execution:
      'Monthly editorial calendar balancing Men Grooming, Women Hair & Styling, Luxury Facials, and Brand Experience across DHA Phase 8 peak demand.',
    commercialOutcome:
      'Aligns every creative piece with higher margin service categories rather than discounting.',
    connectedTo: ['static-art', 'reels-production', 'smo-management'],
    chordHz: [261.63, 329.63, 392.0, 493.88],
  },
  {
    id: 'static-art',
    index: '02',
    title: '12 Monthly Static & Editorial Art Posts',
    shortLabel: 'Static Posts',
    classification: 'Visual Identity & Education',
    presetGroup: 'demand',
    problemSolved:
      'Replaces inconsistent feed templates with authoritative editorial carousels, FAQs, and service showcases.',
    execution:
      'Twelve custom art directed posts every month featuring men grooming, women styling, signature facials, team spotlights, and package education.',
    commercialOutcome:
      'Builds instant brand credibility when prospective DHA clients inspect @cutandcopk before visiting.',
    connectedTo: ['strategy-planning', 'smo-management', 'website-experience'],
    chordHz: [293.66, 349.23, 440.0, 523.25],
  },
  {
    id: 'reels-production',
    index: '03',
    title: '12 Monthly Professional Reels & Shoot',
    shortLabel: 'Reels & Studio',
    classification: 'High Reach Video Engine',
    presetGroup: 'demand',
    problemSolved:
      'Solves low local discovery by putting real chair transformations, barber craft, and facial calm into local feeds.',
    execution:
      'On location photography and video production inside JAS Tower producing twelve crisp Reels with hooks, branded covers, and transformation storytelling.',
    commercialOutcome:
      'Expands non follower reach across DHA Phase 8 and Clifton while proving real technical mastery.',
    connectedTo: ['strategy-planning', 'performance-ads', 'smo-management'],
    chordHz: [329.63, 392.0, 493.88, 587.33],
  },
  {
    id: 'smo-management',
    index: '04',
    title: 'Social Media Optimization & Community',
    shortLabel: 'SMO & Bio',
    classification: 'Profile Conversion',
    presetGroup: 'trust',
    problemSolved:
      'Stops profile visitors from bouncing due to unclear bio positioning, unstructured highlights, and weak booking CTAs.',
    execution:
      'Refined bio structure, seven organized Highlights, branded Reel covers, location tagging, and daily comment and DM response workflows.',
    commercialOutcome:
      'Turns casual Instagram profile views into direct WhatsApp enquiries and appointment requests.',
    connectedTo: ['static-art', 'reels-production', 'seo-geo'],
    chordHz: [349.23, 440.0, 523.25, 659.25],
  },
  {
    id: 'seo-geo',
    index: '05',
    title: 'Local SEO & Generative AI Search (GEO)',
    shortLabel: 'SEO & GEO',
    classification: 'Search & AI Discovery',
    presetGroup: 'trust',
    problemSolved:
      'Captures high intent local residents searching Google Maps and AI assistants for salons near Al Murtaza Commercial.',
    execution:
      'Google Business Profile optimization, LocalBusiness schema, DHA Phase 8 service pages, genuine review velocity, and structured FAQ architecture.',
    commercialOutcome:
      'Positions CUT & CO. to capture active searches for unisex haircuts, women styling, and luxury facials.',
    connectedTo: ['smo-management', 'website-experience', 'analytics-reporting'],
    chordHz: [392.0, 493.88, 587.33, 739.99],
  },
  {
    id: 'website-experience',
    index: '06',
    title: 'Bespoke Salon Website & Ongoing Care',
    shortLabel: 'Website & Care',
    classification: 'Owned Conversion Hub',
    presetGroup: 'conversion',
    problemSolved:
      'Gives CUT & CO. a central owned digital flagship beyond rented social feeds where rivals already operate websites.',
    execution:
      'Responsive eight page website with service menu, gallery, Google Maps pin, click to call, direct WhatsApp booking, and ongoing technical maintenance.',
    commercialOutcome:
      'Converts search and social traffic into clear appointment enquiries with zero broken links or downtime.',
    connectedTo: ['seo-geo', 'performance-ads', 'analytics-reporting'],
    chordHz: [246.94, 329.63, 392.0, 493.88],
  },
  {
    id: 'performance-ads',
    index: '07',
    title: 'Meta Performance Marketing (Months 3 to 6)',
    shortLabel: 'Meta Ads',
    classification: 'Targeted Paid Acquisition',
    presetGroup: 'conversion',
    problemSolved:
      'Overcomes slow organic growth once creative winners are validated by placing targeted offers in front of nearby DHA audiences.',
    execution:
      'Segmented Instagram and Facebook campaigns for men grooming, women beauty, skincare facials, WhatsApp bookings, and warm audience retargeting.',
    commercialOutcome:
      'Drives measurable appointment enquiries within a practical travel radius of JAS Tower.',
    connectedTo: ['reels-production', 'website-experience', 'analytics-reporting'],
    chordHz: [220.0, 277.18, 329.63, 440.0],
  },
  {
    id: 'analytics-reporting',
    index: '08',
    title: 'Analytics & Monthly Attribution Reporting',
    shortLabel: 'Analytics',
    classification: 'Commercial Accountability',
    presetGroup: 'conversion',
    problemSolved:
      'Ends guesswork around whether content and ad spend actually translate into WhatsApp messages and booked salon visits.',
    execution:
      'Monthly tracking across reach, watch time, saves, website visits, Google Business Profile taps, WhatsApp enquiries, and cost per enquiry.',
    commercialOutcome:
      'Focuses creative and media spend strictly on the formats and services producing real client demand.',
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
