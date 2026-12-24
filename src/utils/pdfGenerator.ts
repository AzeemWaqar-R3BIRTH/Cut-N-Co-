import { jsPDF } from 'jspdf';
import {
  AGENCY_CONFIG,
  CHAPTERS,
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
import { ORBITAL_SERVICE_NODES } from './orbitalGraph';
import { hasDisallowedDash } from './textSanitizer';

export interface PdfGenerationResult {
  doc: jsPDF;
  pageCount: number;
  logoEmbedded: boolean;
  allTextLines: string[];
}

function sanitizePdfText(text: string): string {
  // Guarantee zero hyphens/dashes in PDF copy
  return text.replace(/[-–—]/g, ' ');
}

export function buildProposalPdfDocument(
  logoLightDataUrl?: string | null,
  logoDarkDataUrl?: string | null,
): PdfGenerationResult {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  const allTextLines: string[] = [];
  let logoEmbedded = false;

  const trackAndDrawText = (
    rawText: string,
    x: number,
    y: number,
    options?: Parameters<jsPDF['text']>[3],
  ) => {
    const clean = sanitizePdfText(rawText);
    allTextLines.push(clean);
    doc.text(clean, x, y, options);
  };

  const drawWrapped = (
    rawText: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight = 5.2,
  ): number => {
    const clean = sanitizePdfText(rawText);
    const lines = doc.splitTextToSize(clean, maxWidth) as string[];
    lines.forEach((line, idx) => {
      allTextLines.push(line);
      doc.text(line, x, y + idx * lineHeight);
    });
    return y + lines.length * lineHeight;
  };

  const drawPageChrome = (pageLabel: string, isDarkCover = false) => {
    if (isDarkCover) return;
    doc.setFillColor(250, 248, 244); // #FAF8F4
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    // Header bar
    if (logoDarkDataUrl) {
      try {
        doc.addImage(logoDarkDataUrl, 'PNG', margin, 9, 21, 10.8);
        logoEmbedded = true;
      } catch {
        // Fallback text wordmark
      }
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText('REX MEDIA  ·  CUT & CO.', logoDarkDataUrl ? margin + 24 : margin, 15.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(61, 90, 88);
    trackAndDrawText(pageLabel, pageWidth - margin, 15.5, { align: 'right' });

    doc.setDrawColor(0, 70, 67);
    doc.setLineWidth(0.25);
    doc.line(margin, 21.5, pageWidth - margin, 21.5);

    // Footer bar
    doc.line(margin, pageHeight - 16, pageWidth - margin, pageHeight - 16);
    doc.setFontSize(7.5);
    doc.setTextColor(61, 90, 88);
    trackAndDrawText(
      `Prepared for ${CLIENT_CONFIG.brandName} (${CLIENT_CONFIG.instagramHandle})  ·  ${AGENCY_CONFIG.email}  ·  ${AGENCY_CONFIG.phoneDisplay}`,
      margin,
      pageHeight - 10.5,
    );
  };

  // =========================================================================
  // PAGE 1: COVER PAGE
  // =========================================================================
  doc.setFillColor(0, 70, 67); // #004643
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  if (logoLightDataUrl) {
    try {
      doc.addImage(logoLightDataUrl, 'PNG', margin, 22, 42, 21.6);
      logoEmbedded = true;
    } catch {
      // ignore fallback
    }
  }

  doc.setFont('courier', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(215, 230, 228);
  trackAndDrawText('COMMERCIAL DIGITAL GROWTH PROPOSAL  ·  SIX MONTH MANDATE', margin, 62);

  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  doc.setTextColor(250, 248, 244);
  trackAndDrawText('CUT & CO.  ×  REX MEDIA', margin, 82);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(226, 236, 234);
  let y = drawWrapped(
    `${CLIENT_CONFIG.industry}. ${CLIENT_CONFIG.positioningStatement}`,
    margin,
    96,
    contentWidth,
    6.5,
  );

  doc.setDrawColor(215, 230, 228);
  doc.setLineWidth(0.35);
  doc.line(margin, y + 8, pageWidth - margin, y + 8);

  // Key metadata grid on Cover
  y += 20;
  const coverRows: Array<[string, string, string?]> = [
    ['CLIENT STUDIO', `${CLIENT_CONFIG.brandName} · ${CLIENT_CONFIG.instagramHandle}`, CLIENT_CONFIG.instagramUrl],
    ['STUDIO LOCATION', CLIENT_CONFIG.address, CLIENT_CONFIG.mapsUrl],
    ['AGENCY PARTNER', `${AGENCY_CONFIG.agencyName} · ${AGENCY_CONFIG.instagramHandle}`, AGENCY_CONFIG.instagramUrl],
    ['AGENCY WEBSITE', AGENCY_CONFIG.websiteLabel, AGENCY_CONFIG.websiteUrl],
    ['DIRECT EMAIL', AGENCY_CONFIG.email, `mailto:${AGENCY_CONFIG.email}`],
    ['WHATSAPP & CALL', AGENCY_CONFIG.phoneDisplay, AGENCY_CONFIG.whatsappHref],
  ];

  coverRows.forEach(([label, value, link]) => {
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(215, 230, 228);
    trackAndDrawText(label, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(250, 248, 244);
    trackAndDrawText(value, margin + 48, y);
    if (link) {
      doc.link(margin + 48, y - 4, contentWidth - 48, 6, { url: link });
    }
    y += 10;
  });

  // Cover Bottom Manifesto Box
  doc.setFillColor(6, 41, 39);
  doc.roundedRect(margin, pageHeight - 60, contentWidth, 34, 2, 2, 'F');
  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(250, 248, 244);
  drawWrapped(
    CHAPTER_08_DATA.closingStatement,
    margin + 8,
    pageHeight - 44,
    contentWidth - 16,
    6.5,
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(215, 230, 228);
  trackAndDrawText(
    'Deployment Domain: cutandco.rexmedia.ae',
    margin + 8,
    pageHeight - 31,
  );

  // =========================================================================
  // PAGE 2: TABLE OF CONTENTS & CHAPTER 01
  // =========================================================================
  doc.addPage();
  drawPageChrome('Index & Chapter 01');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('PROPOSAL CONTENTS  ·  CLICK ANY CHAPTER TO JUMP', margin, y);
  y += 7;

  // Page numbers mapped to actual generated pages below (11-page document)
  const chapterPageMap = [2, 3, 4, 5, 6, 8, 10, 11];
  CHAPTERS.forEach((ch, idx) => {
    doc.setFillColor(240, 237, 229);
    doc.rect(margin, y - 4.2, contentWidth, 7.2, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`CHAPTER ${ch.number}`, margin + 3, y + 0.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(ch.title, margin + 30, y + 0.5);

    doc.setFont('courier', 'normal');
    doc.setFontSize(8.5);
    trackAndDrawText(`Page ${chapterPageMap[idx]}`, pageWidth - margin - 3, y + 0.5, {
      align: 'right',
    });

    doc.link(margin, y - 4.2, contentWidth, 7.2, {
      pageNumber: chapterPageMap[idx],
    });
    y += 8.5;
  });

  // Chapter 01
  y += 6;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_01_DATA.eyebrow.toUpperCase(), margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_01_DATA.headline, margin, y, contentWidth, 6.8);
  y += 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(39, 39, 42);
  y = drawWrapped(CHAPTER_01_DATA.subheadline, margin, y, contentWidth, 4.9);
  y += 6;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(154, 52, 18);
  trackAndDrawText('WHAT WAITING COSTS CUT & CO. EVERY DAY', margin, y);
  y += 5;

  CHAPTER_01_DATA.waitingCosts.forEach((cost) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`${cost.index}. ${cost.title}`, margin, y);
    y += 4.3;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(cost.detail, margin + 5, y, contentWidth - 5, 4.4);
    y += 2.5;
  });

  // =========================================================================
  // PAGE 3: CHAPTER 02 · BRAND & INSTAGRAM AUDIT
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 02 · Brand & Instagram Audit');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_02_DATA.eyebrow.toUpperCase(), margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_02_DATA.title, margin, y, contentWidth, 6.8);
  y += 3;

  // Verified Instagram Account Audit Snapshot Box
  doc.setFillColor(240, 237, 229);
  doc.rect(margin, y, contentWidth, 26, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(
    `VERIFIED PUBLIC AUDIT · ${CLIENT_CONFIG.instagramHandle} · ${CLIENT_CONFIG.instagramAuditStats.posts} POSTS · ${CLIENT_CONFIG.instagramAuditStats.followers} FOLLOWERS · ${CLIENT_CONFIG.instagramAuditStats.following} FOLLOWING`,
    margin + 4,
    y + 7,
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(17, 17, 17);
  drawWrapped(
    `Highlights audited: ${CLIENT_CONFIG.instagramAuditStats.highlights.join(' · ')}. Native Insights reach, saves, and watch time will be audited after onboarding.`,
    margin + 4,
    y + 14,
    contentWidth - 8,
    4.5,
  );
  y += 34;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('ASSETS ALREADY PAID FOR (STRENGTHS TO PROTECT)', margin, y);
  y += 5;

  CHAPTER_02_DATA.strengths.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`· ${item.title}`, margin, y);
    y += 4.3;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(item.detail, margin + 4, y, contentWidth - 4, 4.4);
    y += 2;
  });

  y += 4;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(154, 52, 18);
  trackAndDrawText('STRATEGIC LEAKS FIXED IN MONTHS 1 & 2', margin, y);
  y += 5;

  CHAPTER_02_DATA.leaks.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`· ${item.title}`, margin, y);
    y += 4.1;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(item.detail, margin + 4, y, contentWidth - 4, 4.1);
    y += 1.6;
  });

  y += 3;
  doc.setFillColor(240, 237, 229);
  doc.rect(margin, y, contentWidth, 46, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('NEW CORE PILLAR · HUMAN INTERACTION & BRAND TRUST', margin + 4, y + 6);
  let hy = y + 12;
  CHAPTER_02_DATA.humanInteractionPillars.forEach((pillar) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`· ${pillar.title}:`, margin + 4, hy);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(39, 39, 42);
    hy = drawWrapped(pillar.detail, margin + 42, hy, contentWidth - 46, 3.9);
    hy += 1.8;
  });

  // =========================================================================
  // PAGE 4: CHAPTER 03 · COMPETITIVE LANDSCAPE & SAJID'S SALON BENCHMARK
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 03 · Competitive Landscape & Benchmark');

  y = 30;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_03_DATA.eyebrow.toUpperCase(), margin, y);
  y += 6.2;

  doc.setFont('times', 'bold');
  doc.setFontSize(15.5);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_03_DATA.title, margin, y, contentWidth, 6.2);
  y += 2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(39, 39, 42);
  y = drawWrapped(CHAPTER_03_DATA.subtitle, margin, y, contentWidth, 4.1);
  y += 3.5;

  // Sajid's Salon Benchmark Callout Box
  doc.setFillColor(0, 70, 67);
  doc.rect(margin, y, contentWidth, 34, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(215, 230, 228);
  trackAndDrawText(CHAPTER_03_DATA.sajidsBenchmark.eyebrow.toUpperCase(), margin + 4, y + 5.5);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(250, 248, 244);
  const afterBenchHead = drawWrapped(
    CHAPTER_03_DATA.sajidsBenchmark.headline,
    margin + 4,
    y + 10.5,
    contentWidth - 8,
    4.1,
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(226, 236, 234);
  drawWrapped(
    CHAPTER_03_DATA.sajidsBenchmark.opportunity,
    margin + 4,
    afterBenchHead + 1.2,
    contentWidth - 8,
    3.9,
  );
  y += 38;

  CHAPTER_03_DATA.competitors.forEach((rival, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 240 : 255, idx % 2 === 0 ? 237 : 255, idx % 2 === 0 ? 229 : 255);
    doc.rect(margin, y - 2.5, contentWidth, 29.5, 'F');
    doc.setDrawColor(0, 70, 67);
    doc.setLineWidth(0.2);
    doc.rect(margin, y - 2.5, contentWidth, 29.5, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`0${idx + 1}. ${rival.name}`, margin + 3, y + 1.8);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(61, 90, 88);
    trackAndDrawText(rival.area, margin + 3, y + 6.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(17, 17, 17);
    const afterPos = drawWrapped(`Positioning: ${rival.positioning}`, margin + 3, y + 10.8, contentWidth - 6, 3.8);
    drawWrapped(`Counter Strategy: ${rival.counterStrategy}`, margin + 3, afterPos + 0.8, contentWidth - 6, 3.8);
    y += 31.8;
  });

  // =========================================================================
  // PAGE 5: CHAPTER 04 · CORE GROWTH ARCHITECTURE (8 SERVICES)
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 04 · Core Growth Architecture');

  y = 30;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('CHAPTER 04 · CORE GROWTH ARCHITECTURE', margin, y);
  y += 6.5;

  doc.setFont('times', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped('Eight Integrated Growth Stations Built Around CUT & CO.', margin, y, contentWidth, 6.4);
  y += 4;

  ORBITAL_SERVICE_NODES.forEach((node) => {
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`STATION ${node.index} · ${node.classification.toUpperCase()}`, margin, y);
    y += 4.2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(node.title, margin, y);
    y += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(`Execution: ${node.execution}`, margin, y, contentWidth, 3.9);
    y = drawWrapped(`Outcome: ${node.commercialOutcome}`, margin, y + 0.6, contentWidth, 3.9);
    y += 3.2;
  });

  // =========================================================================
  // PAGE 6: CHAPTER 05 PART A · WEBSITE, 5 LANDING PAGES & SEO KEYWORDS
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 05 · Website, Landing Pages & SEO');

  y = 30;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_05_DATA.eyebrow.toUpperCase(), margin, y);
  y += 6.5;

  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_05_DATA.title, margin, y, contentWidth, 6.2);
  y += 4;

  CHAPTER_05_DATA.pillars.forEach((pillar) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`${pillar.index}. ${pillar.title}`, margin, y);
    y += 4.4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(17, 17, 17);
    y = drawWrapped(pillar.description, margin, y, contentWidth, 4.1);
    y += 1.5;
    pillar.highlights.forEach((hl) => {
      y = drawWrapped(`· ${hl}`, margin + 4, y, contentWidth - 4, 4.0);
    });
    y += 3;
  });

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('FIVE DEDICATED SERVICE LANDING PAGES', margin, y);
  y += 4.8;
  CHAPTER_05_DATA.landingPageCategories.forEach((cat, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`0${idx + 1}. ${cat.name}:`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(cat.role, margin + 46, y, contentWidth - 46, 3.9);
    y += 1.4;
  });

  y += 2;
  doc.setFillColor(240, 237, 229);
  doc.rect(margin, y, contentWidth, 26, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('TARGET KARACHI SEO KEYWORDS & WEBSITE BLUEPRINT', margin + 4, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(17, 17, 17);
  const yAfterKw = drawWrapped(
    `SEO Queries: ${CHAPTER_05_DATA.seoKeywords.join(' · ')}`,
    margin + 4,
    y + 11.5,
    contentWidth - 8,
    4.0,
  );
  drawWrapped(
    `Website Pages: ${CHAPTER_05_DATA.websitePages.join(' · ')}`,
    margin + 4,
    yAfterKw + 1.5,
    contentWidth - 8,
    4.0,
  );

  // =========================================================================
  // PAGE 7: CHAPTER 05 PART B · CONVERSION JOURNEY & WHATSAPP BUSINESS API
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 05 · Conversion Funnel & WhatsApp API');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('CHAPTER 05 PART B · DIGITAL FUNNEL & WHATSAPP BUSINESS API', margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped('Six Stage Conversion Funnel & Automated WhatsApp Booking Flows', margin, y, contentWidth, 6.4);
  y += 5;

  CHAPTER_05_DATA.conversionJourneySteps.forEach((step) => {
    doc.setFillColor(240, 237, 229);
    doc.rect(margin, y - 3, contentWidth, 13.5, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`STEP ${step.step}`, margin + 3, y + 1.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(step.label, margin + 22, y + 1.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(39, 39, 42);
    drawWrapped(step.detail, margin + 22, y + 6.5, contentWidth - 25, 3.9);
    y += 15.5;
  });

  y += 5;
  doc.setFillColor(0, 70, 67);
  doc.rect(margin, y, contentWidth, 88, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(215, 230, 228);
  trackAndDrawText('WHATSAPP BUSINESS API CAPABILITIES & COMPLIANCE', margin + 5, y + 7);
  let wy = y + 14;
  CHAPTER_05_DATA.whatsappApiCapabilities.forEach((cap) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(250, 248, 244);
    trackAndDrawText(`· ${cap}`, margin + 5, wy);
    wy += 5.3;
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(215, 230, 228);
  drawWrapped(
    'Operates strictly via approved WhatsApp Business API respecting customer consent and Meta policies. No bulk spam promises and third party API and messaging charges stay separate.',
    margin + 5,
    wy + 3,
    contentWidth - 10,
    4.0,
  );

  // =========================================================================
  // PAGE 8: CHAPTER 06 · 20 MONTHLY DELIVERABLES (12 REELS + 8 STATIC POSTS)
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 06 · Scroll Stopping Studio & Paid Growth');

  y = 30;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('CHAPTER 06 · SCROLL STOPPING STUDIO, CONTENT & META ADS', margin, y);
  y += 6.5;

  doc.setFont('times', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped('20 Monthly Deliverables: 12 Professionally Produced Reels + 8 Static / Art Posts', margin, y, contentWidth, 6.2);
  y += 3;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.3);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('EIGHT STATIC ART POSTS & TWELVE SCROLL STOPPING REELS', margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(17, 17, 17);
  const staticSummary = STATIC_POST_IDEAS.map((s) => `${s.number}. ${s.title}`).join('   ·   ');
  y = drawWrapped(`8 Static Posts: ${staticSummary}`, margin, y, contentWidth, 4.0);
  y += 2.5;
  const reelsSummary = REEL_IDEAS.map((r) => `${r.number}. ${r.title}`).join('   ·   ');
  y = drawWrapped(`12 Studio Reels: ${reelsSummary}`, margin, y, contentWidth, 4.0);
  y += 5;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.3);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('SEVEN RECURRING CONTENT SERIES (HOOKS, MEMES, TRENDS & HUMAN TRUST)', margin, y);
  y += 4.5;

  CREATIVE_CAMPAIGNS.forEach((camp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`· ${camp.title}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(`  ${camp.focus}`, margin + 4, y + 3.8, contentWidth - 4, 3.9);
    y += 1.2;
  });

  y += 2.5;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.3);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('ORGANIC PROOF FIRST FUNNEL & SEGMENTED META ADS (M3 TO M6)', margin, y);
  y += 4.5;
  PERFORMANCE_FUNNEL.forEach((stage) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`${stage.stage} · ${stage.title}`, margin, y);
    y += 3.8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(stage.detail, margin + 4, y, contentWidth - 4, 3.8);
    y += 1.2;
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.0);
  drawWrapped(
    `Meta Campaign Tracks: ${META_AD_CAMPAIGNS.map((m) => `${m.index} ${m.name}`).join(' · ')}`,
    margin,
    y + 1.5,
    contentWidth,
    3.9,
  );

  // =========================================================================
  // PAGE 9: PERSONAL BRANDING, FOUNDER CREDIBILITY & HUMAN CONNECTION
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 06 Part B · Personal Branding & Human Trust');

  y = 26;
  doc.setFillColor(0, 70, 67);
  doc.rect(margin, y, contentWidth, 30, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(215, 230, 228);
  trackAndDrawText(PERSONAL_BRANDING_DATA.eyebrow.toUpperCase(), margin + 4, y + 5.5);
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(250, 248, 244);
  trackAndDrawText(PERSONAL_BRANDING_DATA.headline, margin + 4, y + 12.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.7);
  doc.setTextColor(226, 236, 234);
  drawWrapped(PERSONAL_BRANDING_DATA.subheadline, margin + 4, y + 17.5, contentWidth - 8, 3.6);
  y += 34;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('BUSINESS ACCOUNT VS PERSONAL BRAND & WHY IT MATTERS', margin, y);
  y += 4.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(`· Business Account: ${PERSONAL_BRANDING_DATA.businessVsPersonal.businessAccount}`, margin, y, contentWidth, 3.6);
  y = drawWrapped(`· Personal Brand: ${PERSONAL_BRANDING_DATA.businessVsPersonal.personalBrand}`, margin, y + 0.6, contentWidth, 3.6);
  y = drawWrapped(`· Benefits: ${PERSONAL_BRANDING_DATA.whyItMatters.join(' · ')}`, margin, y + 0.8, contentWidth, 3.6);
  y += 3.2;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('VERIFIED FOUNDER CREDIBILITY & ACHIEVEMENT STORYTELLING', margin, y);
  y += 4.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.7);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(PERSONAL_BRANDING_DATA.verifiedAchievements.pillars.join('  ·  '), margin, y, contentWidth, 3.6);
  doc.setTextColor(61, 90, 88);
  y = drawWrapped(PERSONAL_BRANDING_DATA.verifiedAchievements.rule, margin, y + 0.8, contentWidth, 3.5);
  y += 3.2;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('SEVEN RECURRING FOUNDER & HUMAN CONTENT SERIES', margin, y);
  y += 4.2;
  PERSONAL_BRANDING_DATA.recurringSeries.forEach((series) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`· ${series.name}:`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(series.detail, margin + 52, y, contentWidth - 52, 3.5);
    y += 0.6;
  });

  y += 2.2;
  doc.setFillColor(240, 237, 229);
  doc.rect(margin, y, contentWidth, 36, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('REX MEDIA PERSONAL BRANDING CONSULTANCY (INCLUDED WITHIN MONTHLY RETAINER)', margin + 4, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(17, 17, 17);
  const afterCons = drawWrapped(PERSONAL_BRANDING_DATA.consultancyPillars.join('  ·  '), margin + 4, y + 9.8, contentWidth - 8, 3.5);
  drawWrapped(PERSONAL_BRANDING_DATA.scopeBoundaryNote, margin + 4, afterCons + 1, contentWidth - 8, 3.5);
  y += 39.5;

  doc.setFillColor(6, 41, 39);
  doc.rect(margin, y, contentWidth, 25, 'F');
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(250, 248, 244);
  trackAndDrawText(PERSONAL_BRANDING_DATA.closingBanner.primaryHeadline, margin + 4, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(226, 236, 234);
  const afterClosing = drawWrapped(PERSONAL_BRANDING_DATA.closingBanner.mantraOne, margin + 4, y + 12.8, contentWidth - 8, 3.6);
  drawWrapped(PERSONAL_BRANDING_DATA.closingBanner.mantraTwo, margin + 4, afterClosing + 0.8, contentWidth - 8, 3.6);

  // =========================================================================
  // PAGE 10: CHAPTER 07 · ORGANIC PROOF FIRST ROADMAP & ACCOUNTABILITY
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 07 · Organic Proof First Roadmap');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_07_DATA.eyebrow.toUpperCase(), margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_07_DATA.title, margin, y, contentWidth, 6.4);
  y += 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(39, 39, 42);
  y = drawWrapped(CHAPTER_07_DATA.subtitle, margin, y, contentWidth, 4.4);
  y += 5;

  CHAPTER_07_DATA.phases.forEach((p) => {
    doc.setFillColor(240, 237, 229);
    doc.rect(margin, y - 3, contentWidth, 35, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`${p.phase.toUpperCase()} · ${p.title.toUpperCase()}`, margin + 3, y + 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(17, 17, 17);
    let innerY = drawWrapped(p.summary, margin + 3, y + 7, contentWidth - 6, 4.0);
    p.deliverables.slice(0, 3).forEach((d) => {
      trackAndDrawText(`· ${d}`, margin + 5, innerY + 1);
      innerY += 4.2;
    });
    y += 38;
  });

  y += 2;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('THREE PILLAR COMMERCIAL ACCOUNTABILITY', margin, y);
  y += 5.5;

  CHAPTER_07_DATA.accountabilityPillars.forEach((pillar) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`${pillar.index}. ${pillar.title}  (${pillar.metrics})`, margin, y);
    y += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(pillar.detail, margin + 4, y, contentWidth - 4, 4.0);
    y += 2.5;
  });

  // =========================================================================
  // PAGE 11: CHAPTER 08 · INVESTMENT, 10 SERVICE ROWS & ORDER GROWTH
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 08 · Investment & Order Growth');

  y = 30;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_08_DATA.eyebrow.toUpperCase(), margin, y);
  y += 6;

  // Dark Teal Confirmed Retainer Banner (Monthly Only)
  doc.setFillColor(0, 70, 67);
  doc.rect(margin, y, contentWidth, 23, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(215, 230, 228);
  trackAndDrawText('INTEGRATED MONTHLY AGENCY RETAINER  (AD SPEND SEPARATE)', margin + 5, y + 6.5);
  doc.setFont('times', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(250, 248, 244);
  trackAndDrawText(`${CHAPTER_08_DATA.monthlyRetainerLabel} / month`, margin + 5, y + 15.5);
  doc.setFont('courier', 'normal');
  doc.setFontSize(8.4);
  trackAndDrawText(
    'Includes Personal Branding Consultancy & 20 Monthly Assets',
    pageWidth - margin - 5,
    y + 15.5,
    { align: 'right' },
  );
  y += 29;

  // Mandatory Single-Column Vertical Deliverables Breakdown (10 rows)
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.3);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('MONTHLY SERVICE ALLOCATION (SINGLE INTEGRATED RETAINER)', margin, y);
  y += 4.5;

  CHAPTER_08_DATA.deliverables.forEach((row, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 240 : 255, idx % 2 === 0 ? 237 : 255, idx % 2 === 0 ? 229 : 255);
    doc.rect(margin, y - 3, contentWidth, 9.2, 'F');

    doc.setFont('courier', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(row.code, margin + 2.5, y + 1);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(row.service, margin + 10, y + 0.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(61, 90, 88);
    trackAndDrawText(row.benefit, margin + 10, y + 4.3);

    doc.setFont('courier', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(row.priceLabel, pageWidth - margin - 2.5, y + 1.8, {
      align: 'right',
    });

    y += 9.8;
  });

  // Total Row
  doc.setFillColor(0, 70, 67);
  doc.rect(margin, y - 2.5, contentWidth, 8.2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(250, 248, 244);
  trackAndDrawText('TOTAL MONTHLY REX MEDIA RETAINER', margin + 3, y + 2.8);
  doc.setFont('courier', 'bold');
  trackAndDrawText(CHAPTER_08_DATA.monthlyRetainerLabel, pageWidth - margin - 3, y + 2.8, {
    align: 'right',
  });
  y += 12;

  // Separate Monthly Meta Advertising Budget (No Cumulative Totals)
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('SEPARATE MONTHLY META ADS BUDGET (MONTHS 3 TO 6 · PAID DIRECTLY TO META)', margin, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(17, 17, 17);
  CHAPTER_08_DATA.adBudgetScenarios.forEach((tier) => {
    trackAndDrawText(
      `· ${tier.tier}: ${tier.monthlyAmount} (${tier.scopeLabel})`,
      margin,
      y,
    );
    y += 4.2;
  });
  y += 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.9);
  doc.setTextColor(61, 90, 88);
  y = drawWrapped(
    'Personal branding consultancy, website development, 5 service landing pages, and WhatsApp Business API integration setup are included within the monthly retainer. Third party WhatsApp API platform/conversation fees, domain, hosting, and paid tools remain separate.',
    margin,
    y,
    contentWidth,
    3.9,
  );

  // Order Your Growth Interactive Links Box
  y += 3;
  doc.setFillColor(240, 237, 229);
  doc.rect(margin, y, contentWidth, 21, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('Approve & Launch CUT & CO. Six Month Growth', margin + 4, y + 6);

  doc.setFont('courier', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(17, 17, 17);
  trackAndDrawText(`Email: ${AGENCY_CONFIG.email}`, margin + 4, y + 11.8);
  doc.link(margin + 4, y + 8.5, 65, 5, { url: `mailto:${AGENCY_CONFIG.email}` });

  trackAndDrawText(`WhatsApp & Call: ${AGENCY_CONFIG.phoneDisplay}`, margin + 74, y + 11.8);
  doc.link(margin + 74, y + 8.5, 68, 5, { url: AGENCY_CONFIG.whatsappHref });

  trackAndDrawText(`Web: ${AGENCY_CONFIG.websiteLabel}  ·  ${AGENCY_CONFIG.instagramHandle}`, margin + 4, y + 17.5);
  doc.link(margin + 4, y + 14.5, 90, 5, { url: AGENCY_CONFIG.websiteUrl });

  return {
    doc,
    pageCount: doc.getNumberOfPages(),
    logoEmbedded,
    allTextLines,
  };
}

export function downloadProposalPdf(
  logoLightDataUrl?: string | null,
  logoDarkDataUrl?: string | null,
): void {
  const { doc } = buildProposalPdfDocument(logoLightDataUrl, logoDarkDataUrl);
  // Synchronous save inside click gesture for mobile/tablet compatibility
  doc.save('CUT-AND-CO-Rex-Media-Growth-Proposal.pdf');
}

export function verifyPdfTextZeroDashes(lines: string[]): string[] {
  return lines.filter((line) => hasDisallowedDash(line));
}
