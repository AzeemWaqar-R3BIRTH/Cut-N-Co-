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

test('2D intro dive pose clamps bounds and opens shears, iris, and doors cleanly before plunge', () => {
  const start = evaluateDivePose(-0.2);
  assert.equal(start.progress, 0);
  assert.equal(start.doorOpenDeg, 0);
  assert.equal(start.irisApertureOpen, 0);
  assert.equal(start.shearSweepDeg, 0);
  assert.equal(start.plungeProgress, 0);
  assert.equal(start.completed, false);

  const prePlunge = evaluateDivePose(0.56);
  assert.ok(
    prePlunge.doorOpenDeg > 90,
    `Expected doorOpenDeg > 90 before plunge, got ${prePlunge.doorOpenDeg}`,
  );
  assert.equal(prePlunge.irisApertureOpen, 1);
  assert.equal(prePlunge.shearSweepDeg, 68);
  assert.equal(prePlunge.plungeProgress, 0);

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

test('proposal structure, 5 rivals, exact contact info, CNAME, and Chapter 08 math', () => {
  assert.equal(CHAPTERS.length, 8);
  assert.equal(CHAPTER_03_DATA.competitors.length, 5);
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

  const deliverablesSum = CHAPTER_08_DATA.deliverables.reduce(
    (sum, item) => sum + item.monthlyPricePkr,
    0,
  );
  assert.equal(deliverablesSum, 275000);
  assert.equal(CHAPTER_08_DATA.monthlyRetainerPkr, 275000);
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
  assert.ok(joined.includes('+923102908090'));
  assert.ok(joined.includes('contact@rexmedia.ae'));
  assert.ok(joined.includes('JAS Tower'));
  assert.ok(joined.includes('WhatsApp Business API'));
  assert.ok(joined.includes("Sajid's Salon"));
  assert.ok(joined.includes('Facial in Karachi'));
  assert.ok(joined.includes('People Trust People Before They Trust Brands.'));
  assert.ok(joined.includes('People Connect With People Before They Connect With Businesses.'));
  assert.ok(joined.includes('12 Professionally Produced Reels + 8 Static / Art Posts'));
  assert.equal(/12\s+static|24\s+monthly|luxury\s+facial|fiftyseven/i.test(joined), false);

  const dashViolations = verifyPdfTextZeroDashes(result.allTextLines);
  assert.deepEqual(dashViolations, []);
});
