import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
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
import { resolveCursorTheme } from './cursorLuminance';
import { evaluateDivePose, shouldBypassIntro } from './divePose';
import {
  ORBITAL_SERVICE_NODES,
  computeOrbitalNodePosition,
  filterOrbitalNodes,
} from './orbitalGraph';
import {
  buildProposalPdfDocument,
  verifyPdfTextZeroDashes,
} from './pdfGenerator';
import {
  findDisallowedDashViolations,
  hasDisallowedDash,
} from './textSanitizer';

test('2D intro haircut transformation pose clamps bounds, executes 3 snips, trims hair, sweeps shimmer, and morphs into proposal', () => {
  const start = evaluateDivePose(-0.2);
  assert.equal(start.progress, 0);
  assert.equal(start.hairTrimProgress, 0);
  assert.equal(start.frontTrim, 0);
  assert.equal(start.crownTrim, 0);
  assert.equal(start.napeTrim, 0);
  assert.equal(start.proposalMorphProgress, 0);
  assert.equal(start.completed, false);

  // Snip 1 (front), Snip 2 (crown), Snip 3 (nape)
  const snip1 = evaluateDivePose(0.265);
  assert.ok(snip1.snipFlash > 0.3, `Expected front snipFlash > 0.3, got ${snip1.snipFlash}`);
  assert.ok(snip1.frontTrim > 0.5 && snip1.crownTrim === 0);
  assert.ok(snip1.shearOpenFactor < 0.5, `Expected shear blades closing at snip 1, got ${snip1.shearOpenFactor}`);

  const snip2 = evaluateDivePose(0.405);
  assert.ok(snip2.snipFlash > 0.3, `Expected crown snipFlash > 0.3, got ${snip2.snipFlash}`);
  assert.ok(snip2.crownTrim > 0.5 && snip2.napeTrim === 0);
  assert.ok(snip2.shearOpenFactor < 0.5);

  const snip3 = evaluateDivePose(0.545);
  assert.ok(snip3.snipFlash > 0.3, `Expected nape snipFlash > 0.3, got ${snip3.snipFlash}`);
  assert.ok(snip3.napeTrim > 0.5);
  assert.ok(snip3.shearOpenFactor < 0.5);

  // Post-cut shimmer reveal with all sections trimmed and locks falling
  const postCut = evaluateDivePose(0.64);
  assert.equal(postCut.hairTrimProgress, 1);
  assert.ok(postCut.frontFallProgress > 0.8 && postCut.crownFallProgress > 0.5 && postCut.napeFallProgress > 0.2);
  assert.ok(postCut.shimmerProgress > 0 && postCut.shimmerProgress < 1);
  assert.equal(postCut.proposalMorphProgress, 0);

  // Morph into 8 cascading proposal sheets + architectural zoom
  const morph = evaluateDivePose(0.84);
  assert.ok(morph.proposalMorphProgress > 0.4, `Expected morph > 0.4, got ${morph.proposalMorphProgress}`);
  assert.ok(morph.zoomScale > 1.1, `Expected zoomScale > 1.1, got ${morph.zoomScale}`);

  // Full sweep NaN guard across timeline
  for (let i = 0; i <= 100; i += 1) {
    const p = evaluateDivePose(i / 100);
    for (const [k, v] of Object.entries(p)) {
      if (typeof v === 'number') {
        assert.ok(Number.isFinite(v), `Non-finite pose value for ${k} at t=${i / 100}: ${v}`);
      }
    }
  }

  const end = evaluateDivePose(1.3);
  assert.equal(end.progress, 1);
  assert.equal(end.veilOpacity, 1);
  assert.equal(end.completed, true);
});

test('intro bypasses automatically on ?autostart=1 or prefers-reduced-motion', () => {
  assert.equal(shouldBypassIntro('?autostart=1', false), true);
  assert.equal(shouldBypassIntro('?foo=bar&autostart=1', false), true);
  assert.equal(shouldBypassIntro('', true), true);
  assert.equal(shouldBypassIntro('', false), false);
});

test('proposal structure, 4 rivals, exact contact info, CNAME, and Chapter 08 math', () => {
  assert.equal(CHAPTERS.length, 8);
  assert.equal(CHAPTER_03_DATA.competitors.length, 4);
  assert.equal(
    CHAPTER_03_DATA.competitors.some((c) => /extans|shahid/i.test(c.name)),
    false,
  );
  assert.equal(STATIC_POST_IDEAS.length, 8);
  assert.equal(REEL_IDEAS.length, 12);
  assert.equal(CREATIVE_CAMPAIGNS.length, 7);
  assert.equal(META_AD_CAMPAIGNS.length, 8);
  assert.equal(CHAPTER_08_DATA.deliverables.length, 10);
  assert.equal(CHAPTER_05_DATA.landingPageCategories.length, 5);
  assert.equal(CHAPTER_05_DATA.conversionJourneySteps.length, 6);
  assert.ok(CHAPTER_05_DATA.seoKeywords.includes('Facial in Karachi'));
  assert.equal(CHAPTER_05_DATA.seoKeywords.includes('Luxury Facial in Karachi'), false);

  assert.equal(AGENCY_CONFIG.email, 'contact@rexmedia.ae');
  assert.equal(AGENCY_CONFIG.phoneDisplay, '+923102908090');
  assert.equal(AGENCY_CONFIG.whatsappHref, 'https://wa.me/923102908090');
  assert.equal(AGENCY_CONFIG.telHref, 'tel:+923102908090');
  assert.equal(AGENCY_CONFIG.instagramHandle, '@rexmedia.ae');
  assert.equal(CLIENT_CONFIG.instagramHandle, '@cutandcopk');

  assert.equal(CHAPTER_08_DATA.monthlyRetainerPkr, 275000);
  assert.equal(
    /PKR\s*(10,000|20,000|25,000|40,000|60,000)|monthlyPricePkr|priceLabel/i.test(
      JSON.stringify(CHAPTER_08_DATA.deliverables),
    ),
    false,
  );
  assert.equal(PERSONAL_BRANDING_DATA.recurringSeries.length, 7);
  assert.equal(PERSONAL_BRANDING_DATA.consultancyPillars.length, 10);

  const allProposalJson = JSON.stringify({
    CHAPTER_01_DATA,
    CHAPTER_02_DATA,
    CHAPTER_03_DATA,
    CHAPTER_05_DATA,
    PERSONAL_BRANDING_DATA,
    CHAPTER_07_DATA,
    CHAPTER_08_DATA,
    STATIC_POST_IDEAS,
    REEL_IDEAS,
    ORBITAL_SERVICE_NODES,
  });
  assert.equal(/12\s+static|24\s+monthly|twenty\s+four\s+monthly|luxury\s+facial/i.test(allProposalJson), false);
  assert.equal(/1,650,000|1650000|1,850,000|1850000|2,250,000|2250000|200,000|400,000|600,000/.test(allProposalJson), false);
  assert.ok(allProposalJson.includes('WhatsApp Business API'));
  assert.ok(allProposalJson.includes("Sajid's Salon"));
  assert.ok(allProposalJson.includes('Build Organic Proof'));
  assert.ok(allProposalJson.includes('People Trust People Before They Trust Brands.'));
  assert.ok(allProposalJson.includes('People Connect With People Before They Connect With Businesses.'));

  const cnamePath = path.resolve(process.cwd(), 'public/CNAME');
  const cname = fs.readFileSync(cnamePath, 'utf8').trim();
  assert.equal(cname, 'cutandco.rexmedia.ae');
});

test('strict zero-hyphen and zero-dash enforcement across all proposal data and index.html', () => {
  const datasets = {
    AGENCY_CONFIG,
    CLIENT_CONFIG,
    CHAPTERS,
    CHAPTER_01_DATA,
    CHAPTER_02_DATA,
    CHAPTER_03_DATA,
    CHAPTER_05_DATA,
    PERSONAL_BRANDING_DATA,
    CHAPTER_07_DATA,
    CHAPTER_08_DATA,
    STATIC_POST_IDEAS,
    REEL_IDEAS,
    CREATIVE_CAMPAIGNS,
    META_AD_CAMPAIGNS,
    PERFORMANCE_FUNNEL,
    ORBITAL_SERVICE_NODES,
  };
  const violations = findDisallowedDashViolations(datasets);
  assert.deepEqual(violations, []);

  // Verify no pricing strings leak into Chapters 01 through 07 data
  const preChapter08Json = JSON.stringify({
    CHAPTER_01_DATA,
    CHAPTER_02_DATA,
    CHAPTER_03_DATA,
    CHAPTER_05_DATA,
    PERSONAL_BRANDING_DATA,
    CHAPTER_07_DATA,
    STATIC_POST_IDEAS,
    REEL_IDEAS,
    CREATIVE_CAMPAIGNS,
    META_AD_CAMPAIGNS,
    PERFORMANCE_FUNNEL,
    ORBITAL_SERVICE_NODES,
  });
  assert.equal(/PKR|275,000|1,650,000/i.test(preChapter08Json), false);

  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  assert.ok(titleMatch);
  assert.equal(hasDisallowedDash(titleMatch[1]), false);
});

test('adaptive cursor luminance calculation, orbital presets, and collision-free mobile spacing', () => {
  assert.equal(
    resolveCursorTheme({ backgroundColor: 'rgb(0, 70, 67)' }),
    'light',
  );
  assert.equal(
    resolveCursorTheme({ backgroundColor: 'rgb(250, 248, 244)' }),
    'dark',
  );
  assert.equal(resolveCursorTheme({ explicitTheme: 'dark' }), 'light');
  assert.equal(resolveCursorTheme({ explicitTheme: 'light' }), 'dark');

  assert.equal(filterOrbitalNodes('all').length, 8);
  assert.equal(filterOrbitalNodes('demand').length, 3);
  assert.equal(filterOrbitalNodes('trust').length, 2);
  assert.equal(filterOrbitalNodes('conversion').length, 3);

  const p0 = computeOrbitalNodePosition(0, 8, 0.5, 0, 200, 180);
  const p4 = computeOrbitalNodePosition(4, 8, 0.5, 0, 200, 180);
  assert.ok(Math.abs(p0.x + p4.x) < 1e-6);
  assert.ok(Math.abs(p0.y + p4.y) < 1e-6);

  // Verify 360px mobile stage (~328px inner width x 340px height) guarantees zero overlap
  const w = 328;
  const h = 340;
  const baseRx = Math.min(w * 0.35, h * 0.34, 126);
  const baseRy = Math.min(w * 0.35, h * 0.34, 122);
  const mobileBadgeDiameter = 40;
  const hubRadius = 40;

  for (const spreadVal of [0, 0.65, 1]) {
    const pts = Array.from({ length: 8 }, (_, idx) =>
      computeOrbitalNodePosition(idx, 8, spreadVal, 0.4, baseRx, baseRy),
    );
    for (let i = 0; i < pts.length; i += 1) {
      const distHub = Math.hypot(pts[i].x, pts[i].y);
      assert.ok(
        distHub > hubRadius + mobileBadgeDiameter * 0.5 + 10,
        `Mobile node overlaps central hub at spread ${spreadVal}: dist=${distHub}`,
      );
      for (let j = i + 1; j < pts.length; j += 1) {
        const distNodes = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        assert.ok(
          distNodes > mobileBadgeDiameter + 10,
          `Mobile nodes ${i} and ${j} overlap at spread ${spreadVal}: dist=${distNodes}`,
        );
      }
    }
  }
});

test('synchronous PDF output builds cleanly with embedded logo, exact copy, and zero dashes', () => {
  const lightPngPath = path.resolve(
    process.cwd(),
    'public/assets/brand/rex-media-logo-light.png',
  );
  const darkPngPath = path.resolve(
    process.cwd(),
    'public/assets/brand/rex-media-logo-dark.png',
  );
  const lightB64 = `data:image/png;base64,${fs
    .readFileSync(lightPngPath)
    .toString('base64')}`;
  const darkB64 = `data:image/png;base64,${fs
    .readFileSync(darkPngPath)
    .toString('base64')}`;

  const result = buildProposalPdfDocument(lightB64, darkB64);
  assert.equal(result.pageCount, 11);
  assert.equal(result.logoEmbedded, true);

  const joined = result.allTextLines.join(' ');
  assert.ok(joined.includes('PKR 275,000'));
  assert.equal(/1,650,000|1,850,000|2,250,000|200,000|400,000|600,000/.test(joined), false);
  assert.equal(/PKR\s*(10,000|20,000|25,000|40,000|60,000)/.test(joined), false);
  assert.ok(joined.includes('+923102908090'));
  assert.ok(joined.includes('contact@rexmedia.ae'));
  assert.ok(joined.includes('JAS Tower'));
  assert.ok(joined.includes('WhatsApp Business API'));
  assert.ok(joined.includes("Sajid's Salon"));
  assert.ok(joined.includes('Facial in Karachi'));
  assert.ok(joined.includes('People Trust People Before They Trust Brands.'));
  assert.ok(joined.includes('People Connect With People Before They Connect With Businesses.'));
  assert.ok(joined.includes('12 Professionally Produced Reels + 8 Static / Art Posts'));
  assert.equal(/12\s+static|24\s+monthly|luxury\s+facial|fiftyseven|extans|shahid/i.test(joined), false);

  const dashViolations = verifyPdfTextZeroDashes(result.allTextLines);
  assert.deepEqual(dashViolations, []);
});
