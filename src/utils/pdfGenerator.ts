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

  // Placeholder page numbers mapped to actual generated pages below
  const chapterPageMap = [2, 3, 4, 5, 6, 7, 8, 9];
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

  // =========================================================================
  // PAGE 4: CHAPTER 03 · COMPETITIVE LANDSCAPE (5 VERIFIED RIVALS)
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 03 · Karachi Competitive Landscape');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_03_DATA.eyebrow.toUpperCase(), margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_03_DATA.title, margin, y, contentWidth, 6.8);
  y += 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(39, 39, 42);
  y = drawWrapped(CHAPTER_03_DATA.subtitle, margin, y, contentWidth, 4.6);
  y += 6;

  CHAPTER_03_DATA.competitors.forEach((rival, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 240 : 255, idx % 2 === 0 ? 237 : 255, idx % 2 === 0 ? 229 : 255);
    doc.rect(margin, y - 3, contentWidth, 34, 'F');
    doc.setDrawColor(0, 70, 67);
    doc.setLineWidth(0.2);
    doc.rect(margin, y - 3, contentWidth, 34, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`0${idx + 1}. ${rival.name}`, margin + 3, y + 2);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(61, 90, 88);
    trackAndDrawText(rival.area, margin + 3, y + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 17, 17);
    const afterPos = drawWrapped(`Positioning: ${rival.positioning}`, margin + 3, y + 12.5, contentWidth - 6, 4.2);
    drawWrapped(`CUT & CO. Counter Strategy: ${rival.counterStrategy}`, margin + 3, afterPos + 1, contentWidth - 6, 4.2);
    y += 37;
  });

  // =========================================================================
  // PAGE 5: CHAPTER 04 · CORE GROWTH ARCHITECTURE (8 SERVICES)
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 04 · Core Growth Architecture');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('CHAPTER 04 · CORE GROWTH ARCHITECTURE', margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped('Eight Integrated Growth Stations Built Around CUT & CO.', margin, y, contentWidth, 6.8);
  y += 6;

  ORBITAL_SERVICE_NODES.forEach((node) => {
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`STATION ${node.index} · ${node.classification.toUpperCase()}`, margin, y);
    y += 4.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(node.title, margin, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(`Execution: ${node.execution}`, margin, y, contentWidth, 4.2);
    y = drawWrapped(`Outcome: ${node.commercialOutcome}`, margin, y + 0.8, contentWidth, 4.2);
    y += 4.5;
  });

  // =========================================================================
  // PAGE 6: CHAPTER 05 · SEARCH, GEO & WEBSITE CONVERSION
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 05 · Search, GEO & Website Conversion');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_05_DATA.eyebrow.toUpperCase(), margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_05_DATA.title, margin, y, contentWidth, 6.8);
  y += 5;

  CHAPTER_05_DATA.pillars.forEach((pillar) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`${pillar.index}. ${pillar.title}`, margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(17, 17, 17);
    y = drawWrapped(pillar.description, margin, y, contentWidth, 4.6);
    y += 2;
    pillar.highlights.forEach((hl) => {
      trackAndDrawText(`· ${hl}`, margin + 4, y);
      y += 4.5;
    });
    y += 5;
  });

  doc.setFillColor(240, 237, 229);
  doc.rect(margin, y, contentWidth, 34, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('TARGET KARACHI SEARCH INTENTS & WEBSITE ARCHITECTURE', margin + 4, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(17, 17, 17);
  const yAfterKw = drawWrapped(
    `Local Queries: ${CHAPTER_05_DATA.seoKeywords.join(' · ')}`,
    margin + 4,
    y + 13,
    contentWidth - 8,
    4.4,
  );
  drawWrapped(
    `Eight Website Pages: ${CHAPTER_05_DATA.websitePages.join(' · ')}`,
    margin + 4,
    yAfterKw + 2,
    contentWidth - 8,
    4.4,
  );

  // =========================================================================
  // PAGE 7: CHAPTER 06 · CONTENT STUDIO, CAMPAIGNS & PERFORMANCE FUNNEL
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 06 · Content Studio, Campaigns & Paid Growth');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('CHAPTER 06 · CONTENT STUDIO, CAMPAIGNS & META ADS ARCHITECTURE', margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped('24 Monthly Deliverables: 12 Static Posts + 12 Studio Reels', margin, y, contentWidth, 6.8);
  y += 4;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('TWELVE STATIC POST CONCEPTS & TWELVE STUDIO REELS', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(17, 17, 17);
  const staticSummary = STATIC_POST_IDEAS.map((s) => `${s.number}. ${s.title}`).join('   ·   ');
  y = drawWrapped(`Static Grid: ${staticSummary}`, margin, y, contentWidth, 4.3);
  y += 3;
  const reelsSummary = REEL_IDEAS.map((r) => `${r.number}. ${r.title}`).join('   ·   ');
  y = drawWrapped(`Studio Reels: ${reelsSummary}`, margin, y, contentWidth, 4.3);
  y += 6;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('SEVEN RECURRING BRAND CAMPAIGNS', margin, y);
  y += 5;

  CREATIVE_CAMPAIGNS.forEach((camp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`· ${camp.title}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(`  ${camp.focus}`, margin + 4, y + 4, contentWidth - 4, 4.1);
    y += 1.5;
  });

  y += 3;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('FOUR STAGE CONVERSION FUNNEL & SEGMENTED META ADS (MONTHS 3 TO 6)', margin, y);
  y += 5;
  PERFORMANCE_FUNNEL.forEach((stage) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`${stage.stage} · ${stage.title}`, margin, y);
    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(stage.detail, margin + 4, y, contentWidth - 4, 4.0);
    y += 1.5;
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  drawWrapped(
    `Meta Campaign Tracks: ${META_AD_CAMPAIGNS.map((m) => `${m.index} ${m.name}`).join(' · ')}`,
    margin,
    y + 2,
    contentWidth,
    4.1,
  );

  // =========================================================================
  // PAGE 8: CHAPTER 07 · SIX MONTH ROADMAP & ACCOUNTABILITY
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 07 · Six Month Roadmap & Accountability');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_07_DATA.eyebrow.toUpperCase(), margin, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(17, 17, 17);
  y = drawWrapped(CHAPTER_07_DATA.title, margin, y, contentWidth, 6.8);
  y += 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(39, 39, 42);
  y = drawWrapped(CHAPTER_07_DATA.subtitle, margin, y, contentWidth, 4.6);
  y += 6;

  CHAPTER_07_DATA.phases.forEach((p) => {
    doc.setFillColor(240, 237, 229);
    doc.rect(margin, y - 3, contentWidth, 34, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(`${p.phase.toUpperCase()} · ${p.title.toUpperCase()}`, margin + 3, y + 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 17, 17);
    let innerY = drawWrapped(p.summary, margin + 3, y + 7.5, contentWidth - 6, 4.2);
    p.deliverables.slice(0, 3).forEach((d) => {
      trackAndDrawText(`· ${d}`, margin + 5, innerY + 1);
      innerY += 4.3;
    });
    y += 38;
  });

  y += 2;
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('THREE PILLAR COMMERCIAL ACCOUNTABILITY (16 TRACKED METRICS)', margin, y);
  y += 6;

  CHAPTER_07_DATA.accountabilityPillars.forEach((pillar) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(`${pillar.index}. ${pillar.title}  (${pillar.metrics})`, margin, y);
    y += 4.3;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(39, 39, 42);
    y = drawWrapped(pillar.detail, margin + 4, y, contentWidth - 4, 4.2);
    y += 3;
  });

  // =========================================================================
  // PAGE 9: CHAPTER 08 · INVESTMENT, SINGLE COLUMN BREAKDOWN & ORDER GROWTH
  // =========================================================================
  doc.addPage();
  drawPageChrome('Chapter 08 · Investment & Order Growth');

  y = 32;
  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(CHAPTER_08_DATA.eyebrow.toUpperCase(), margin, y);
  y += 7;

  // Dark Teal Confirmed Retainer Banner
  doc.setFillColor(0, 70, 67);
  doc.rect(margin, y, contentWidth, 26, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(215, 230, 228);
  trackAndDrawText('INTEGRATED SIX MONTH MONTHLY RETAINER  (AD SPEND SEPARATE)', margin + 5, y + 7);
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(250, 248, 244);
  trackAndDrawText(`${CHAPTER_08_DATA.monthlyRetainerLabel} / month`, margin + 5, y + 17);
  doc.setFont('courier', 'normal');
  doc.setFontSize(9);
  trackAndDrawText(
    `Six Month Retainer: ${CHAPTER_08_DATA.sixMonthRetainerLabel}`,
    pageWidth - margin - 5,
    y + 17,
    { align: 'right' },
  );
  y += 33;

  // Mandatory Single-Column Vertical Deliverables Breakdown
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('MONTHLY SERVICE ALLOCATION (SINGLE INTEGRATED RETAINER)', margin, y);
  y += 5;

  CHAPTER_08_DATA.deliverables.forEach((row, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 240 : 255, idx % 2 === 0 ? 237 : 255, idx % 2 === 0 ? 229 : 255);
    doc.rect(margin, y - 3.5, contentWidth, 10.5, 'F');

    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(0, 70, 67);
    trackAndDrawText(row.code, margin + 2.5, y + 1);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(row.service, margin + 11, y + 0.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(61, 90, 88);
    trackAndDrawText(row.benefit, margin + 11, y + 4.8);

    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(17, 17, 17);
    trackAndDrawText(row.priceLabel, pageWidth - margin - 2.5, y + 2, {
      align: 'right',
    });

    y += 11.2;
  });

  // Total Row
  doc.setFillColor(0, 70, 67);
  doc.rect(margin, y - 3, contentWidth, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(250, 248, 244);
  trackAndDrawText('TOTAL MONTHLY REX MEDIA RETAINER', margin + 3, y + 2.8);
  doc.setFont('courier', 'bold');
  trackAndDrawText(CHAPTER_08_DATA.monthlyRetainerLabel, pageWidth - margin - 3, y + 2.8, {
    align: 'right',
  });
  y += 14;

  // Separate Advertising Budget & Total 6 Month Investment
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('SEPARATE META ADS BUDGET (MONTHS 3 TO 6) & SIX MONTH TOTAL', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(17, 17, 17);
  CHAPTER_08_DATA.adBudgetScenarios.forEach((tier) => {
    trackAndDrawText(
      `· ${tier.tier}: ${tier.monthlyAmount} (${tier.fourMonthTotal})`,
      margin,
      y,
    );
    y += 4.5;
  });
  y += 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText(
    `Combined Six Month Investment (Agency + 4 Month Ad Budget): ${CHAPTER_08_DATA.combinedSixMonthLabel}`,
    margin,
    y,
  );
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(61, 90, 88);
  y = drawWrapped(
    'Website development is included initially within the retainer; subsequent months cover maintenance and optimization. Domain, hosting, paid third party subscriptions, and taxes remain excluded unless specifically agreed.',
    margin,
    y,
    contentWidth,
    4.1,
  );

  // Order Your Growth Interactive Links Box
  y += 4;
  doc.setFillColor(240, 237, 229);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0, 70, 67);
  trackAndDrawText('Approve & Launch CUT & CO. Six Month Growth', margin + 4, y + 7);

  doc.setFont('courier', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(17, 17, 17);
  trackAndDrawText(`Email: ${AGENCY_CONFIG.email}`, margin + 4, y + 13.5);
  doc.link(margin + 4, y + 10, 65, 5, { url: `mailto:${AGENCY_CONFIG.email}` });

  trackAndDrawText(`WhatsApp & Call: ${AGENCY_CONFIG.phoneDisplay}`, margin + 74, y + 13.5);
  doc.link(margin + 74, y + 10, 68, 5, { url: AGENCY_CONFIG.whatsappHref });

  trackAndDrawText(`Web: ${AGENCY_CONFIG.websiteLabel}  ·  ${AGENCY_CONFIG.instagramHandle}`, margin + 4, y + 19.5);
  doc.link(margin + 4, y + 16, 90, 5, { url: AGENCY_CONFIG.websiteUrl });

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
