export const AGENCY_CONFIG = {
  agencyName: 'Rex Media',
  instagramHandle: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae/',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+923102908090',
  whatsappHref: 'https://wa.me/923102908090',
  telHref: 'tel:+923102908090',
  websiteLabel: 'www.rexmedia.ae',
  websiteUrl: 'https://www.rexmedia.ae',
  logoLight: './assets/brand/rex-media-logo-light.png',
  logoDark: './assets/brand/rex-media-logo-dark.png',
};

export const CLIENT_CONFIG = {
  brandName: 'CUT & CO.',
  industry: 'Unisex Salon · Haircuts, Creative Styling & Facials',
  positioningStatement: 'More Than a Haircut. It is Your Signature Look.',
  address:
    'JAS Tower, 12C, Al Murtaza Commercial Lane 1, DHA Phase 8, Karachi, Pakistan',
  city: 'Karachi',
  area: 'DHA Phase 8 · Al Murtaza Commercial',
  operatingHours: 'Daily · Verified on Google Business Profile & Instagram',
  instagramHandle: '@cutandcopk',
  instagramUrl: 'https://www.instagram.com/cutandcopk/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=JAS+Tower+12C+Al+Murtaza+Commercial+Lane+1+DHA+Phase+8+Karachi',
  targetSubdomain: 'cutandco.rexmedia.ae',
  instagramAuditStats: {
    posts: '152',
    followers: '356',
    following: '4',
    category: 'Beauty, cosmetic & personal care',
    bioLine:
      'Cut and Co | Unisex Salon · Modern haircuts, creative styling & facials for all.',
    highlights: [
      'Discounts',
      'Haircut',
      'Skin Care',
      'For Her',
      'Deals',
      'For Him',
      'Hairwash',
    ],
  },
  images: {
    hero: './src/assets/images/salon_hero_interior_1798026844974.jpg',
    mensGrooming: './src/assets/images/mens_grooming_craft_1798026847208.jpg',
    womensHair: './src/assets/images/womens_hair_styling_1798026844711.jpg',
    facialCare: './src/assets/images/luxury_facial_care_1798026848221.jpg',
  },
};

export interface ChapterNavItem {
  id: string;
  number: string;
  navLabel: string;
  title: string;
}

export const CHAPTERS: ChapterNavItem[] = [
  { id: 'chapter-01', number: '01', navLabel: 'Wake Up', title: 'The Urgent Wake Up' },
  {
    id: 'chapter-02',
    number: '02',
    navLabel: 'Audit',
    title: 'Digital Weaknesses & Human Trust',
  },
  {
    id: 'chapter-03',
    number: '03',
    navLabel: 'Rivals',
    title: 'Karachi Competitive Benchmark',
  },
  {
    id: 'chapter-04',
    number: '04',
    navLabel: 'Architecture',
    title: 'Core Growth Architecture',
  },
  {
    id: 'chapter-05',
    number: '05',
    navLabel: 'Funnels & API',
    title: 'Websites, Landing Pages, SEO & WhatsApp API',
  },
  {
    id: 'chapter-06',
    number: '06',
    navLabel: 'Content & Ads',
    title: 'Scroll Stopping Studio & Paid Growth',
  },
  {
    id: 'chapter-07',
    number: '07',
    navLabel: 'Roadmap',
    title: 'Organic Proof First, Then Paid Scaling',
  },
  {
    id: 'chapter-08',
    number: '08',
    navLabel: 'Investment',
    title: 'Investment, Deliverables & Order Growth',
  },
];

export const CHAPTER_01_DATA = {
  eyebrow: 'Chapter 01 · The Urgent Wake Up',
  headline:
    'With 152 posts published from JAS Tower, why are DHA Phase 8 clients still booking slower rivals down the lane?',
  subheadline:
    'CUT & CO. delivers unisex haircuts, creative styling, and facial treatments from a prime Al Murtaza Commercial address. Yet without an official website, dedicated landing pages, structured conversion funnels, or scroll stopping video direction, everyday Instagram demand leaks straight to competing salons.',
  waitingCosts: [
    {
      index: '01',
      title: 'Zero Owned Acquisition Infrastructure',
      detail:
        'CUT & CO. currently operates with no official website, no dedicated service landing pages, no conversion funnels, and no structured digital customer acquisition system.',
    },
    {
      index: '02',
      title: 'Mobile Filmed Clips Without Hooks',
      detail:
        'Existing videos appear filmed on mobile phones without studio lighting, creative direction, or attention grabbing opening hooks in the first few seconds to stop scrolling.',
    },
    {
      index: '03',
      title: 'Missing Personality, Humour & Trends',
      detail:
        'Limited memes, relatable humour, trending formats, and human interaction leave followers unable to bond with the real barbers and stylists behind the brand.',
    },
    {
      index: '04',
      title: 'Unstructured DM Enquiries & Discount Anchoring',
      detail:
        'Leading Highlights with Discounts and relying solely on unstructured Instagram DMs weakens brand perception, slows response speed, and leaks ready bookings.',
    },
  ],
  businessGains: [
    {
      index: '01',
      title: 'Full Acquisition Infrastructure Built New',
      detail:
        'Launch a custom salon website, dedicated unisex landing pages, local SEO and GEO visibility, and WhatsApp Business API enquiry automation as one engine.',
    },
    {
      index: '02',
      title: '20 Studio Assets Monthly (12 Reels + 8 Static)',
      detail:
        'Twelve professionally produced Reels built for scroll stopping hooks plus eight sharp editorial static posts every month aligned to measurable business goals.',
    },
    {
      index: '03',
      title: 'Human Interaction & Stylist Personality',
      detail:
        'Bring barbers, stylists, skin therapists, client reactions, and behind the scenes studio charisma on camera so customers connect with people they trust.',
    },
    {
      index: '04',
      title: 'Organic Proof First, Then Paid Scaling',
      detail:
        'Spend Months 1 and 2 building organic proof, testing hooks, and perfecting conversion pages before scaling targeted Meta Ads across Months 3 to 6.',
    },
  ],
};

export const CHAPTER_02_DATA = {
  eyebrow: 'Chapter 02 · Current Digital Weaknesses & Human Trust Audit',
  title: 'Diagnosing Content Limitations, Funnel Gaps & the Human Connection Opportunity',
  subtitle:
    'Public baseline audit (152 posts, 356 followers, 4 following) paired with native Instagram Insights onboarding verification. Rex Media replaces ad hoc posting with professional studio direction and connected customer acquisition.',
  strengths: [
    {
      title: 'Prime DHA Phase 8 Commercial Address',
      detail:
        'Situated at JAS Tower 12C, Al Murtaza Commercial Lane 1, placing CUT & CO. inside one of Karachi highest footfall grooming corridors.',
    },
    {
      title: 'True Dual Audience Unisex Salon Proposition',
      detail:
        'Equipped to serve both men and women across modern haircuts, creative hair styling, treatments, and rejuvenating facials under one roof.',
    },
    {
      title: 'Clean Minimalist Brand Identity',
      detail:
        'Existing monochrome circle identity and bright modern studio interior give professional shoots an elevated editorial canvas immediately.',
    },
    {
      title: '152 Post Publishing Foundation',
      detail:
        'Consistent studio willingness to post proves operational readiness once structured creative direction and filming craft are installed.',
    },
  ],
  leaks: [
    {
      title: 'No Website, Landing Pages or Structured Funnels',
      detail:
        'Every visitor is forced into bare Instagram browsing and manual DMs without service specific landing pages, FAQs, pricing clarity, or automated booking workflows.',
    },
    {
      title: 'Low Production Polish & Missing Opening Hooks',
      detail:
        'Phone filmed clips lacking creative direction, strong 3 second hooks, pattern interruptions, and lighting polish weaken luxury perception and lose watch time.',
    },
    {
      title: 'Absent Memes, Trends & Scroll Stopping Craft',
      detail:
        'Minimal use of trending formats, relatable salon humour, unexpected visual transitions, and before and after tension limits non follower discovery.',
    },
    {
      title: 'Limited Human Interaction & Brand Personality',
      detail:
        'Showing static graphics and isolated service shots without stylists on camera, real client conversations, or candid reactions stalls emotional trust and repeat bookings.',
    },
  ],
  humanInteractionPillars: [
    {
      title: 'Stylists & Barbers On Camera',
      detail:
        'Staff introductions, signature craft demonstrations, and direct expert opinions turn anonymous chairs into sought after named specialists.',
    },
    {
      title: 'Real Guest Reactions & Conversations',
      detail:
        'Authentic mirror reveals, candid chairside banter, and unscripted post service testimonials build undeniable local credibility.',
    },
    {
      title: 'Behind the Scenes & Relatable Humour',
      detail:
        'Warm morning prep moments, lighthearted team dynamics, and relatable salon memes humanize the JAS Tower environment for men and women alike.',
    },
  ],
  auditRecommendations: [
    {
      area: 'Instagram Bio & Routing',
      action:
        'Position CUT & CO. clearly as a premier unisex salon at JAS Tower with direct links to new service landing pages and instant WhatsApp Business API chat.',
    },
    {
      area: 'Story Highlights Architecture',
      action:
        'Replace discount heavy opener highlights with Book Now, For Him, For Her, Facial Care, Transformations, Team & Studio, and Real Reviews.',
    },
    {
      area: 'Human & Hook Led Reel Standard',
      action:
        'Shift from phone clips to professionally directed Reels featuring crisp 3 second hooks, stylist personalities, memes, transitions, and transformation reveals.',
    },
    {
      area: 'Insights & Funnel Telemetry',
      action:
        'Audit non follower reach, 3 second hold rate, saves, website clicks, and WhatsApp enquiry volume after onboarding with zero fabricated metrics.',
    },
  ],
};

export interface CompetitorProfile {
  name: string;
  area: string;
  positioning: string;
  strengths: string;
  weaknesses: string;
  counterStrategy: string;
}

export const CHAPTER_03_DATA = {
  eyebrow: 'Chapter 03 · Karachi Competitive Landscape & Benchmark',
  title: "Five DHA Phase 8 Rivals Evaluated · Plus the Sajid's Salon Benchmark",
  subtitle:
    'Evaluated strictly from observable digital positioning and neighborhood footprint across DHA Phase 8. Follower counts and commercial revenues are never guessed or fabricated.',
  sajidsBenchmark: {
    eyebrow: "Strategic Market Benchmark · Learning From Sajid's Salon",
    headline:
      'Why Clients Remember Recognizable People, Conversations, and Presence Over Bare Service Lists',
    narrative:
      "In the immediate Al Murtaza Commercial neighborhood, Sajid's Salon illustrates an important category truth: when guests consistently see recognizable stylists, warm human interaction, real chairside rapport, and steady brand presence, the salon becomes associated with trusted personalities and studio culture rather than transactional haircuts.",
    opportunity:
      'Without speculating on unverified commercial metrics, CUT & CO. holds a wide open strategic advantage: pairing that same human warmth and personality driven storytelling with a crisp modern unisex identity welcoming men grooming, women hair artistry, and facial skincare backed by a dedicated website and WhatsApp API funnel.',
  },
  competitors: [
    {
      name: "Sajid's · The Premium Salon (Benchmark)",
      area: 'Plot 14C/II, Lane 1, Zulfiqar & Al Murtaza Commercial, DHA Phase 8',
      positioning:
        'Recognizable personality led grooming name on the immediate commercial lane.',
      strengths:
        'Human connection, visible leadership and staff rapport, strong neighborhood familiarity, and steady local presence.',
      weaknesses:
        'Primarily male oriented legacy identity with less modern unisex women hair and skincare editorial storytelling.',
      counterStrategy:
        'Adopt consistent on camera stylist personalities and warmth while carving CUT & CO. distinct modern unisex identity for both men and women.',
    },
    {
      name: 'NEX by Farhan',
      area: 'Plot 37C, Zulfiqar Avenue, DHA Phase 8',
      positioning: 'Luxury men grooming lounge with celebrity clients and private wash bar aesthetic.',
      strengths:
        'Dedicated custom website, structured appointment routing, and polished studio visuals.',
      weaknesses: 'Focused strictly on male grooming, leaving women hair and unisex bookings underserved.',
      counterStrategy:
        'Launch our own custom website and landing pages while showcasing energetic relatable Reels across men, women, and facial services.',
    },
    {
      name: 'Extans By Shahid',
      area: 'Building 26C, 8th Street, Al Murtaza Commercial, DHA Phase 8',
      positioning: 'High visibility men grooming and spa lounge frequented by media personalities.',
      strengths: 'Owned domain, clear grooming and spa menu, and established celebrity trust.',
      weaknesses: 'Heavy celebrity positioning can feel intimidating for everyday relatable neighborhood skin and hair care.',
      counterStrategy:
        'Win approachable trust with relatable salon humour, trending formats, behind the scenes team stories, and honest facial demonstrations.',
    },
    {
      name: 'SOHO Salon',
      area: '50C, Lane 2, Zulfiqar & Al Murtaza Commercial, DHA Phase 8',
      positioning: 'Upscale beauty and styling club emphasizing women hair, makeup, and salon packages.',
      strengths: 'Strong female beauty identity and multi service salon packages within walking distance.',
      weaknesses: 'Geared toward female visitors with limited contemporary men grooming storytelling.',
      counterStrategy:
        'Own the contemporary unisex positioning where couples, professionals, men fades, and women styling receive equal craft focus.',
    },
    {
      name: 'Toni & Guy · DHA Phase 8',
      area: '139C, Khayaban e Shaheen, DHA Phase 8',
      positioning: 'International unisex salon franchise offering structured cuts, color, keratin, and skin care.',
      strengths: 'Established web booking experience, search visibility, and institutional franchise reputation.',
      weaknesses: 'Corporate structure can feel formal with less playful local meme culture or intimate personal warmth.',
      counterStrategy:
        'Combine local DHA search SEO and GEO visibility with witty, human first Reels and instant WhatsApp Business API concierge replies.',
    },
  ] as CompetitorProfile[],
  marketGapSummary:
    'Neighboring DHA Phase 8 salons either lean heavily male only, female only, or formal corporate franchise. By pairing Rex Media digital acquisition infrastructure with authentic human interaction, trending Reels, and strong unisex service landing pages, CUT & CO. claims an unmistakable category position.',
};

export const CHAPTER_05_DATA = {
  eyebrow: 'Chapter 05 · Websites, Landing Pages, SEO & WhatsApp Business API',
  title: 'Replacing Unstructured Instagram DMs With Connected Conversion Infrastructure',
  subtitle:
    'Because CUT & CO. currently lacks a website, dedicated landing pages, and an acquisition funnel, Rex Media builds the complete digital journey from search or social discovery to automated WhatsApp confirmation.',
  seoKeywords: [
    'Best Unisex Salon in Karachi',
    'Best Salon in DHA Karachi',
    "Men's Haircut in Karachi",
    "Women's Hair Salon DHA",
    'Facial in Karachi',
    'Professional Hair Styling Karachi',
    'Barber Shop Near Me',
    'Hair Styling Near Me',
  ],
  pillars: [
    {
      index: '01',
      title: 'Official Website & 5 Dedicated Landing Pages',
      description:
        'Built from zero to convert high intent search and social traffic cleanly across both male and female audiences, detailing treatments, before and after transformations, answers to client doubts, and instant booking links.',
      highlights: [
        "Men's Grooming · Women's Hair Services · Facial Services",
        'Hair Styling and Treatments · Special Grooming and Beauty Packages',
        'Includes ongoing monthly security updates, speed tuning, and conversion maintenance',
      ],
    },
    {
      index: '02',
      title: 'Local SEO & Generative Engine Optimization (GEO)',
      description:
        'Configure Google Business Profile for JAS Tower 12C, clean NAP citations, Search Console indexing, FAQs, and LocalBusiness schema targeting core unisex haircut, styling, and Facial searches across DHA Karachi.',
      highlights: [
        'Keyword alignment around Best Unisex Salon in Karachi and Facial in Karachi',
        'Structured JSON LD data readable by modern AI search assistants',
        'Post visit Google review workflows reinforcing organic trust',
      ],
    },
    {
      index: '03',
      title: 'WhatsApp Business API & Conversion Workflows',
      description:
        'Transform WhatsApp from manual chat handling into a structured booking and retention channel using approved WhatsApp Business Platform integrations operating within customer consent and Meta messaging policies.',
      highlights: [
        'Instant welcome messages, service info menus, booking confirmations, and reminders',
        'Post appointment follow ups, promotional broadcasts, and reengagement flows',
        'No unrealistic bulk spam promises; third party API and messaging charges stay separate',
      ],
    },
  ],
  landingPageCategories: [
    {
      name: "Men's Grooming",
      role: 'Precision fades, scissor structure, beard sculpting, and scalp care showcasing stylist skill and quick chair booking.',
    },
    {
      name: "Women's Hair Services",
      role: 'Layered cuts, signature blowouts, texture care, and event styling results paired with female privacy and comfort FAQs.',
    },
    {
      name: 'Facial Services',
      role: 'Deep hydration, pore clarifying, and rejuvenating facial rituals answering skin type questions and slot availability.',
    },
    {
      name: 'Hair Styling and Treatments',
      role: 'Keratin smoothing, restorative masks, and humidity defense programs illustrating lasting finish beyond one visit.',
    },
    {
      name: 'Special Grooming and Beauty Packages',
      role: 'Curated For Him, For Her, and pre event bundles elevating ticket size smoothly without brand damaging markdowns.',
    },
  ],
  conversionJourneySteps: [
    {
      step: '01',
      label: 'Social Reel / Paid Ad / Google Search',
      detail: 'Hook driven organic Reels, trending memes, search results, or Meta ads capture local DHA attention.',
    },
    {
      step: '02',
      label: 'Dedicated Landing Page or WhatsApp',
      detail: 'Prospects land on service specific pages with clear proof and FAQs or tap straight into WhatsApp API.',
    },
    {
      step: '03',
      label: 'Automated Instant Enquiry Handling',
      detail: 'Welcome messages and structured service options qualify male, female, or facial needs within seconds.',
    },
    {
      step: '04',
      label: 'Confirmed Appointment & Reminders',
      detail: 'Structured slot confirmation plus automated reminders cut no shows and reduce front desk manual load.',
    },
    {
      step: '05',
      label: 'In Studio Salon Experience',
      detail: 'Human warmth from barbers and stylists delivers the signature look at JAS Tower 12C.',
    },
    {
      step: '06',
      label: 'Post Visit Follow Up & Retention',
      detail: 'Consent based WhatsApp follow ups, Google review requests, and timely reengagement fill repeat calendars.',
    },
  ],
  whatsappApiCapabilities: [
    'Automated welcome messages for every new enquiry',
    'Instant responses to common service and location questions',
    'Automated service information and package summaries',
    'Appointment booking confirmations and slot clarity',
    'Scheduled appointment reminders reducing no shows',
    'Opt in promotional campaign updates compliant with policy',
    'Post appointment follow up messages after studio visits',
    'Customer reengagement workflows for overdue haircuts or facials',
    'Structured enquiry tagging and front desk handoff',
    'Reduced manual workload and fewer leaked late night messages',
  ],
  websitePages: [
    '01. Home (Unisex Flagship)',
    "02. Men's Grooming Landing Page",
    "03. Women's Hair Services Page",
    '04. Facial Services Page',
    '05. Hair Styling & Treatments Page',
    '06. Grooming & Beauty Packages',
    '07. Team & Studio Transformations',
    '08. Direct Booking & JAS Tower Map',
  ],
};

export interface ContentIdea {
  number: string;
  title: string;
  pillar: string;
  concept: string;
  objective: string;
  benefit: string;
  cta: string;
  hook?: string;
  execution?: string;
}

export const STATIC_POST_IDEAS: ContentIdea[] = [
  {
    number: '01',
    title: 'Men Grooming Craft Breakdown',
    pillar: "Men's Grooming",
    concept: 'Clean studio photography dissecting fade balance, scissor crown height, and beard lines.',
    objective: 'Build technical respect among DHA professionals seeking lasting shape.',
    benefit: 'Moves inquiries from basic trims to full grooming packages.',
    cta: 'Tap link in bio to explore Men Grooming packages.',
  },
  {
    number: '02',
    title: 'Women Hair Artistry & Texture',
    pillar: "Women's Hair",
    concept: 'Editorial blowout and layered movement showcase lit naturally inside JAS Tower.',
    objective: 'Establish equal female salon authority inside a modern unisex space.',
    benefit: 'Balances weekday women bookings alongside male appointments.',
    cta: 'Reserve your styling session on WhatsApp.',
  },
  {
    number: '03',
    title: 'Facial Care Education Carousel',
    pillar: 'Facial Services',
    concept: 'Step by step visual breakdown of cleansing, extraction, and barrier hydration rituals.',
    objective: 'Demystify professional facials for first time skincare clients.',
    benefit: 'Converts haircut regulars into recurring monthly facial visitors.',
    cta: 'Ask our WhatsApp desk which facial suits your skin.',
  },
  {
    number: '04',
    title: 'Meet Your Barbers & Stylists',
    pillar: 'Human Trust',
    concept: 'Warm personality portraits introducing named barbers, stylists, and their proudest looks.',
    objective: 'Eliminate anonymity and showcase real human craftspeople.',
    benefit: 'Creates personal trust before a client walks through the door.',
    cta: 'Request your favorite stylist by name when booking.',
  },
  {
    number: '05',
    title: 'Humidity & Hair Protection Guide',
    pillar: 'Education',
    concept: 'Five slide saveable guide on keeping salon blowouts crisp in coastal Karachi weather.',
    objective: 'Earn organic saves and shares that feed Meta discovery algorithms.',
    benefit: 'Reinforces specialist credibility over generic deal graphics.',
    cta: 'Save this guide for your next studio visit.',
  },
  {
    number: '06',
    title: 'Verified Client Voices & Stories',
    pillar: 'Social Proof',
    concept: 'Clean typographic guest quote cards paired directly with real transformation photography.',
    objective: 'Provide fast credibility for cold profile and ad clickers.',
    benefit: 'Shortens enquiry hesitation across both new male and female visitors.',
    cta: 'See live booking slots via our website link.',
  },
  {
    number: '07',
    title: 'For Him & For Her Session Bundles',
    pillar: 'Packages',
    concept: 'Value framed grooming and beauty pairings designed around occasions rather than bare markdowns.',
    objective: 'Lift average booking revenue while protecting premium positioning.',
    benefit: 'Replaces random discount flyers with structured package clarity.',
    cta: 'Tap WhatsApp for package availability today.',
  },
  {
    number: '08',
    title: 'Studio FAQs & JAS Tower Access',
    pillar: 'Conversion & GEO',
    concept: 'Clear graphic answering unisex suite privacy, parking, and hygiene standards at 12C.',
    objective: 'Remove unspoken hesitation before prospects send a message.',
    benefit: 'Delivers better qualified leads into WhatsApp Business API.',
    cta: 'Send Hi on WhatsApp for instant directions and timings.',
  },
];

export const REEL_IDEAS: ContentIdea[] = [
  {
    number: '01',
    title: '3 Second Hook Transformation Reveal',
    pillar: 'Transformation & Hook',
    hook: 'Wait until the scissor blend finishes on a three week overgrown crown.',
    execution: 'Tight pattern interrupt opening cut into crisp consultation, precision shear work, and dramatic mirror turn.',
    concept: 'Before and after haircut storytelling led by stylist voiceover.',
    objective: 'Maximize 3 second retention and shareability across DHA feeds.',
    benefit: 'Proves superior craft over phone filmed salon clips.',
    cta: 'Tap WhatsApp to claim this week chair slots.',
  },
  {
    number: '02',
    title: 'Trending Audio Stylist Reaction Meme',
    pillar: 'Memes & Humour',
    hook: 'The look your barber gives when you say take everything off then immediately regret it.',
    execution: 'Playful 9 second lip sync trend featuring senior barbers and stylists smiling naturally on floor.',
    concept: 'Relatable salon humour connecting personality with everyday groomers.',
    objective: 'Trigger rapid shares, DMs, and tag comments among local friends.',
    benefit: 'Builds magnetic personality and approachable brand warmth.',
    cta: 'Tag someone who always changes their mind in the chair.',
  },
  {
    number: '03',
    title: 'Women Blowout Seamless Spin Transition',
    pillar: "Women's Hair",
    hook: 'Three minutes from dull coastal frizz to glass finish volume.',
    execution: 'Unexpected brush snap visual transition moving seamlessly from towel dry to silk waves.',
    concept: 'High energy creative transition tailored for female beauty discovery.',
    objective: 'Expand local female reach ahead of Months 3 to 6 ad amplification.',
    benefit: 'Directly feeds women hair landing page enquiries.',
    cta: 'Book women hair styling via our website link in bio.',
  },
  {
    number: '04',
    title: 'Unscripted Client Mirror Reaction',
    pillar: 'Human Interaction',
    hook: 'Watching her see her new layers for the very first time.',
    execution: 'Natural microphone capture of genuine guest reaction plus candid stylist high five dialogue.',
    concept: 'Emotion driven social proof built around real client joy.',
    objective: 'Turn authentic human emotion into persuasive organic proof.',
    benefit: 'Converts hesitant onlookers faster than static brochures.',
    cta: 'Experience your own signature look at JAS Tower.',
  },
  {
    number: '05',
    title: 'Real Facial Recovery Calm Walkthrough',
    pillar: 'Facial Services',
    hook: 'What fifty minutes of deep skin recovery actually looks like inside JAS Tower.',
    execution: 'Sensory ASMR towel wrap, gentle steam mist, and clear skincare therapist explanation.',
    concept: 'Educating viewers on professional Facial results without hard selling.',
    objective: 'Grow recurring high margin Facial bookings across men and women.',
    benefit: 'Positions Facials cleanly for SEO and WhatsApp enquiries.',
    cta: 'Message Facial on WhatsApp to inspect skin options.',
  },
  {
    number: '06',
    title: 'Rapid Fire Barber & Stylist Q&A',
    pillar: 'Personality & Staff',
    hook: 'Asking our senior stylist the hairstyle trend Karachi needs to retire right now.',
    execution: 'Handheld dynamic studio walk along interviewing team members between client bookings.',
    concept: 'Candid staff opinions showcasing confidence, banter, and authority.',
    objective: "Mirror the recognizable warmth seen in benchmarks like Sajid's Salon.",
    benefit: 'Makes customers bond directly with named professionals.',
    cta: 'Which answer did you agree with? Comment below.',
  },
  {
    number: '07',
    title: 'Pattern Interrupt Myth Busting Haircare',
    pillar: 'Educational Entertainment',
    hook: 'Stop washing your hair right before stepping into this humidity without doing step two.',
    execution: 'Drop a towel into frame pattern interrupt followed by fast 25 second expert tip.',
    concept: 'Entertaining practical advice paired with dynamic framing.',
    objective: 'Hold viewer watch time past 15 seconds while earning saves.',
    benefit: 'Establishes specialist trust before asking for an appointment.',
    cta: 'Save this tip and share with someone fighting frizz.',
  },
  {
    number: '08',
    title: 'Before & After Beard & Face Framing',
    pillar: "Men's Grooming",
    hook: 'Most people ask for a sharp jawline beard when what they actually need is cheek balance.',
    execution: 'Side profile diagnostic chalk markings followed by razor crisp reveal.',
    concept: 'Educational transformation demonstrating consultative barbering.',
    objective: 'Attract executive clients willing to pay full studio rates.',
    benefit: 'Separates CUT & CO. from budget neighborhood trimmers.',
    cta: 'Tap link in bio for Men Grooming landing page.',
  },
  {
    number: '09',
    title: 'Behind the Scenes Opening Ritual',
    pillar: 'Brand Culture',
    hook: 'Inside the thirty minutes before our first client walks into 12C Al Murtaza.',
    execution: 'Crisp beat synced montage of blade sterilization, espresso pour, towel warming, and music check.',
    concept: 'Hospitality and hygiene storytelling highlighting salon discipline.',
    objective: 'Justify luxury unisex positioning visually without boasting.',
    benefit: 'Removes cleanliness doubts for first time female and facial guests.',
    cta: 'Drop by JAS Tower or book smoothly on WhatsApp.',
  },
  {
    number: '10',
    title: 'Trending Couple / Unisex Challenge Reel',
    pillar: 'Unisex Identity',
    hook: 'He wanted a clean skin fade and she wanted layered bounce under one roof.',
    execution: 'Split screen parallel studio timeline cutting back and forth to simultaneous finished reveal.',
    concept: 'Playful showcase proving dual excellence for both genders.',
    objective: 'Position CUT & CO. unmistakably as a premier unisex destination.',
    benefit: 'Unlocks couple and household dual bookings across DHA.',
    cta: 'Book both chairs together in one WhatsApp message.',
  },
  {
    number: '11',
    title: 'Overheard at CUT & CO. Desk Banter',
    pillar: 'Humour & Staff',
    hook: 'Real things overheard at our Al Murtaza reception this Friday evening.',
    execution: 'Lighthearted captioned audio series capturing genuine smiling conversations with regulars.',
    concept: 'Episodic relatable humor grounded in neighborhood salon life.',
    objective: 'Build recurring audience habit where followers look forward to episodes.',
    benefit: 'Transforms follower relationship from cold buyer to community regular.',
    cta: 'Visit Lane 1 this weekend and join the banter.',
  },
  {
    number: '12',
    title: 'Monthly Package & Booking Funnel Spot',
    pillar: 'Direct Response',
    hook: 'Your pre weekend haircut and Facial reset ready in one streamlined appointment.',
    execution: 'Fast hook plus transformation montage ending with clear website & WhatsApp API tap CTA.',
    concept: 'Conversion optimized video built for organic proof and Months 3 to 6 paid scaling.',
    objective: 'Generate direct WhatsApp booking confirmations cleanly.',
    benefit: 'Doubles as flagship retargeting creative when Meta Ads launch.',
    cta: 'Tap WhatsApp now for instant automated slot options.',
  },
];

export const CREATIVE_CAMPAIGNS = [
  {
    title: 'Hook & Transformation Stories',
    focus: 'Before and after hair and facial journeys anchored by bold 3 second pattern interrupt hooks.',
    impact: 'Stops passive thumb scrolling and proves technical excellence visually.',
  },
  {
    title: 'Faces Behind the Scissors',
    focus: 'Personality driven staff intros, chairside conversations, and relatable team humour.',
    impact: 'Creates genuine human warmth and named stylist demand.',
  },
  {
    title: 'Salon Memes & Trending Culture',
    focus: 'Timely adaptations of trending audio, haircut humor, and weekend grooming tropes.',
    impact: 'Expands free non follower reach and DM shares across Karachi youth.',
  },
  {
    title: 'Real Guest Reactions',
    focus: 'Candid post transformation mirror reveals and unscripted hospitality impressions.',
    impact: 'Supplies undeniable social proof before paid scaling activates.',
  },
  {
    title: 'The Facial & Skin Sanctuary',
    focus: 'Sensory skincare education and therapeutic calmness tailored to Karachi climate recovery.',
    impact: 'Drives high margin Facial enquiries across men and women.',
  },
  {
    title: 'For Her · Modern Unisex Equilibrium',
    focus: 'Dedicated silk blowouts, color care, and treatments proving premier women mastery.',
    impact: 'Captures balanced unisex revenue alongside men barbering.',
  },
  {
    title: 'Direct Funnel Showcases',
    focus: 'Clear bundle offers connected seamlessly to landing pages and WhatsApp Business API.',
    impact: 'Converts organic attention smoothly into scheduled studio visits.',
  },
];

export const META_AD_CAMPAIGNS = [
  {
    index: '01',
    name: 'Winning Hook Amplification',
    goal: 'Scale top organic Reels proven in Months 1 and 2 across practical DHA Phase 8 and Clifton radius.',
  },
  {
    index: '02',
    name: "Men's Grooming Funnel",
    goal: 'Targeted male reach routing directly to the Men Grooming landing page and WhatsApp API.',
  },
  {
    index: '03',
    name: "Women's Hair Services",
    goal: 'Segmented female creative showcasing blowouts, cuts, and treatments linked to booking flows.',
  },
  {
    index: '04',
    name: 'Facial Treatment Acquisition',
    goal: 'Service specific skincare creatives capturing high margin Facial enquiries locally.',
  },
  {
    index: '05',
    name: 'WhatsApp API Enquiry Ads',
    goal: 'Click to WhatsApp campaigns triggering instant welcome greetings and slot selection.',
  },
  {
    index: '06',
    name: 'Package & Bundle Conversion',
    goal: 'Grooming and beauty bundles lifting appointment value smoothly without deep markdowns.',
  },
  {
    index: '07',
    name: 'Warm Pixel & Reel Retargeting',
    goal: 'Serve social proof and reaction ads to landing page visitors and Reel viewers ready to book.',
  },
  {
    index: '08',
    name: 'Optimization & Creative Rotation',
    goal: 'Continuous A/B hook testing and budget reallocation because organic signals alone require active paid optimization.',
  },
];

export const PERFORMANCE_FUNNEL = [
  {
    stage: '01 · Build Organic Proof',
    title: 'Scroll Stopping Reels, Humour & Human Trust (M1 & M2)',
    detail:
      'Produce 12 Reels and 8 static posts monthly, testing hooks, memes, and human interactions while launching website landing pages.',
  },
  {
    stage: '02 · Capture Intention',
    title: 'Dedicated Service Landing Pages & Search SEO',
    detail:
      'Route social clicks and Karachi searchers onto tailored unisex service pages addressing questions, results, and studio access.',
  },
  {
    stage: '03 · Convert Automatically',
    title: 'WhatsApp Business API Instant Enquiry Flows',
    detail:
      'Instant welcome prompts, service menus, booking confirmations, and reminders eliminate slow manual reply leakage.',
  },
  {
    stage: '04 · Scale & Retain',
    title: 'Meta Ad Scaling (M3 to M6) & Follow Up Care',
    detail:
      'Amplify proven winning creatives through tested Meta campaigns paired with opt in WhatsApp follow ups and repeat visit reminders.',
  },
];

export const PERSONAL_BRANDING_DATA = {
  eyebrow: 'Personal Branding · Founder Credibility & Human Connection',
  headline: 'People Trust People Before They Trust Brands.',
  subheadline:
    'A salon is a deeply personal service business where guests trust professionals with their appearance. Positioning the owner as a recognizable, credible voice alongside the salon team transforms CUT & CO. from an Instagram service catalog into a human brand neighborhood clients trust before visiting.',
  businessVsPersonal: {
    businessAccount:
      'Communicates what CUT & CO. offers: haircuts, creative styling, grooming packages, and facial care.',
    personalBrand:
      'Communicates who stands behind CUT & CO., their verified expertise, their standards, and why guests can trust every chair.',
    benchmarkContext:
      "Market references such as Sajid's Salon show how visible leadership, recognizable faces, and genuine chairside rapport create human familiarity without relying solely on discounts. Personal branding works as a long term credibility and emotional trust engine rather than a promise of instant guaranteed conversion.",
  },
  whyItMatters: [
    'Build deeper emotional connection with DHA guests',
    'Humanize the brand beyond flyers and static photos',
    'Establish real authority and professional credibility',
    'Increase customer confidence before first visits',
    'Create warm familiarity prior to sitting in the chair',
    'Differentiate CUT & CO. unmistakably from local salons',
    'Cultivate a loyal audience and neighborhood community',
    'Strengthen instant brand recall across Karachi feeds',
    'Unlock organic discovery via personality led videos',
    'Reduce booking hesitation through visible leadership',
  ],
  humanizingElements: [
    'Founder led videos and relaxed studio conversations',
    'Personal introductions of individual barbers and stylists',
    'Authentic personalities and daily team culture on camera',
    'Real client consultations and candid chairside banter',
    'Unscripted guest mirror reactions and genuine smiles',
    'Behind the scenes prep, hygiene rituals, and openings',
    'Full real transformation journeys from diagnosis to finish',
    'Celebrating staff craft milestones and client appreciation',
    'Day to day Al Murtaza Commercial salon storytelling',
    'Relatable grooming humour without every post feeling like an ad',
  ],
  verifiedAchievements: {
    rule:
      'Integrity Guideline: Feature only verified qualifications, genuine milestones, and real studio achievements. Never invent awards, certifications, or experience. Shared to give clients transparent assurance, never to boast.',
    pillars: [
      'Professional Qualifications & Certifications',
      'Verified Years of Salon & Grooming Experience',
      'Specialist Technical Training & Craft Mastery',
      'Career Milestones & Studio Growth Moments',
      'Industry Recognitions, Honors & Collaborations',
      'Standout Client Transformations & Projects',
      'The Founding Journey & Why CUT & CO. Exists',
      'Real Challenges Overcome & Future Vision',
    ],
  },
  recurringSeries: [
    {
      name: 'The Person Behind CUT & CO. · Meet the Founder',
      detail:
        'Founder introduction, founding motivation, personal vision, and values guiding every salon visit.',
    },
    {
      name: 'The CUT & CO. Standard',
      detail:
        'Walking guests through studio hygiene, consultation rigor, service quality expectations, and hospitality.',
    },
    {
      name: 'Experience Speaks · Ask the Founder',
      detail:
        'Sharing verified industry insights, professional opinions, and honest answers to common haircut and styling questions.',
    },
    {
      name: 'Milestones & Achievements',
      detail:
        'Celebrating verifiable certifications, years of craft, recognitions, collaborations, and salon business milestones.',
    },
    {
      name: 'Behind the Chair & Behind the Business',
      detail:
        'Showing team craft expertise, day to day studio operations, hiring culture, and new campaign introductions.',
    },
    {
      name: 'Founder Reacts & Real Conversations',
      detail:
        'Reacting naturally to hair and grooming trends alongside candid dialogues with stylists and studio guests.',
    },
    {
      name: 'Lessons Behind the Business',
      detail:
        'Authentic reflections on operating lessons, overcoming industry hurdles, and building long term excellence.',
    },
  ],
  consultancyPillars: [
    'Founder Positioning & Personal Brand Identity',
    'Communication Direction & Personality Calibration',
    'Founder Led Content Pillars & Monthly Planning',
    'Verified Achievement & Journey Storytelling',
    'Scriptwriting & Studio Creative Direction',
    'On Camera Confidence & Delivery Coaching',
    'Video Presentation & Framing Guidance',
    'Thought Leadership & Industry Point of View',
    'Human Centric Storytelling Across Team & Guests',
    'Personal & Corporate CUT & CO. Brand Alignment',
  ],
  scopeBoundaryNote:
    'Rex Media guides this entire personal branding direction inside the existing monthly retainer and weaves founder led appearances comfortably into the agreed 12 Reels and 8 static posts per month. The founder does not need to act like an influencer or appear in every video: consistent, natural credibility comes first.',
  closingBanner: {
    primaryHeadline: 'People Connect With People Before They Connect With Businesses.',
    supportingBody:
      'CUT & CO. already possesses a prime DHA address and unisex capabilities. Adding a recognizable founder face, verified expertise, authentic staff warmth, and shared studio vision elevates the salon from another neighborhood listing into a brand clients recognize, relate to, and trust.',
    mantraOne: 'Build the Business. Humanize the Brand. Establish the Face Behind It.',
    mantraTwo: 'Show the People. Share the Journey. Establish Credibility. Build Trust.',
  },
};

export const CHAPTER_07_DATA = {
  eyebrow: 'Chapter 07 · Six Month Strategy: Organic Proof First, Then Paid Scaling',
  title: 'Build Organic Proof. Identify What Works. Then Scale Through Performance Marketing.',
  subtitle:
    'Launching paid ads straight onto phone filmed clips and missing landing pages burns budget. Months 1 and 2 establish production quality, human personality, website funnels, and creative winners so Months 3 to 6 paid media scales efficiently while still undergoing disciplined testing and optimization.',
  phases: [
    {
      phase: 'Months 1 & 2',
      title: 'Phase 01 · Build Organic Proof & Acquisition Infrastructure',
      summary:
        'Deploy 24 studio Reels and 16 static posts across Months 1 and 2 to build personality, test hooks and memes, gather genuine guest reactions, and launch the website, landing pages, SEO, and WhatsApp Business API.',
      deliverables: [
        '12 professionally directed Reels + 8 static art posts every month (20 monthly assets)',
        'Launch official 8 page website, 5 service landing pages, and Google Business Profile SEO',
        'Deploy WhatsApp Business API welcome, confirmation, reminder, and follow up flows',
        'Test scroll stopping hooks, relatable humour, trends, and human storytelling signals',
      ],
    },
    {
      phase: 'Months 3 & 4',
      title: 'Phase 02 · Launch Paid Acquisition Around Winning Proof',
      summary:
        'Use organic engagement signals and genuine proof from Months 1 and 2 to launch segmented Meta Ads across local DHA audiences, driving traffic to landing pages and WhatsApp enquiry flows.',
      deliverables: [
        'Service specific Meta ad sets for Men Grooming, Women Hair, and Facial care',
        'Dedicated landing page traffic and Click to WhatsApp enquiry campaigns',
        'Retargeting sequences reaching engaged Reel viewers and landing page visitors',
        'Ongoing paid creative testing and hook rotation without assuming automatic guaranteed returns',
      ],
    },
    {
      phase: 'Months 5 & 6',
      title: 'Phase 03 · Scale Winners, Optimize Funnels & Retain Clients',
      summary:
        'Double down on top performing creatives and service funnels while compounding local SEO authority, verified reviews, and WhatsApp reengagement to grow repeat chair bookings.',
      deliverables: [
        'Reallocate ad spend toward lowest cost per confirmed booking campaigns',
        'Continuous landing page conversion optimization and keyword expansion',
        'Consent based WhatsApp post visit follow ups and seasonal package reengagement',
        'Full six month attribution synthesis and scalable next quarter growth roadmap',
      ],
    },
  ],
  accountabilityPillars: [
    {
      index: '01',
      title: 'Attention & Scroll Stop Rate',
      metrics: 'Reach, Impressions, 3 Second Hook Retention, Watch Time, Saves, Shares',
      detail:
        'Validates whether studio hooks, memes, trends, and human warmth genuinely stop neighborhood feeds.',
    },
    {
      index: '02',
      title: 'Discovery & Owned Traffic',
      metrics: 'Profile Visits, Follower Growth, Landing Page Views, Google Business Actions',
      detail:
        'Measures how effectively organic content and SEO channel interested DHA residents onto owned landing pages.',
    },
    {
      index: '03',
      title: 'Enquiries & Acquisition Efficiency',
      metrics: 'WhatsApp API Enquiries, Booking Confirmations, Cost Per Enquiry, Retention Rate',
      detail:
        'Links digital creative and paid scaling directly to confirmed bookings while recognizing real world closing relies on salon pricing and hospitality.',
    },
  ],
};

export interface RetainerLineItem {
  code: string;
  service: string;
  benefit: string;
  monthlyPricePkr: number;
  priceLabel: string;
}

export const CHAPTER_08_DATA = {
  eyebrow: 'Chapter 08 · Commercial Proposal & Investment',
  title: 'Integrated Monthly Retainer · Acquisition Infrastructure & Personal Branding Included',
  subtitle:
    'Rex Media is not merely managing posts. This integrated PKR 275,000 monthly partnership builds your digital presence, website, landing pages, WhatsApp Business API workflows, studio video production, founder personal branding consultancy, search visibility, and paid scaling under one monthly scope.',
  monthlyRetainerPkr: 275000,
  monthlyRetainerLabel: 'PKR 275,000',
  durationMonths: 6,
  adMonths: 4,
  adBudgetMinPkr: 50000,
  adBudgetMaxPkr: 150000,
  deliverables: [
    {
      code: '01',
      service: 'Content Strategy, Hook Planning & Personal Branding Consultancy',
      benefit:
        'Scroll stopping editorial calendar plus founder positioning, achievement storytelling, scripting, and on camera guidance within agreed deliverables.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
    {
      code: '02',
      service: '8 Static / Art Posts Monthly',
      benefit:
        'Eight high craft graphics covering education, human spotlights, FAQs, social proof, and structured bundles.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
    {
      code: '03',
      service: '12 Professionally Produced Reels Monthly',
      benefit:
        'Twelve hook led vertical Reels combining transformations, founder insights, staff personalities, trends, memes, and guest reactions.',
      monthlyPricePkr: 60000,
      priceLabel: 'PKR 60,000',
    },
    {
      code: '04',
      service: 'Studio Photography & Video Direction',
      benefit:
        'On site JAS Tower production replacing casual phone footage with directed lighting, audio, and framing.',
      monthlyPricePkr: 40000,
      priceLabel: 'PKR 40,000',
    },
    {
      code: '05',
      service: 'Social Media Management and SMO',
      benefit:
        'Bio funnel optimization, Highlights rebuild, cohesive Reel covers, posting cadence, and active community care.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
    {
      code: '06',
      service: 'Performance Marketing & Paid Scaling (M3 to M6)',
      benefit:
        'Months 3 to 6 Meta ad testing, local audience targeting, landing page traffic, and retargeting amplification.',
      monthlyPricePkr: 25000,
      priceLabel: 'PKR 25,000',
    },
    {
      code: '07',
      service: 'Local SEO and GEO Optimization',
      benefit:
        'Search authority targeting unisex salon, Men Haircut, Women Hair Salon, Facial in Karachi, and Google Maps.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
    {
      code: '08',
      service: 'Official Website, 5 Landing Pages & Ongoing Care',
      benefit:
        'New website build with 5 dedicated service landing pages and conversion funnels plus monthly security maintenance.',
      monthlyPricePkr: 40000,
      priceLabel: 'PKR 40,000',
    },
    {
      code: '09',
      service: 'WhatsApp Business API Integration & Workflows',
      benefit:
        'Approved API setup for instant replies, booking confirmations, reminders, follow ups, and opt in retention.',
      monthlyPricePkr: 10000,
      priceLabel: 'PKR 10,000',
    },
    {
      code: '10',
      service: 'Analytics and Commercial Attribution Reporting',
      benefit:
        'Monthly scorecard tying hook retention, landing page traffic, WhatsApp leads, and paid efficiency to outcomes.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
  ] as RetainerLineItem[],
  adBudgetScenarios: [
    {
      tier: 'Starter Testing Tier',
      monthlyAmount: 'PKR 50,000 / month',
      scopeLabel: 'Monthly Media Spend (Months 3 to 6)',
      note: 'Focused DHA radius testing amplifying highest saving Months 1 and 2 Reel winners.',
    },
    {
      tier: 'Growth Scaling Tier',
      monthlyAmount: 'PKR 100,000 / month',
      scopeLabel: 'Monthly Media Spend (Months 3 to 6)',
      note: 'Balanced spend across Men Grooming, Women Hair, Facial landing pages, and warm retargeting.',
    },
    {
      tier: 'Aggressive Capture Tier',
      monthlyAmount: 'PKR 150,000 / month',
      scopeLabel: 'Monthly Media Spend (Months 3 to 6)',
      note: 'High frequency DHA & Clifton market capture with seasonal package scaling and full funnel coverage.',
    },
  ],
  optionalAddOns: [
    {
      title: 'Third Party WhatsApp API Provider & Conversation Charges',
      note: 'Official Meta conversation fees and middleware platform subscriptions billed directly at actuals.',
    },
    {
      title: 'Influencer & Creator Seeding Coordination',
      note: 'Custom quotation required depending on Karachi creator tier and shoot deliverables.',
    },
    {
      title: 'In Salon Print Menus & Custom Reception Signage',
      note: 'Custom quotation required for physical collateral design and print production.',
    },
  ],
  clientResponsibilities: [
    'Grant collaborator access to Instagram, Meta Business Suite, Google Business Profile, and WhatsApp Business registration.',
    'Coordinate scheduled monthly studio shoot windows at JAS Tower including founder segments, stylists, barbers, facial specialists, and guests.',
    'Maintain prompt front desk handoff for escalated WhatsApp Business API conversations and chair confirmations.',
    'Fund Meta ad spend directly starting Month 3 (PKR 50,000 to PKR 150,000 monthly) plus any separate third party domain, hosting, WhatsApp API provider, or messaging fees.',
  ],
  closingManifesto:
    'Rex Media is not simply offering isolated posts or basic account maintenance. Within this PKR 275,000 monthly partnership, we build CUT & CO. complete digital presence, founder led personal branding consultancy, human first studio identity, conversion funnel infrastructure, WhatsApp Business API automation, and scalable customer acquisition system.',
  closingStatement: 'Build Organic Proof. Humanize the Brand. Scale With Conviction.',
};
