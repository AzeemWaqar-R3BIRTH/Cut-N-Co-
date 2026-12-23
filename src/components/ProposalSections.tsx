import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
} from 'lucide-react';
import { useState } from 'react';
import {
  AGENCY_CONFIG,
  CHAPTER_01_DATA,
  CHAPTER_02_DATA,
  CHAPTER_03_DATA,
  CHAPTER_05_DATA,
  CHAPTER_07_DATA,
  CHAPTER_08_DATA,
  CLIENT_CONFIG,
  CREATIVE_CAMPAIGNS,
  META_AD_CAMPAIGNS,
  PERFORMANCE_FUNNEL,
  PERSONAL_BRANDING_DATA,
  REEL_IDEAS,
  STATIC_POST_IDEAS,
} from '../data/proposalData';
import { GrowthArchitecture2D } from './GrowthArchitecture2D';

interface ProposalSectionsProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onDownloadPdf: () => void;
  onOpenBookingModal: () => void;
}

type Chapter06Tab = 'static' | 'reels' | 'campaigns' | 'ads';

function SalonImageFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
}: {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="overflow-hidden rounded-xl border border-[#004643]/15 bg-[#FFFFFF]">
      <div className={`relative w-full overflow-hidden bg-[#F0EDE5] ${aspectClass}`}>
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#004643]">
            <Scissors className="h-7 w-7 opacity-60" aria-hidden="true" />
            <p className="mt-2 font-display text-sm font-medium">{alt}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <figcaption className="border-t border-[#004643]/10 px-4 py-2.5 font-mono text-[11px] text-[#3D5A58]">
        {caption}
      </figcaption>
    </figure>
  );
}

export function ProposalSections({
  soundEnabled,
  onToggleSound,
  onDownloadPdf,
  onOpenBookingModal,
}: ProposalSectionsProps) {
  const [chapter06Tab, setChapter06Tab] = useState<Chapter06Tab>('static');

  return (
    <main>
      {/* =================================================================== */}
      {/* CHAPTER 01 · THE URGENT WAKE UP (Ivory #FAF8F4)                     */}
      {/* =================================================================== */}
      <section
        id="chapter-01"
        data-cursor-theme="light"
        className="scroll-mt-16 bg-[#FAF8F4] py-12 text-[#111111] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-[#004643] uppercase">
                  {CHAPTER_01_DATA.eyebrow}
                </p>
                <h1 className="mt-3 font-display text-[1.75rem] leading-[1.15] font-semibold text-[#111111] sm:mt-4 sm:text-5xl sm:leading-[1.12]">
                  {CHAPTER_01_DATA.headline}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#27272A] sm:mt-6 sm:text-lg">
                  {CHAPTER_01_DATA.subheadline}
                </p>
              </div>

              {/* Verified Client & Branch Card (Zero Pricing) */}
              <div className="mt-8 rounded-xl border border-[#004643]/18 bg-[#FFFFFF] p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-[#004643]/12 pb-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-[#004643] uppercase">
                      Verified Client Studio Profile
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold text-[#111111]">
                      {CLIENT_CONFIG.brandName} · {CLIENT_CONFIG.industry}
                    </h2>
                  </div>
                  <a
                    href={CLIENT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#F0EDE5] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#004643] transition-colors hover:bg-[#004643] hover:text-[#FAF8F4]"
                  >
                    <span>{CLIENT_CONFIG.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#004643]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#111111]">
                        {CLIENT_CONFIG.address}
                      </p>
                      <a
                        href={CLIENT_CONFIG.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block font-mono text-xs text-[#004643] underline underline-offset-4"
                      >
                        View JAS Tower Pin on Google Maps
                      </a>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#3D5A58] uppercase">
                      Suggested Brand Positioning
                    </p>
                    <p className="mt-1 font-display text-base font-medium text-[#111111]">
                      {CLIENT_CONFIG.positioningStatement}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-xl border border-[#004643]/15 bg-[#FFFFFF]">
                <img
                  src={CLIENT_CONFIG.images.hero}
                  alt="Minimalist architectural interior for CUT & CO. Unisex Salon"
                  referrerPolicy="no-referrer"
                  className="h-72 w-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* 4 Cost of Waiting Cards + 4 Immediate Business Gains Cards */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#9A3412] uppercase">
                What Waiting Costs You Every Day
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CHAPTER_01_DATA.waitingCosts.map((card) => (
                  <article
                    key={card.index}
                    className="rounded-xl border border-[#9A3412]/20 bg-[#FBF6F1] p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#9A3412] tabular-nums">
                      {card.index}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#111111]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                      {card.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                Immediate Business Gains
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CHAPTER_01_DATA.businessGains.map((card) => (
                  <article
                    key={card.index}
                    className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#004643] tabular-nums">
                      {card.index}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#111111]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                      {card.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 02 · BRAND & INSTAGRAM AUDIT (Warm Stone #F0EDE5)           */}
      {/* =================================================================== */}
      <section
        id="chapter-02"
        data-cursor-theme="light"
        className="scroll-mt-16 border-t border-[#004643]/15 bg-[#F0EDE5] py-14 text-[#111111] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#004643] uppercase">
              {CHAPTER_02_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[1.7rem] leading-tight font-semibold text-[#111111] sm:text-4xl">
              {CHAPTER_02_DATA.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#27272A] sm:mt-4 sm:text-base">
              {CHAPTER_02_DATA.subtitle}
            </p>
          </div>

          {/* Public Instagram Baseline Strip (Verified Figures Only) */}
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-xl border border-[#004643]/18 bg-[#FFFFFF] p-5 sm:grid-cols-4 sm:p-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#3D5A58] uppercase">
                Instagram Handle
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#004643]">
                {CLIENT_CONFIG.instagramHandle}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#3D5A58] uppercase">
                Published Posts
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#111111] tabular-nums">
                {CLIENT_CONFIG.instagramAuditStats.posts}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#3D5A58] uppercase">
                Current Followers
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#111111] tabular-nums">
                {CLIENT_CONFIG.instagramAuditStats.followers}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#3D5A58] uppercase">
                Following
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#111111] tabular-nums">
                {CLIENT_CONFIG.instagramAuditStats.following}
              </p>
            </div>
          </div>

          {/* 2-Column Comparison: Paid Strengths vs Strategic Leaks */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[#004643]/18 bg-[#FAF8F4] p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                Assets Already Paid For · Strengths to Protect
              </p>
              <div className="mt-6 space-y-5">
                {CHAPTER_02_DATA.strengths.map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#004643]/12 pb-4 last:border-b-0 last:pb-0"
                  >
                    <h3 className="font-display text-lg font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#27272A]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#9A3412]/25 bg-[#FBF6F1] p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.16em] text-[#9A3412] uppercase">
                Specific Strategic Leaks Fixed
              </p>
              <div className="mt-6 space-y-5">
                {CHAPTER_02_DATA.leaks.map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#9A3412]/15 pb-4 last:border-b-0 last:pb-0"
                  >
                    <h3 className="font-display text-lg font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#27272A]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Human Interaction & Brand Trust Pillar */}
          <div className="mt-10 rounded-xl border border-[#004643]/20 bg-[#FFFFFF] p-6 sm:p-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                New Core Pillar · Human Interaction &amp; Brand Trust
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#111111]">
                Putting the Real Barbers, Stylists &amp; Guests at the Heart of CUT &amp; CO.
              </h3>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CHAPTER_02_DATA.humanInteractionPillars.map((pillar, idx) => (
                <article
                  key={pillar.title}
                  className="rounded-xl border border-[#004643]/15 bg-[#FAF8F4] p-5"
                >
                  <span className="font-mono text-xs font-semibold text-[#004643] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-[#111111]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                    {pillar.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 4 Actionable SMO Fixes */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER_02_DATA.auditRecommendations.map((rec) => (
              <div
                key={rec.area}
                className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-5"
              >
                <p className="font-mono text-xs font-semibold text-[#004643] uppercase">
                  {rec.area}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                  {rec.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 03 · THE COMPETITIVE LANDSCAPE (Ivory #FAF8F4)              */}
      {/* =================================================================== */}
      <section
        id="chapter-03"
        data-cursor-theme="light"
        className="scroll-mt-16 border-t border-[#004643]/15 bg-[#FAF8F4] py-14 text-[#111111] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#004643] uppercase">
              {CHAPTER_03_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[1.7rem] leading-tight font-semibold text-[#111111] sm:text-4xl">
              {CHAPTER_03_DATA.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#27272A] sm:mt-4 sm:text-base">
              {CHAPTER_03_DATA.subtitle}
            </p>
          </div>

          {/* Strategic Market Benchmark · Sajid's Salon */}
          <div
            data-cursor-theme="dark"
            className="mt-10 rounded-xl bg-[#004643] p-6 text-[#FAF8F4] sm:p-8"
          >
            <p className="font-mono text-xs tracking-[0.16em] text-[#D7E6E4] uppercase">
              {CHAPTER_03_DATA.sajidsBenchmark.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#FAF8F4]">
              {CHAPTER_03_DATA.sajidsBenchmark.headline}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              <p className="text-sm leading-relaxed text-[#E2ECEA]">
                {CHAPTER_03_DATA.sajidsBenchmark.narrative}
              </p>
              <p className="rounded-lg border border-[#FAF8F4]/18 bg-[#062927] p-4 text-sm leading-relaxed text-[#FAF8F4]">
                {CHAPTER_03_DATA.sajidsBenchmark.opportunity}
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-xl border border-[#004643]/18 bg-[#FFFFFF]">
            <div className="hidden grid-cols-12 border-b border-[#004643]/15 bg-[#F0EDE5] px-6 py-3.5 font-mono text-xs font-semibold text-[#004643] uppercase lg:grid">
              <div className="col-span-3">Verified Competitor</div>
              <div className="col-span-3">Positioning &amp; Strengths</div>
              <div className="col-span-3">Observed Gap</div>
              <div className="col-span-3">CUT &amp; CO. Counter Strategy</div>
            </div>

            <div className="divide-y divide-[#004643]/12">
              {CHAPTER_03_DATA.competitors.map((rival, idx) => (
                <article
                  key={rival.name}
                  className="grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="lg:col-span-3">
                    <span className="font-mono text-xs font-semibold text-[#004643] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#111111]">
                      {rival.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#3D5A58]">
                      {rival.area}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="font-mono text-[11px] text-[#3D5A58] uppercase lg:hidden">
                      Positioning &amp; Strengths
                    </p>
                    <p className="text-sm font-medium text-[#111111]">
                      {rival.positioning}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#27272A]">
                      {rival.strengths}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="font-mono text-[11px] text-[#9A3412] uppercase lg:hidden">
                      Observed Gap
                    </p>
                    <p className="text-sm leading-relaxed text-[#27272A]">
                      {rival.weaknesses}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F0EDE5]/70 p-3.5 lg:col-span-3">
                    <p className="font-mono text-[11px] text-[#004643] uppercase lg:hidden">
                      CUT &amp; CO. Counter Strategy
                    </p>
                    <p className="text-sm leading-relaxed font-medium text-[#004643]">
                      {rival.counterStrategy}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#004643]/20 bg-[#F0EDE5] p-6">
            <p className="font-mono text-xs tracking-[0.14em] text-[#004643] uppercase">
              Strategic Market Opportunity
            </p>
            <p className="mt-2 text-base leading-relaxed font-medium text-[#111111]">
              {CHAPTER_03_DATA.marketGapSummary}
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 04 · CORE GROWTH ARCHITECTURE (Interactive 2D Explorer)     */}
      {/* =================================================================== */}
      <GrowthArchitecture2D
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
      />

      {/* =================================================================== */}
      {/* CHAPTER 05 · SEARCH, REVIEWS & WEBSITE CONVERSION (Warm Stone)      */}
      {/* =================================================================== */}
      <section
        id="chapter-05"
        data-cursor-theme="light"
        className="scroll-mt-16 border-t border-[#004643]/15 bg-[#F0EDE5] py-14 text-[#111111] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#004643] uppercase">
              {CHAPTER_05_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[1.7rem] leading-tight font-semibold text-[#111111] sm:text-4xl">
              {CHAPTER_05_DATA.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#27272A] sm:mt-4 sm:text-base">
              {CHAPTER_05_DATA.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHAPTER_05_DATA.pillars.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col justify-between rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-6"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#004643] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#27272A]">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#004643]/12 pt-4 text-xs font-medium text-[#004643]">
                  {pillar.highlights.map((hl) => (
                    <li key={hl}>· {hl}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-[#004643]/15 bg-[#FAF8F4] p-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#004643] uppercase">
                Priority Karachi &amp; DHA Search Intents
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CHAPTER_05_DATA.seoKeywords.map((kw) => (
                  <div
                    key={kw}
                    className="border-b border-[#004643]/12 pb-2 text-sm font-medium text-[#111111]"
                  >
                    {kw}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#004643]/15 bg-[#FAF8F4] p-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#004643] uppercase">
                Eight Page Owned Website Blueprint
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CHAPTER_05_DATA.websitePages.map((page) => (
                  <div
                    key={page}
                    className="border-b border-[#004643]/12 pb-2 font-mono text-xs font-medium text-[#111111]"
                  >
                    {page}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5 Dedicated Service Landing Pages */}
          <div className="mt-10 rounded-xl border border-[#004643]/18 bg-[#FFFFFF] p-6 sm:p-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                Five Dedicated Service Landing Pages · Built to Convert Unisex Traffic
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#111111]">
                Focused Pages Explaining Services, Transformations, FAQs &amp; Instant Booking
              </h3>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTER_05_DATA.landingPageCategories.map((cat, idx) => (
                <article
                  key={cat.name}
                  className="rounded-xl border border-[#004643]/15 bg-[#FAF8F4] p-5"
                >
                  <span className="font-mono text-xs font-semibold text-[#004643] tabular-nums">
                    Landing Page 0{idx + 1}
                  </span>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-[#111111]">
                    {cat.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#27272A]">
                    {cat.role}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 6-Stage Digital Conversion Funnel & WhatsApp Business API Capabilities */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#004643]/18 bg-[#FAF8F4] p-6 lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                Six Stage Conversion &amp; Retention Funnel
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                From First Scroll Stopping View to Repeat Studio Visit
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CHAPTER_05_DATA.conversionJourneySteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-lg border border-[#004643]/14 bg-[#FFFFFF] p-4"
                  >
                    <p className="font-mono text-[11px] font-semibold text-[#004643] tabular-nums">
                      Step {s.step}
                    </p>
                    <h4 className="mt-1 font-display text-base font-semibold text-[#111111]">
                      {s.label}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#27272A]">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-cursor-theme="dark"
              className="flex flex-col justify-between rounded-xl bg-[#004643] p-6 text-[#FAF8F4] lg:col-span-5"
            >
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-[#D7E6E4] uppercase">
                  WhatsApp Business API Automation
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#FAF8F4]">
                  Instant Enquiries, Booking Confirmations &amp; Retention Workflows
                </h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#E2ECEA]">
                  {CHAPTER_05_DATA.whatsappApiCapabilities.map((cap) => (
                    <li key={cap} className="border-b border-[#FAF8F4]/12 pb-1.5 last:border-b-0">
                      · {cap}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 rounded-lg border border-[#FAF8F4]/20 bg-[#062927] p-3.5 text-[11px] leading-relaxed text-[#D7E6E4]">
                Implemented strictly through approved WhatsApp Business API tools respecting client consent and Meta messaging guidelines. Third party platform or per conversation charges remain separate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 06 · CONTENT STUDIO, CAMPAIGNS & LOYALTY (Ivory #FAF8F4)    */}
      {/* =================================================================== */}
      <section
        id="chapter-06"
        data-cursor-theme="light"
        className="scroll-mt-16 border-t border-[#004643]/15 bg-[#FAF8F4] py-14 text-[#111111] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#004643] uppercase">
              Chapter 06 · Scroll Stopping Studio, Content &amp; Paid Scaling
            </p>
            <h2 className="mt-3 font-display text-[1.7rem] leading-tight font-semibold text-[#111111] sm:text-4xl">
              Twenty Monthly Studio Deliverables: 12 Reels + 8 Static / Art Posts
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#27272A] sm:mt-4 sm:text-base">
              Every month pairs twelve professionally produced Reels built to earn 3 second attention with eight sharp static art posts across Men Grooming, Women Hair Artistry, Facial Services, Human Trust, and Studio Culture. Zero filler posts: every asset serves a clear audience and conversion objective.
            </p>
          </div>

          {/* Scroll Stopping Hook & Format Strategy Callout */}
          <div className="mt-8 rounded-xl border border-[#004643]/18 bg-[#F0EDE5] p-5 sm:p-6">
            <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
              Scroll Stopping Creative Mandate (Replacing Phone Filmed Clips)
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#111111] sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-[#FFFFFF] p-3.5">
                <p className="font-semibold text-[#004643]">3 Second Opening Hooks</p>
                <p className="mt-1 text-[#27272A]">Pattern interruptions, visual questions, and immediate tension stopping thumb scroll.</p>
              </div>
              <div className="rounded-lg bg-[#FFFFFF] p-3.5">
                <p className="font-semibold text-[#004643]">Memes, Humour &amp; Trends</p>
                <p className="mt-1 text-[#27272A]">Relatable Karachi grooming jokes and trending format adaptations driving free shares.</p>
              </div>
              <div className="rounded-lg bg-[#FFFFFF] p-3.5">
                <p className="font-semibold text-[#004643]">Transformations &amp; Transitions</p>
                <p className="mt-1 text-[#27272A]">Crisp before and after reveals with unexpected camera transitions and studio lighting.</p>
              </div>
              <div className="rounded-lg bg-[#FFFFFF] p-3.5">
                <p className="font-semibold text-[#004643]">Human Reactions &amp; Banter</p>
                <p className="mt-1 text-[#27272A]">Barbers, stylists, and real guest conversations making CUT &amp; CO. unmistakably personal.</p>
              </div>
            </div>
          </div>

          {/* 3 Photographic Domain Pillars (Men, Women, Facial Services) */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 md:gap-6">
            <SalonImageFrame
              src={CLIENT_CONFIG.images.mensGrooming}
              alt="Men precision haircut and fade inside modern minimalist salon"
              caption="Pillar A · Precision Men Grooming, Fades & Beard Symmetry"
            />
            <SalonImageFrame
              src={CLIENT_CONFIG.images.womensHair}
              alt="Women contemporary blowout and layered hair styling"
              caption="Pillar B · Women Hair Artistry, Blowouts & Care Treatments"
            />
            <SalonImageFrame
              src={CLIENT_CONFIG.images.facialCare}
              alt="Minimalist facial skincare and treatment suite"
              caption="Pillar C · Facial Services, Skin Recovery & Education"
            />
          </div>

          {/* Interactive Tab Switcher for 8 Static Posts, 12 Reels, 7 Campaigns, and Paid Funnel */}
          <div className="mt-10 sm:mt-12">
            <div
              role="tablist"
              aria-label="Chapter 06 creative deliverables and paid funnel"
              className="grid grid-cols-2 gap-2 border-b border-[#004643]/15 pb-4 sm:flex sm:flex-wrap"
            >
              {[
                { id: 'static' as const, label: '8 Static Post Concepts' },
                { id: 'reels' as const, label: '12 Studio Reel Concepts' },
                { id: 'campaigns' as const, label: '7 Brand Campaigns' },
                { id: 'ads' as const, label: 'Meta Ads & Proof Funnel' },
              ].map((tab) => {
                const active = chapter06Tab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setChapter06Tab(tab.id)}
                    className={`min-h-[40px] rounded-lg px-3 py-2 text-[11px] font-semibold transition-colors sm:px-4 sm:text-xs sm:whitespace-nowrap ${
                      active
                        ? 'bg-[#004643] text-[#FAF8F4]'
                        : 'border border-[#004643]/20 bg-[#FFFFFF] text-[#111111] hover:bg-[#F0EDE5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {chapter06Tab === 'static' && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {STATIC_POST_IDEAS.map((item) => (
                  <article
                    key={item.number}
                    className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-5"
                  >
                    <p className="font-mono text-[11px] text-[#004643] uppercase">
                      {item.number} · {item.pillar}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#27272A]">
                      {item.concept}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#3D5A58]">
                      Benefit: {item.benefit}
                    </p>
                    <p className="mt-2 border-t border-[#004643]/10 pt-2 font-mono text-[11px] text-[#004643]">
                      CTA: {item.cta}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {chapter06Tab === 'reels' && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {REEL_IDEAS.map((item) => (
                  <article
                    key={item.number}
                    className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-5"
                  >
                    <p className="font-mono text-[11px] text-[#004643] uppercase">
                      Reel {item.number} · {item.pillar}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    {item.hook && (
                      <p className="mt-2 text-xs font-semibold text-[#111111]">
                        Hook: {item.hook}
                      </p>
                    )}
                    {item.execution && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#27272A]">
                        Execution: {item.execution}
                      </p>
                    )}
                    <p className="mt-2 border-t border-[#004643]/10 pt-2 font-mono text-[11px] text-[#004643]">
                      CTA: {item.cta}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {chapter06Tab === 'campaigns' && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CREATIVE_CAMPAIGNS.map((camp, idx) => (
                  <article
                    key={camp.title}
                    className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#004643]">
                      Series 0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#111111]">
                      {camp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                      {camp.focus}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#004643]">
                      Commercial Impact: {camp.impact}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {chapter06Tab === 'ads' && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {PERFORMANCE_FUNNEL.map((step) => (
                    <article
                      key={step.stage}
                      className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-5"
                    >
                      <p className="font-mono text-xs font-semibold text-[#004643]">
                        {step.stage}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-[#111111]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#27272A]">
                        {step.detail}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="rounded-xl border border-[#004643]/18 bg-[#F0EDE5] p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <p className="font-mono text-xs tracking-[0.14em] text-[#004643] uppercase">
                      Eight Segmented Meta Ad Tracks Launching After M1 &amp; M2 Proof
                    </p>
                    <p className="text-[11px] font-medium text-[#3D5A58]">
                      Organic traction guides initial creatives while ongoing paid testing optimizes bookings
                    </p>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {META_AD_CAMPAIGNS.map((m) => (
                      <div
                        key={m.index}
                        className="rounded-lg border border-[#004643]/12 bg-[#FFFFFF] p-4"
                      >
                        <p className="font-mono text-[11px] text-[#004643]">
                          Campaign {m.index}
                        </p>
                        <h4 className="mt-1 font-display text-base font-semibold text-[#111111]">
                          {m.name}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#27272A]">
                          {m.goal}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ================================================================= */}
          {/* PERSONAL BRANDING, FOUNDER CREDIBILITY & HUMAN CONNECTION         */}
          {/* ================================================================= */}
          <div className="mt-14 space-y-6 border-t border-[#004643]/15 pt-12">
            {/* Key Visual Presentation Banner: People Trust People Before They Trust Brands */}
            <div
              data-cursor-theme="dark"
              className="rounded-xl bg-[#004643] p-6 text-[#FAF8F4] sm:p-10"
            >
              <p className="font-mono text-xs tracking-[0.18em] text-[#D7E6E4] uppercase">
                {PERSONAL_BRANDING_DATA.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight font-semibold text-[#FAF8F4] sm:text-4xl">
                {PERSONAL_BRANDING_DATA.headline}
              </h3>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#E2ECEA] sm:text-base">
                {PERSONAL_BRANDING_DATA.subheadline}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-[#FAF8F4]/18 bg-[#062927] p-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#D7E6E4] uppercase">
                    Business Account Role
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF8F4]">
                    {PERSONAL_BRANDING_DATA.businessVsPersonal.businessAccount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#FAF8F4]/35 bg-[#FAF8F4] p-5 text-[#111111]">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#004643] uppercase">
                    Founder Personal Brand Role
                  </p>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-[#111111]">
                    {PERSONAL_BRANDING_DATA.businessVsPersonal.personalBrand}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#D7E6E4]">
                {PERSONAL_BRANDING_DATA.businessVsPersonal.benchmarkContext}
              </p>
            </div>

            {/* Why Personal Branding Matters + Humanizing the Brand */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#004643]/18 bg-[#FFFFFF] p-6">
                <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                  Why Founder Personal Branding Matters
                </p>
                <h4 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                  Building Trust, Recall &amp; Organic Discovery Before First Visits
                </h4>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PERSONAL_BRANDING_DATA.whyItMatters.map((point) => (
                    <li
                      key={point}
                      className="rounded-lg bg-[#FAF8F4] px-3 py-2 text-xs leading-relaxed text-[#27272A]"
                    >
                      · {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#004643]/18 bg-[#FFFFFF] p-6">
                <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                  Humanizing the Brand Beyond Commercial Ads
                </p>
                <h4 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                  Real People, Daily Culture, Reactions &amp; Genuine Conversations
                </h4>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PERSONAL_BRANDING_DATA.humanizingElements.map((el) => (
                    <li
                      key={el}
                      className="rounded-lg bg-[#F0EDE5] px-3 py-2 text-xs leading-relaxed text-[#111111]"
                    >
                      · {el}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verified Founder Achievements & Recurring Content Series */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-[#004643]/18 bg-[#F0EDE5] p-6 lg:col-span-5">
                <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                  Verified Founder Credibility &amp; Achievements
                </p>
                <h4 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                  Documenting Genuine Experience Without Boasting
                </h4>
                <ul className="mt-4 space-y-2">
                  {PERSONAL_BRANDING_DATA.verifiedAchievements.pillars.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[#004643]/12 pb-1.5 text-xs font-medium text-[#111111] last:border-b-0"
                    >
                      · {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-lg bg-[#FFFFFF] p-3 text-[11px] leading-relaxed text-[#3D5A58]">
                  {PERSONAL_BRANDING_DATA.verifiedAchievements.rule}
                </p>
              </div>

              <div className="rounded-xl border border-[#004643]/18 bg-[#FFFFFF] p-6 lg:col-span-7">
                <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                  Seven Recurring Founder &amp; Human Content Series
                </p>
                <h4 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                  Integrated Smoothly Inside Monthly Production
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PERSONAL_BRANDING_DATA.recurringSeries.map((series, idx) => (
                    <div
                      key={series.name}
                      className="rounded-lg border border-[#004643]/12 bg-[#FAF8F4] p-3.5"
                    >
                      <p className="font-mono text-[11px] font-semibold text-[#004643] tabular-nums">
                        Series 0{idx + 1}
                      </p>
                      <h5 className="mt-1 font-display text-sm font-semibold text-[#111111]">
                        {series.name}
                      </h5>
                      <p className="mt-1 text-xs leading-relaxed text-[#27272A]">
                        {series.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Rex Media Personal Branding Consultancy & Scope Alignment */}
            <div className="rounded-xl border border-[#004643]/20 bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-2 border-b border-[#004643]/12 pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
                    Rex Media Personal Branding Consultancy · Included In Unified Scope
                  </p>
                  <h4 className="mt-1.5 font-display text-2xl font-semibold text-[#111111]">
                    Credible Business Leadership Without Acting Like an Influencer
                  </h4>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {PERSONAL_BRANDING_DATA.consultancyPillars.map((pillar, idx) => (
                  <div
                    key={pillar}
                    className="rounded-lg border border-[#004643]/14 bg-[#FAF8F4] p-3 text-xs font-medium text-[#111111]"
                  >
                    <span className="block font-mono text-[10px] text-[#004643] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block leading-snug">{pillar}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-lg bg-[#F0EDE5] p-4 text-xs leading-relaxed font-medium text-[#004643]">
                {PERSONAL_BRANDING_DATA.scopeBoundaryNote}
              </p>
            </div>

            {/* Persuasive Closing Visual Manifesto */}
            <div
              data-cursor-theme="dark"
              className="rounded-xl bg-[#062927] p-6 text-[#FAF8F4] sm:p-10"
            >
              <p className="font-mono text-xs tracking-[0.18em] text-[#D7E6E4] uppercase">
                Human Connection Strategic Imperative
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight font-semibold text-[#FAF8F4] sm:text-4xl">
                {PERSONAL_BRANDING_DATA.closingBanner.primaryHeadline}
              </h3>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#E2ECEA] sm:text-base">
                {PERSONAL_BRANDING_DATA.closingBanner.supportingBody}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#FAF8F4]/20 pt-5 sm:grid-cols-2">
                <p className="font-display text-lg font-semibold text-[#FAF8F4]">
                  {PERSONAL_BRANDING_DATA.closingBanner.mantraOne}
                </p>
                <p className="font-display text-lg font-semibold text-[#D7E6E4]">
                  {PERSONAL_BRANDING_DATA.closingBanner.mantraTwo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 07 · SIX MONTH ROADMAP & ACCOUNTABILITY (Warm Stone)        */}
      {/* =================================================================== */}
      <section
        id="chapter-07"
        data-cursor-theme="light"
        className="scroll-mt-16 border-t border-[#004643]/15 bg-[#F0EDE5] py-14 text-[#111111] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#004643] uppercase">
              {CHAPTER_07_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[1.7rem] leading-tight font-semibold text-[#111111] sm:text-4xl">
              {CHAPTER_07_DATA.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#27272A] sm:mt-4 sm:text-base">
              {CHAPTER_07_DATA.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHAPTER_07_DATA.phases.map((phase) => (
              <article
                key={phase.phase}
                className="rounded-xl border border-[#004643]/18 bg-[#FFFFFF] p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#004643] uppercase">
                  {phase.phase}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                  {phase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#27272A]">
                  {phase.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[#004643]/12 pt-4 text-xs leading-relaxed text-[#111111]">
                  {phase.deliverables.map((d) => (
                    <li key={d}>· {d}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <p className="font-mono text-xs tracking-[0.16em] text-[#004643] uppercase">
              Three Pillar Commercial Accountability
            </p>
            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CHAPTER_07_DATA.accountabilityPillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-xl border border-[#004643]/15 bg-[#FAF8F4] p-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#004643]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#004643]">
                    {pillar.metrics}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#27272A]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 08 · INVESTMENT, DELIVERABLES & ORDER GROWTH (ONLY PRICING) */}
      {/* =================================================================== */}
      <section
        id="chapter-08"
        data-cursor-theme="light"
        className="scroll-mt-16 border-t border-[#004643]/15 bg-[#FAF8F4] py-14 text-[#111111] sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#004643] uppercase">
              {CHAPTER_08_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[1.7rem] leading-tight font-semibold text-[#111111] sm:text-4xl">
              {CHAPTER_08_DATA.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#27272A] sm:mt-4 sm:text-base">
              {CHAPTER_08_DATA.subtitle}
            </p>
          </div>

          {/* Dark Deep Teal Confirmed Retainer Banner */}
          <div
            data-cursor-theme="dark"
            className="mt-8 rounded-xl bg-[#004643] p-5 text-[#FAF8F4] sm:mt-10 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end sm:gap-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#D7E6E4] uppercase sm:text-xs sm:tracking-[0.16em]">
                  Confirmed Monthly Agency Retainer · Ad Spend Separate
                </p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-[#FAF8F4] tabular-nums sm:text-5xl">
                  {CHAPTER_08_DATA.monthlyRetainerLabel}{' '}
                  <span className="text-sm font-normal text-[#D7E6E4] sm:text-base">
                    / month
                  </span>
                </p>
              </div>

              <div className="border-t border-[#FAF8F4]/20 pt-4 sm:border-t-0 sm:pt-0 sm:text-right">
                <p className="font-mono text-xs text-[#D7E6E4] uppercase">
                  Personal Branding Consultancy &amp; Infrastructure
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-[#FAF8F4] sm:text-lg">
                  Included in Monthly Scope · 20 Monthly Assets
                </p>
              </div>
            </div>
          </div>

          {/* Mandatory Single-Column Deliverables Allocation List */}
          <div className="mt-8 overflow-hidden rounded-xl border border-[#004643]/18 bg-[#FFFFFF] sm:mt-10">
            <div className="border-b border-[#004643]/15 bg-[#F0EDE5] px-4 py-3.5 sm:px-6 sm:py-4">
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#004643] uppercase sm:text-xs sm:tracking-[0.14em]">
                Integrated Monthly Service Allocation (One Unified Package)
              </p>
            </div>

            <div className="divide-y divide-[#004643]/12">
              {CHAPTER_08_DATA.deliverables.map((item) => (
                <div
                  key={item.code}
                  className="px-4 py-4 sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-6"
                >
                  <div className="flex items-start justify-between gap-3 sm:flex-1 sm:justify-start sm:gap-4">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#004643] tabular-nums">
                      {item.code}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-[#111111] sm:text-base">
                          {item.service}
                        </h3>
                        <span className="font-mono text-xs font-semibold whitespace-nowrap text-[#004643] tabular-nums sm:hidden">
                          {item.priceLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#27272A] sm:mt-0.5 sm:text-sm">
                        {item.benefit}
                      </p>
                    </div>
                  </div>
                  <div className="hidden font-mono text-sm font-semibold whitespace-nowrap text-[#111111] tabular-nums sm:block sm:text-right">
                    {item.priceLabel}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-1.5 bg-[#062927] px-4 py-4 text-[#FAF8F4] sm:flex-row sm:items-center sm:px-6">
              <span className="font-mono text-xs tracking-[0.14em] uppercase">
                Total Monthly Agency Retainer
              </span>
              <span className="font-mono text-lg font-semibold tabular-nums">
                {CHAPTER_08_DATA.monthlyRetainerLabel} / month
              </span>
            </div>
          </div>

          {/* Separate Advertising Budget Scenarios (Monthly Allocations Only) */}
          <div className="mt-10 rounded-xl border border-[#004643]/18 bg-[#F0EDE5] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-[#004643]/15 pb-4 sm:flex-row sm:items-baseline">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-[#004643] uppercase">
                  Separate Meta Advertising Budget (Months 3 to 6)
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#111111]">
                  PKR 50,000 to PKR 150,000 / month paid directly to Meta
                </h3>
              </div>
              <p className="font-mono text-xs font-semibold text-[#004643]">
                Monthly Media Allocation · Billed Directly by Meta
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {CHAPTER_08_DATA.adBudgetScenarios.map((tier) => (
                <div
                  key={tier.tier}
                  className="rounded-lg border border-[#004643]/15 bg-[#FFFFFF] p-4"
                >
                  <p className="font-mono text-xs font-semibold text-[#004643]">
                    {tier.tier}
                  </p>
                  <p className="mt-1.5 font-mono text-lg font-semibold text-[#111111] tabular-nums">
                    {tier.monthlyAmount}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#3D5A58]">
                    {tier.scopeLabel}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#27272A]">
                    {tier.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Optional Add Ons & Client Responsibilities */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#004643] uppercase">
                Optional Custom Add Ons (Out of Scope)
              </p>
              <div className="mt-4 space-y-4">
                {CHAPTER_08_DATA.optionalAddOns.map((addon) => (
                  <div
                    key={addon.title}
                    className="border-b border-[#004643]/10 pb-3 last:border-b-0 last:pb-0"
                  >
                    <h4 className="font-display text-base font-semibold text-[#111111]">
                      {addon.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#3D5A58]">{addon.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#004643]/15 bg-[#FFFFFF] p-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#004643] uppercase">
                Client Responsibilities &amp; Scope Boundaries
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#27272A]">
                {CHAPTER_08_DATA.clientResponsibilities.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Final Manifesto & Order Your Growth Booking Summary */}
          <div
            data-cursor-theme="dark"
            className="mt-10 rounded-xl bg-[#004643] p-6 text-[#FAF8F4] sm:p-10"
          >
            <p className="font-mono text-xs tracking-[0.16em] text-[#D7E6E4] uppercase">
              Order Your Growth · Partnership Launch Summary
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#E2ECEA]">
              {CHAPTER_08_DATA.closingManifesto}
            </p>
            <p className="mt-4 font-display text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
              {CHAPTER_08_DATA.closingStatement}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={onOpenBookingModal}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#FAF8F4] px-5 py-2.5 text-sm font-semibold text-[#004643] transition-colors hover:bg-[#F0EDE5] sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Order Your Growth</span>
              </button>

              <a
                href={AGENCY_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#FAF8F4]/35 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#062927] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {AGENCY_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={AGENCY_CONFIG.telHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#FAF8F4]/35 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#062927] sm:w-auto"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {AGENCY_CONFIG.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#FAF8F4]/35 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#062927] sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Full Proposal PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
