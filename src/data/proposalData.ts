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
  industry: 'Unisex Salon · Haircuts, Styling & Luxury Facials',
  positioningStatement: 'More Than a Haircut. It is Your Signature Look.',
  address: 'JAS Tower, 12C, Al Murtaza Commercial Lane 1, DHA Phase 8, Karachi, Pakistan',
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
    bioLine: 'Cut and Co | Unisex Salon · Modern haircuts, creative styling & luxury facials for all.',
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
  { id: 'chapter-02', number: '02', navLabel: 'Audit', title: 'Brand Audit & Revenue Leaks' },
  { id: 'chapter-03', number: '03', navLabel: 'Rivals', title: 'Karachi Competitive Landscape' },
  { id: 'chapter-04', number: '04', navLabel: 'Architecture', title: 'Core Growth Architecture' },
  { id: 'chapter-05', number: '05', navLabel: 'Search & Web', title: 'Search, Reviews & Website Conversion' },
  { id: 'chapter-06', number: '06', navLabel: 'Content & Ads', title: 'Content Studio, Campaigns & Paid Growth' },
  { id: 'chapter-07', number: '07', navLabel: 'Roadmap', title: 'Six Month Roadmap & Accountability' },
  { id: 'chapter-08', number: '08', navLabel: 'Investment', title: 'Investment, Deliverables & Order Growth' },
];

export const CHAPTER_01_DATA = {
  eyebrow: 'Chapter 01 · The Urgent Wake Up',
  headline:
    'With 152 posts published from JAS Tower, why are DHA Phase 8 clients still booking slower rivals down the lane?',
  subheadline:
    'CUT & CO. already delivers unisex haircuts, creative styling, and luxury facials inside a prime Al Murtaza Commercial address. Yet 356 followers, discount first highlights, and no central website let surrounding salons capture high intent search and social demand every single day.',
  waitingCosts: [
    {
      index: '01',
      title: 'Unisex Demand Split in Half',
      detail:
        'Without distinct visual journeys for both men grooming and women beauty services, prospective clients assume the studio serves only one segment and book elsewhere.',
    },
    {
      index: '02',
      title: 'Discount First Brand Erosion',
      detail:
        'Leading Instagram Highlights with Discounts and Deals trains neighborhood traffic to wait for markdowns instead of booking signature facials and full styling packages.',
    },
    {
      index: '03',
      title: 'Zero Search & Maps Capture',
      detail:
        'When residents near Al Murtaza Commercial search unisex salon DHA Phase 8 or luxury facial near me, competitors with websites and structured SEO absorb the intent.',
    },
    {
      index: '04',
      title: 'Leaked Profile Conversations',
      detail:
        'Visitors landing on @cutandcopk see 152 posts without a dedicated booking landing page, service menu, or instant WhatsApp appointment funnel.',
    },
  ],
  businessGains: [
    {
      index: '01',
      title: 'Unified Luxury Unisex Authority',
      detail:
        'Elevate CUT & CO. under a clear positioning pillar across both male grooming clients and female beauty and facial guests.',
    },
    {
      index: '02',
      title: 'Twenty Four Monthly Studio Assets',
      detail:
        'Twelve editorial static posts and twelve Reels produced inside your actual JAS Tower studio every month so trust compounds visually.',
    },
    {
      index: '03',
      title: 'Central Conversion Flagship',
      detail:
        'Launch an eight page website engineered for mobile WhatsApp bookings, Google Maps directions, and structured SEO and GEO discoverability.',
    },
    {
      index: '04',
      title: 'Sequenced Paid Acquisition',
      detail:
        'Build organic proof in Months 1 and 2, then scale targeted Meta campaigns in Months 3 to 6 around proven service winners.',
    },
  ],
};

export const CHAPTER_02_DATA = {
  eyebrow: 'Chapter 02 · Brand Audit & Revenue Leaks',
  title: 'What CUT & CO. Already Built vs What Is Leaking Revenue Today',
  subtitle:
    'Account audit grounded in public profile metrics (152 posts, 356 followers, 4 following) and Instagram Insights verification queued for onboarding.',
  strengths: [
    {
      title: 'Prime DHA Phase 8 Commercial Address',
      detail:
        'Situated at JAS Tower 12C, Al Murtaza Commercial Lane 1, placing CUT & CO. inside one of Karachi highest footfall premium grooming corridors.',
    },
    {
      title: 'Clear Dual Audience Unisex Proposition',
      detail:
        'Positioned for both women and men across modern haircuts, creative styling, hairwash rituals, and luxury facials under one roof.',
    },
    {
      title: 'Crisp Minimalist Monogram Identity',
      detail:
        'Clean monochrome circular logo and bright architectural interior create an immediate contemporary foundation without needing a rebrand.',
    },
    {
      title: 'Consistent 152 Post Publishing Effort',
      detail:
        'Existing archive proves internal willingness to share salon activity, studio clips, and service packages.',
    },
  ],
  leaks: [
    {
      title: 'Bio & CTA Conversion Friction',
      detail:
        'Bio communicates services and address clearly, yet lacks an owned website booking link, structured WhatsApp tap action, and clear unisex split navigation.',
    },
    {
      title: 'Unstructured Highlight Hierarchy',
      detail:
        'Highlights open with Discounts before Haircut, Skin Care, For Her, Deals, and For Him, anchoring price sensitivity before craft value.',
    },
    {
      title: 'Feed Consistency & Reel Cover Gaps',
      detail:
        'Static package frames alternate with candid interior Reels lacking unified editorial covers, spoken hooks, or transformation storytelling.',
    },
    {
      title: 'No Public Website or Insights Loop',
      detail:
        'Reach, saves, watch time, and profile taps must be audited directly through Instagram Insights upon onboarding and paired with pixel tracking.',
    },
  ],
  auditRecommendations: [
    {
      area: 'Instagram Bio',
      action:
        'Rewrite bio around Signature Look positioning, unisex craft, JAS Tower DHA Phase 8 pin, and direct WhatsApp plus website booking link.',
    },
    {
      area: 'Story Highlights',
      action:
        'Reorder into Book Now, For Her, For Him, Facials, Transformations, Inside Studio, and Client Reviews.',
    },
    {
      area: 'Reel Covers & Visual Grid',
      action:
        'Standardize minimalist monochrome and deep teal cover typography so every video sits cohesively inside the profile grid.',
    },
    {
      area: 'Post Onboarding Insights Audit',
      action:
        'Audit non follower reach, retention curves, saves, shares, and profile conversion rates inside native Instagram Insights without fabricating baseline figures.',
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
  eyebrow: 'Chapter 03 · Karachi Competitive Landscape',
  title: 'Five Verified DHA Phase 8 & Karachi Rivals Evaluated',
  subtitle:
    'Verified business details across Zulfiqar, Al Murtaza Commercial, and Khayaban e Shaheen. Follower and revenue estimates are never fabricated; observations reflect public digital footprint, web presence, and service positioning.',
  competitors: [
    {
      name: "Sajid's · The Premium Salon",
      area: 'Plot 14C/II, Lane 1, Zulfiqar & Al Murtaza Commercial, DHA Phase 8',
      positioning: 'Established premium men grooming salon in the immediate commercial lane.',
      strengths: 'Strong directory visibility, neighborhood name recognition, and wedding groom packages.',
      weaknesses: 'Primarily male focused identity with limited unisex lifestyle storytelling or modern facial editorial.',
      counterStrategy:
        'Own modern unisex appeal on Lane 1 by pairing sharp men grooming Reels with women styling and luxury facial suites.',
    },
    {
      name: 'NEX by Farhan',
      area: 'Plot 37C, Zulfiqar Avenue, DHA Phase 8',
      positioning: 'Luxury men grooming lounge with celebrity clients and private wash bar aesthetic.',
      strengths: 'Dedicated custom website, strong appointment phone routing, and aspirational studio photography.',
      weaknesses: 'Positioned exclusively as a men studio, leaving female and couple appointments unaddressed.',
      counterStrategy:
        'Match their digital polish with an eight page website and transformation Reels while welcoming both men and women.',
    },
    {
      name: 'Extans By Shahid',
      area: 'Building 26C, 8th Street, Al Murtaza Commercial, DHA Phase 8',
      positioning: 'High visibility men grooming and spa studio frequented by media figures.',
      strengths: 'Dedicated domain, broad grooming and spa menu, and celebrity social proof.',
      weaknesses: 'Heavy celebrity orientation can feel less approachable for everyday neighborhood skincare and unisex styling.',
      counterStrategy:
        'Lead with relatable real client transformations, transparent salon walkthroughs, and local facial education.',
    },
    {
      name: 'SOHO Salon',
      area: '50C, Lane 2, Zulfiqar & Al Murtaza Commercial, DHA Phase 8',
      positioning: 'Upscale beauty and styling club emphasizing women hair, makeup, and spa packages.',
      strengths: 'Strong female beauty positioning and multi service salon spa packages right nearby.',
      weaknesses: 'Primarily female oriented with less unified visibility across contemporary men fades and unisex care.',
      counterStrategy:
        'Position CUT & CO. as the contemporary unisex alternative where both women blowouts and men precision cuts shine equally.',
    },
    {
      name: 'Toni & Guy · DHA Phase 8',
      area: '139C, Khayaban e Shaheen, DHA Phase 8',
      positioning: 'International unisex salon franchise offering structured cuts, color, keratin, and skin care.',
      strengths: 'Established website booking experience, international brand equity, and strong Google Maps search presence.',
      weaknesses: 'Corporate franchise feel and higher legacy pricing structure with less personalized neighborhood warmth.',
      counterStrategy:
        'Capture value conscious luxury guests through intimate JAS Tower hospitality, founder led Reels, and local SEO.',
    },
  ] as CompetitorProfile[],
  marketGapSummary:
    'Verified DHA Phase 8 salons split sharply between men only lounges and women only beauty parlors, or carry rigid international franchise branding. CUT & CO. can claim the distinct space of an editorial, modern unisex studio combining precision barbering, women hair artistry, and luxury facials.',
};

export const CHAPTER_05_DATA = {
  eyebrow: 'Chapter 05 · Search, Reviews & Direct Website Conversion',
  title: 'Capturing High Intent Local Clients Already Searching in Karachi',
  subtitle:
    'Social reels spark demand, while SEO, Generative Engine Optimization, and an owned website convert active neighborhood searches into scheduled visits.',
  seoKeywords: [
    'Best unisex salon in Karachi',
    'Best salon in DHA Karachi',
    'Men haircut near me',
    'Women hair salon DHA',
    'Facial treatment in Karachi',
    'Professional hair styling Karachi',
    'Barber shop near me',
    'Luxury salon DHA Phase 8',
  ],
  pillars: [
    {
      index: '01',
      title: 'Local SEO & Google Business Profile',
      description:
        'Technical SEO, Google Search Console indexing, consistent NAP citations for JAS Tower 12C, mobile speed optimization, compressed imagery, and category tuning on Google Business Profile so active searchers find CUT & CO. directly on Maps.',
      highlights: [
        'Dedicated location and service landing pages',
        'Structured review generation workflow after visits',
        'Zero broken citations across Karachi directories',
      ],
    },
    {
      index: '02',
      title: 'Generative Engine Optimization (GEO)',
      description:
        'Prepare CUT & CO. so AI powered discovery engines accurately read your unisex positioning, facial specialties, and DHA Phase 8 location without promising unverified algorithmic rankings.',
      highlights: [
        'LocalBusiness JSON LD structured schema markup',
        'Clear service explanations and customer FAQs',
        'Consistent cross platform citations and authentic reviews',
      ],
    },
    {
      index: '03',
      title: 'Eight Page Website & Ongoing Care',
      description:
        'Included inside the monthly retainer as the initial build deliverable, followed by monthly technical monitoring, backups, security checks, broken link audits, and continuous conversion refinement.',
      highlights: [
        'Home, About Us, Services, Pricing & Packages',
        'Our Team, Gallery & Transformations, Contact & Booking',
        'Click to call, Google Maps embed, and direct WhatsApp links',
      ],
    },
  ],
  websitePages: [
    '01. Home',
    '02. About Us',
    '03. Services',
    '04. Pricing & Packages',
    '05. Our Team',
    '06. Gallery & Transformations',
    '07. Contact & Location',
    '08. Appointment Booking',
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
    title: 'Men Grooming Craft',
    pillar: 'Men Grooming',
    concept: 'Clean editorial breakdown of precision fade architecture and beard symmetry.',
    objective: 'Establish technical authority with male professionals in DHA.',
    benefit: 'Increases full cut and beard combo bookings over bare trims.',
    cta: 'Message to reserve your chair at JAS Tower.',
  },
  {
    number: '02',
    title: 'Women Hair Artistry',
    pillar: 'Women Beauty & Hair',
    concept: 'Glossy blowout and layered movement showcase framed against warm stone.',
    objective: 'Reintroduce CUT & CO. strongly to female salon clientele.',
    benefit: 'Balances client mix across weekdays and weekend events.',
    cta: 'Tap WhatsApp for a styling consultation.',
  },
  {
    number: '03',
    title: 'Signature Facial Ritual',
    pillar: 'Skin & Facial Care',
    concept: 'Step by step visual guide to luxury facial hydration and pore care.',
    objective: 'Educate followers on high margin skincare treatments.',
    benefit: 'Converts haircut visitors into repeat facial guests.',
    cta: 'Ask about this week facial slot availability.',
  },
  {
    number: '04',
    title: 'Haircut of the Month',
    pillar: 'Men & Women',
    concept: 'Monthly hero silhouette highlighting face shape pairing for Karachi climate.',
    objective: 'Give hesitant clients a concrete style reference to request.',
    benefit: 'Accelerates consultation clarity and repeat visits.',
    cta: 'Save this look for your next salon visit.',
  },
  {
    number: '05',
    title: 'Haircare Educational Carousel',
    pillar: 'Education',
    concept: 'Five slide guide on protecting treated hair from humidity and heat styling.',
    objective: 'Drive saves and shares as organic discovery signals.',
    benefit: 'Positions stylists as trusted advisors rather than discount sellers.',
    cta: 'Save this guide and share with a friend.',
  },
  {
    number: '06',
    title: 'Meet the Team',
    pillar: 'Brand Experience',
    concept: 'Editorial portraits of senior stylists, barbers, and skin therapists with specialties.',
    objective: 'Humanize the JAS Tower studio before a guest first visit.',
    benefit: 'Lowers first time appointment anxiety for new female and male guests.',
    cta: 'Request your preferred specialist when booking.',
  },
  {
    number: '07',
    title: 'Verified Client Voices',
    pillar: 'Social Proof',
    concept: 'Minimalist typographic review cards paired with real service context.',
    objective: 'Reinforce reliability and hygiene standards.',
    benefit: 'Shortens consideration cycle for ad and search traffic.',
    cta: 'Read full studio reviews via Google Maps.',
  },
  {
    number: '08',
    title: 'Grooming & Beauty Packages',
    pillar: 'Value Bundling',
    concept: 'Curated For Him and For Her session pairings instead of steep price cuts.',
    objective: 'Lift average appointment value sustainably.',
    benefit: 'Protects margins while delivering clear multi service convenience.',
    cta: 'Book a complete session on WhatsApp.',
  },
  {
    number: '09',
    title: 'Seasonal Studio Offers',
    pillar: 'Conversion',
    concept: 'Structured monthly featured pairing with clear scope and scheduling window.',
    objective: 'Create timely reasons to book midweek slots.',
    benefit: 'Smooths quieter Monday to Thursday chair utilization.',
    cta: 'Reserve a weekday appointment directly.',
  },
  {
    number: '10',
    title: 'Salon Frequently Asked Questions',
    pillar: 'Trust & GEO',
    concept: 'Clear answers on unisex privacy, facial skin types, and parking at JAS Tower.',
    objective: 'Remove practical doubts before people message.',
    benefit: 'Improves lead quality arriving in WhatsApp DMs.',
    cta: 'Message our desk with any custom question.',
  },
  {
    number: '11',
    title: 'Inside the CUT & CO. Experience',
    pillar: 'Brand Experience',
    concept: 'Architectural photo essay of the wash bar, lighting, tools, and ambience.',
    objective: 'Justify premium neighborhood positioning visually.',
    benefit: 'Differentiates from crowded budget parlors.',
    cta: 'Visit Lane 1, Al Murtaza Commercial today.',
  },
  {
    number: '12',
    title: 'Monthly Signature Campaign',
    pillar: 'Campaign Anchor',
    concept: 'Hero visual tying together the monthly creative theme across Reels and ads.',
    objective: 'Anchor paid retargeting and seasonal recall.',
    benefit: 'Creates cohesive brand memory across Karachi.',
    cta: 'Book your signature look via link in bio.',
  },
];

export const REEL_IDEAS: ContentIdea[] = [
  {
    number: '01',
    title: 'Men Haircut Transformation',
    pillar: 'Men Grooming',
    hook: 'Why most fades lose shape after four days and how structure fixes it.',
    execution: 'Crisp consultation clip, scissor work closeups, slow reveal in daylight.',
    concept: 'Consultation led before and after cut transformation.',
    objective: 'Showcase technical precision to local male viewers.',
    benefit: 'Drives high intent haircut enquiries.',
    cta: 'Send a DM to book your cut.',
  },
  {
    number: '02',
    title: 'Women Hair Transformation',
    pillar: 'Women Beauty & Hair',
    hook: 'Restoring movement and shine without sacrificing length.',
    execution: 'Wash bar prep, round brush blowout, mirror spin reveal.',
    concept: 'Full women styling and treatment arc inside the studio.',
    objective: 'Build awareness among DHA female salon goers.',
    benefit: 'Increases women styling and treatment share.',
    cta: 'Tap WhatsApp to schedule your blowout.',
  },
  {
    number: '03',
    title: 'Inside CUT & CO.',
    pillar: 'Brand Experience',
    hook: 'Thirty seconds inside Al Murtaza Commercial calmest unisex studio.',
    execution: 'Smooth architectural walkthrough from JAS Tower entrance to chairs.',
    concept: 'Atmospheric brand tour introducing both male and female zones.',
    objective: 'Build immediate familiarity with first time visitors.',
    benefit: 'Eliminates uncertainty around salon environment.',
    cta: 'Find us on Lane 1 via Google Maps.',
  },
  {
    number: '04',
    title: 'The Perfect Fade',
    pillar: 'Men Grooming',
    hook: 'Three details that separate a sharp blend from a rushed cut.',
    execution: 'Macro clipper passes, comb tension, clean neck finish.',
    concept: 'Craft breakdown highlighting senior barber discipline.',
    objective: 'Appeal to detail oriented grooming clients.',
    benefit: 'Supports premium pricing without discounting.',
    cta: 'Save for your next grooming session.',
  },
  {
    number: '05',
    title: 'Luxury Facial Experience',
    pillar: 'Skin & Facial Care',
    hook: 'What forty five minutes of skin recovery feels like after Karachi dust.',
    execution: 'Warm towel steam, serum application, calm suite lighting.',
    concept: 'Sensory walkthrough of the luxury facial suite.',
    objective: 'Convert skincare curious followers into bookings.',
    benefit: 'Grows non haircut recurring revenue.',
    cta: 'Message Facials to book a consultation.',
  },
  {
    number: '06',
    title: 'Meet the Professionals',
    pillar: 'Brand Experience',
    hook: 'Who actually holds the scissors when you sit in our chair.',
    execution: 'Short stylist portrait interviews layered over live chair work.',
    concept: 'Personality and craft spotlight on lead specialists.',
    objective: 'Create personal trust with the talent behind the brand.',
    benefit: 'Encourages loyal repeat bookings with named stylists.',
    cta: 'Ask for our specialists when reserving.',
  },
  {
    number: '07',
    title: 'Hairwash to Final Styling',
    pillar: 'Service Journey',
    hook: 'Every great style starts properly at the wash basin.',
    execution: 'Seamless transition cuts from scalp massage to finished blow dry.',
    concept: 'End to end ritual highlighting care at every touchpoint.',
    objective: 'Demonstrate unhurried hospitality standards.',
    benefit: 'Elevates perceived session value for both genders.',
    cta: 'Experience the full ritual this week.',
  },
  {
    number: '08',
    title: 'Real Customer Reaction',
    pillar: 'Social Proof',
    hook: 'Unscripted mirror reveal after a complete studio refresh.',
    execution: 'Natural reaction audio paired with before and after frames.',
    concept: 'Authentic emotion captured in chair after styling.',
    objective: 'Provide credible proof for cold Meta Ads traffic.',
    benefit: 'Builds rapid confidence among undecided prospects.',
    cta: 'Book your own transformation via bio link.',
  },
  {
    number: '09',
    title: 'Which Hairstyle Suits You?',
    pillar: 'Education',
    hook: 'Choosing between textured crop and classic side part for your jawline.',
    execution: 'Split screen visual comparison narrated by lead stylist.',
    concept: 'Interactive style pairing advice driving comment engagement.',
    objective: 'Spark comments and saves from local audiences.',
    benefit: 'Positions CUT & CO. as consultative experts.',
    cta: 'Comment your hair type for a tip.',
  },
  {
    number: '10',
    title: 'A Day at CUT & CO.',
    pillar: 'Brand Experience',
    hook: 'Opening lights on, tools sanitized, first bookings arriving.',
    execution: 'Fast paced morning prep to evening glow studio diary.',
    concept: 'Documentary snapshot of cleanliness and daily energy.',
    objective: 'Reinforce hygiene, discipline, and professionalism.',
    benefit: 'Strengthens brand recall across repeat viewers.',
    cta: 'Drop by JAS Tower or book ahead.',
  },
  {
    number: '11',
    title: 'Men vs Women Haircare',
    pillar: 'Education',
    hook: 'Two daily habits both men and women get wrong in humid weather.',
    execution: 'Dual stylist alternating dialogue in clean studio lighting.',
    concept: 'Playful educational split reinforcing unisex expertise.',
    objective: 'Attract both male and female audiences in one asset.',
    benefit: 'Maximizes shared household awareness in DHA.',
    cta: 'Share with someone who needs this.',
  },
  {
    number: '12',
    title: 'Monthly Signature Offer',
    pillar: 'Conversion',
    hook: 'This month curated pairing for hair and skin renewal.',
    execution: 'Three crisp service clips ending with clear WhatsApp booking frame.',
    concept: 'Direct response video designed for organic and ad amplification.',
    objective: 'Drive measurable WhatsApp appointment conversations.',
    benefit: 'Fills targeted calendar windows cleanly.',
    cta: 'Tap WhatsApp now to check today slots.',
  },
];

export const CREATIVE_CAMPAIGNS = [
  {
    title: 'The Transformation Series',
    focus: 'Real customer before and after journeys showing consultation through mirror reveal.',
    impact: 'Proves real studio skill visually to cold prospects.',
  },
  {
    title: 'Barber Behind the Chair',
    focus: 'Close range masterclasses spotlighting clipper control, scissor work, and precision.',
    impact: 'Establishes technical authority above discount barbershops.',
  },
  {
    title: 'The CUT & CO. Experience',
    focus: 'Sensory story of arrival, scalp wash ritual, styling craft, and studio hospitality.',
    impact: 'Justifies luxury positioning in DHA Phase 8.',
  },
  {
    title: 'What is Your Style?',
    focus: 'Interactive side by side style comparisons answering face shape questions.',
    impact: 'Boosts comments, saves, and algorithmic discovery.',
  },
  {
    title: 'Real Customers, Real Reviews',
    focus: 'Authentic post service reactions and client words from JAS Tower guests.',
    impact: 'Builds immediate credibility for search and ad traffic.',
  },
  {
    title: 'The Beauty Edit',
    focus: 'Dedicated women hair transformations, silk blowouts, and treatment spotlights.',
    impact: 'Expands female clientele share across DHA and Clifton.',
  },
  {
    title: 'The Grooming Guide',
    focus: 'Practical skincare and hair maintenance education tailored for both men and women.',
    impact: 'Increases repeat visit frequency and facial add ons.',
  },
];

export const META_AD_CAMPAIGNS = [
  { index: '01', name: 'Local Brand Awareness', goal: 'Introduce JAS Tower studio within practical DHA Phase 8 travel radius.' },
  { index: '02', name: 'Men Grooming Services', goal: 'Segmented male reach showcasing precision fades, cuts, and beard work.' },
  { index: '03', name: 'Women Hair & Beauty', goal: 'Dedicated female audience creative highlighting blowouts, styling, and care.' },
  { index: '04', name: 'Facial & Skincare Treatments', goal: 'High margin skin renewal campaigns targeting local lifestyle segments.' },
  { index: '05', name: 'WhatsApp Appointment Enquiries', goal: 'Direct click to WhatsApp messaging funnels with prefilled booking prompts.' },
  { index: '06', name: 'Grooming & Beauty Packages', goal: 'Curated multi service bundles lifting average client spend without deep markdowns.' },
  { index: '07', name: 'Warm Audience Retargeting', goal: 'Re engage Reel viewers, website visitors, and Instagram engagers ready to book.' },
  { index: '08', name: 'Seasonal & Event Campaigns', goal: 'Timely Eid, wedding, and weekend calendar capture around peak local demand.' },
];

export const PERFORMANCE_FUNNEL = [
  {
    stage: '01 · Discover',
    title: 'High Reach Local Reels & Geo Searches',
    detail: 'Neighborhood residents discover CUT & CO. through creative Reels, Maps listings, and local brand awareness ads.',
  },
  {
    stage: '02 · Consider',
    title: 'Editorial Grid, Reviews & Service Clarity',
    detail: 'Prospects explore @cutandcopk highlights, stylist craft, real reviews, and the bespoke website service menu.',
  },
  {
    stage: '03 · Visit / Enquire',
    title: 'Direct WhatsApp, Call & Map Navigation',
    detail: 'One tap WhatsApp booking, click to call desk routing, and JAS Tower directions turn interest into scheduled chairs.',
  },
  {
    stage: '04 · Measure & Optimise',
    title: 'Monthly Attribution & Creative Scaling',
    detail: 'Rex Media reviews watch time, saves, website visits, WhatsApp enquiries, and cost per enquiry to scale winners.',
  },
];

export const CHAPTER_07_DATA = {
  eyebrow: 'Chapter 07 · Six Month Roadmap & Commercial Accountability',
  title: 'Why Foundation Precedes Paid Acceleration',
  subtitle:
    'Launching Meta Ads before fixing feed authority, Reel covers, Highlights, and a central website wastes ad spend on leaky destinations. Months 1 and 2 build organic trust and conversion readiness so Months 3 to 6 paid media scales efficiently.',
  phases: [
    {
      phase: 'Months 1 & 2',
      title: 'Phase 01 · Organic Growth & Conversion Foundation',
      summary:
        'Establish positioning, audit Insights, launch the eight page website, optimize Google Business Profile, and produce forty eight studio content pieces across Months 1 and 2.',
      deliverables: [
        'Instagram bio, Highlights, and Reel cover architecture overhaul',
        'Eight page website build, LocalBusiness schema, and GBP optimization',
        'Twelve static posts plus twelve Reels monthly building an organic proof library',
        'Baseline creative testing to identify highest saving and watch time formats',
      ],
    },
    {
      phase: 'Months 3 & 4',
      title: 'Phase 02 · Performance Launch & Segmented Testing',
      summary:
        'Activate Meta Ads around top organic winners with dedicated Men Grooming, Women Hair & Beauty, and Luxury Facial ad sets aimed directly at WhatsApp enquiries.',
      deliverables: [
        'Controlled testing budget across practical DHA Phase 8 and Clifton radius',
        'Separate creative tracks and offers for male and female salon audiences',
        'Retargeting sequences serving Reel viewers and website visitors',
        'Weekly creative rotation and cost per WhatsApp enquiry tracking',
      ],
    },
    {
      phase: 'Months 5 & 6',
      title: 'Phase 03 · Scale Winners, Packages & Retention',
      summary:
        'Concentrate advertising budget onto highest converting services while expanding SEO authority, Google review momentum, and repeat package loyalty.',
      deliverables: [
        'Scale top performing ad sets and seasonal package campaigns',
        'Continuous website optimization and local keyword expansion',
        'Repeat visit retention messaging and package upgrades at checkout',
        'Full six month attribution review and next quarter growth blueprint',
      ],
    },
  ],
  accountabilityPillars: [
    {
      index: '01',
      title: 'Attention',
      metrics: 'Reach, Impressions, Reel Views, Video Watch Time, Saves, Shares',
      detail: 'Measures whether creative actually captures and holds local DHA attention instead of scrolling past.',
    },
    {
      index: '02',
      title: 'Discovery',
      metrics: 'Profile Visits, Follower Growth, Website Visits, Google Business Profile Actions',
      detail: 'Tracks how many curious viewers actively inspect CUT & CO. services, location, and studio proof.',
    },
    {
      index: '03',
      title: 'Commercial Outcomes',
      metrics: 'WhatsApp Enquiries, Appointment Enquiries, Cost Per Lead, Ad Spend Efficiency',
      detail: 'Connects creative and media decisions directly to real booking conversations while acknowledging performance depends on offer, pricing, and salon experience.',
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
  title: 'Integrated Six Month Retainer & Transparent Allocation',
  subtitle:
    'One unified monthly partnership covering strategy, studio production, social management, website build and care, SEO, GEO, paid media management, and analytics.',
  monthlyRetainerPkr: 275000,
  monthlyRetainerLabel: 'PKR 275,000',
  durationMonths: 6,
  sixMonthRetainerPkr: 1650000,
  sixMonthRetainerLabel: 'PKR 1,650,000',
  adMonths: 4,
  adBudgetMinPkr: 50000,
  adBudgetMaxPkr: 150000,
  fourMonthAdMinPkr: 200000,
  fourMonthAdMaxPkr: 600000,
  combinedSixMonthMinPkr: 1850000,
  combinedSixMonthMaxPkr: 2250000,
  combinedSixMonthLabel: 'PKR 1,850,000 to PKR 2,250,000',
  deliverables: [
    {
      code: '01',
      service: 'Content Strategy and Planning',
      benefit: 'Unisex editorial calendar aligned with high margin hair and facial services.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
    {
      code: '02',
      service: '12 Static / Art Posts',
      benefit: 'Twelve monthly brand building graphics, carousels, FAQs, and review visuals.',
      monthlyPricePkr: 30000,
      priceLabel: 'PKR 30,000',
    },
    {
      code: '03',
      service: '12 Professional Reels',
      benefit: 'Twelve edited vertical transformation, craft, and studio experience Reels monthly.',
      monthlyPricePkr: 60000,
      priceLabel: 'PKR 60,000',
    },
    {
      code: '04',
      service: 'Photography and Video Production',
      benefit: 'On site JAS Tower production shoots capturing real stylists, guests, and ambience.',
      monthlyPricePkr: 40000,
      priceLabel: 'PKR 40,000',
    },
    {
      code: '05',
      service: 'Social Media Management and SMO',
      benefit: 'Bio, Highlights, Reel covers, scheduling, location tags, and community handling.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
    {
      code: '06',
      service: 'Performance Marketing Management',
      benefit: 'Segmented Meta Ads setup, creative testing, WhatsApp funnels, and retargeting.',
      monthlyPricePkr: 25000,
      priceLabel: 'PKR 25,000',
    },
    {
      code: '07',
      service: 'SEO and GEO',
      benefit: 'Local search visibility, Google Business Profile tuning, and structured AI schema.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
    {
      code: '08',
      service: 'Website Development and Maintenance',
      benefit: 'Initial eight page website build included plus ongoing security, speed, and updates.',
      monthlyPricePkr: 40000,
      priceLabel: 'PKR 40,000',
    },
    {
      code: '09',
      service: 'Analytics and Reporting',
      benefit: 'Monthly 16 metric audit linking content, search, and ads to enquiry volume.',
      monthlyPricePkr: 20000,
      priceLabel: 'PKR 20,000',
    },
  ] as RetainerLineItem[],
  adBudgetScenarios: [
    {
      tier: 'Starter Testing Tier',
      monthlyAmount: 'PKR 50,000 / month',
      fourMonthTotal: 'PKR 200,000 (Months 3 to 6)',
      note: 'Controlled initial radius testing across core haircut and facial creative winners.',
    },
    {
      tier: 'Growth Scaling Tier',
      monthlyAmount: 'PKR 100,000 / month',
      fourMonthTotal: 'PKR 400,000 (Months 3 to 6)',
      note: 'Balanced parallel budget splitting Men Grooming, Women Hair, Facials, and Retargeting.',
    },
    {
      tier: 'Aggressive Capture Tier',
      monthlyAmount: 'PKR 150,000 / month',
      fourMonthTotal: 'PKR 600,000 (Months 3 to 6)',
      note: 'Dominant DHA and Clifton reach with seasonal package bursts and always on retargeting.',
    },
  ],
  optionalAddOns: [
    {
      title: 'Influencer & Creator Seeding Coordination',
      note: 'Custom quotation required based on creator tier and deliverables.',
    },
    {
      title: 'Automated WhatsApp CRM & Booking Desk Integration',
      note: 'Custom quotation required depending on salon software compatibility.',
    },
    {
      title: 'Print Collaterals & In Salon Lookbook Design',
      note: 'Custom quotation required for physical menu cards and studio signage.',
    },
  ],
  clientResponsibilities: [
    'Grant collaborator access to Instagram, Meta Business Suite, and Google Business Profile upon onboarding.',
    'Coordinate scheduled monthly shoot windows at JAS Tower with stylists, therapists, and volunteer models.',
    'Ensure prompt front desk response on WhatsApp enquiries and appointment confirmations.',
    'Fund Meta ad spend directly via client payment method (PKR 50,000 to PKR 150,000 monthly starting Month 3); domain, hosting, taxes, and third party subscriptions remain separate unless agreed.',
  ],
  closingManifesto:
    'Rex Media does not intend to simply manage CUT & CO. social accounts. Our objective is to build a connected digital growth ecosystem where creative production, local search, an owned website, and performance advertising work as one engine.',
  closingStatement: 'We are not entering the market to learn. We are entering the market to execute.',
};
