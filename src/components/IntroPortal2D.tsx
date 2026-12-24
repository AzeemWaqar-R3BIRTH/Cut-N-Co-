import { Volume2, VolumeX, ArrowRight, Scissors } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CLIENT_CONFIG } from '../data/proposalData';
import {
  DIVE_DURATION_SECONDS,
  DivePose,
  HAIR_SNIP_EVENTS,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  evaluateDivePose,
  lerp,
} from '../utils/divePose';
import { proposalAudio } from '../utils/proposalAudio';

interface IntroPortal2DProps {
  active: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onComplete: () => void;
}

interface DustMote {
  orbitRadius: number;
  baseAngle: number;
  speed: number;
  size: number;
  alpha: number;
}

interface CutLockSpec {
  offsetX: number;
  offsetY: number;
  driftX: number;
  dropY: number;
  rotStart: number;
  rotSpin: number;
  length: number;
  width: number;
  curve: number;
  swayPhase: number;
  swayAmp: number;
}

const DUST_MOTES: DustMote[] = Array.from({ length: 24 }, (_, idx) => ({
  orbitRadius: 0.95 + ((idx * 17) % 13) * 0.085,
  baseAngle: (idx / 24) * Math.PI * 2,
  speed: (idx % 2 === 0 ? 1 : -1) * (0.09 + ((idx * 11) % 7) * 0.018),
  size: 1.2 + (idx % 3) * 0.75,
  alpha: 0.16 + (idx % 4) * 0.075,
}));

const SNIP_PITCHES: [number, number, number] = [0.95, 1.04, 1.12];

const FRONT_LOCKS: CutLockSpec[] = [
  { offsetX: 0.02, offsetY: 0.0, driftX: 0.34, dropY: 1.95, rotStart: -0.4, rotSpin: 1.9, length: 0.28, width: 0.055, curve: 0.11, swayPhase: 0.2, swayAmp: 0.08 },
  { offsetX: 0.09, offsetY: 0.06, driftX: 0.56, dropY: 2.15, rotStart: 0.25, rotSpin: -2.2, length: 0.22, width: 0.044, curve: -0.09, swayPhase: 1.4, swayAmp: 0.1 },
  { offsetX: -0.04, offsetY: 0.03, driftX: 0.18, dropY: 2.05, rotStart: -0.15, rotSpin: 2.5, length: 0.19, width: 0.038, curve: 0.08, swayPhase: 2.8, swayAmp: 0.07 },
  { offsetX: 0.06, offsetY: -0.02, driftX: 0.44, dropY: 1.75, rotStart: 0.6, rotSpin: -1.6, length: 0.15, width: 0.032, curve: -0.06, swayPhase: 4.1, swayAmp: 0.09 },
];

const CROWN_LOCKS: CutLockSpec[] = [
  { offsetX: -0.06, offsetY: 0.0, driftX: -0.32, dropY: 2.25, rotStart: 0.2, rotSpin: -2.1, length: 0.26, width: 0.048, curve: 0.1, swayPhase: 0.7, swayAmp: 0.09 },
  { offsetX: 0.05, offsetY: 0.03, driftX: 0.38, dropY: 2.4, rotStart: -0.3, rotSpin: 1.75, length: 0.24, width: 0.045, curve: -0.09, swayPhase: 2.1, swayAmp: 0.11 },
  { offsetX: -0.01, offsetY: -0.03, driftX: 0.09, dropY: 2.1, rotStart: 0.55, rotSpin: -2.4, length: 0.17, width: 0.034, curve: 0.06, swayPhase: 3.5, swayAmp: 0.08 },
];

const NAPE_LOCKS: CutLockSpec[] = [
  { offsetX: -0.03, offsetY: 0.02, driftX: -0.42, dropY: 1.55, rotStart: 0.9, rotSpin: -1.8, length: 0.27, width: 0.052, curve: -0.1, swayPhase: 0.4, swayAmp: 0.07 },
  { offsetX: -0.09, offsetY: 0.1, driftX: -0.58, dropY: 1.48, rotStart: 0.5, rotSpin: 2.0, length: 0.22, width: 0.042, curve: 0.08, swayPhase: 1.9, swayAmp: 0.09 },
  { offsetX: 0.02, offsetY: 0.08, driftX: -0.26, dropY: 1.66, rotStart: 1.1, rotSpin: -2.2, length: 0.18, width: 0.035, curve: -0.07, swayPhase: 3.2, swayAmp: 0.06 },
  { offsetX: -0.06, offsetY: -0.04, driftX: -0.48, dropY: 1.4, rotStart: 0.35, rotSpin: 1.6, length: 0.15, width: 0.03, curve: 0.06, swayPhase: 4.6, swayAmp: 0.08 },
];

function drawRoundedRectPath(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.lineTo(x + w - rad, y);
  c.quadraticCurveTo(x + w, y, x + w, y + rad);
  c.lineTo(x + w, y + h - rad);
  c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  c.lineTo(x + rad, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - rad);
  c.lineTo(x, y + rad);
  c.quadraticCurveTo(x, y, x + rad, y);
  c.closePath();
}

function drawArchPath(
  c: CanvasRenderingContext2D,
  halfW: number,
  topY: number,
  bottomY: number,
) {
  const archSpringY = topY + halfW;
  c.beginPath();
  c.moveTo(-halfW, bottomY);
  c.lineTo(-halfW, archSpringY);
  c.arc(0, archSpringY, halfW, Math.PI, 0, false);
  c.lineTo(halfW, bottomY);
  c.closePath();
}

function drawHairCutLocks(
  c: CanvasRenderingContext2D,
  R: number,
  anchorX: number,
  anchorY: number,
  locks: CutLockSpec[],
  fallProgress: number,
) {
  if (fallProgress <= 0.005 || fallProgress >= 0.995) return;
  const gravityT = fallProgress * fallProgress;
  const driftT = easeOutCubic(fallProgress);
  const fadeAlpha =
    fallProgress < 0.08
      ? fallProgress / 0.08
      : fallProgress > 0.65
        ? clamp01(1 - (fallProgress - 0.65) / 0.35)
        : 1;

  locks.forEach((lock) => {
    const sway = Math.sin(fallProgress * Math.PI * 2.6 + lock.swayPhase) * lock.swayAmp;
    const lx = (anchorX + lock.offsetX + lock.driftX * driftT + sway) * R;
    const ly = (anchorY + lock.offsetY + lock.dropY * gravityT) * R;
    const rot = lock.rotStart + lock.rotSpin * easeInOutCubic(fallProgress);
    const len = lock.length * R;
    const wid = lock.width * R;
    const cur = lock.curve * R;

    c.save();
    c.translate(lx, ly);
    c.rotate(rot);
    c.globalAlpha = fadeAlpha * 0.92;
    c.fillStyle = '#111616';
    c.beginPath();
    c.moveTo(0, -len * 0.5);
    c.quadraticCurveTo(cur + wid, 0, 0, len * 0.5);
    c.quadraticCurveTo(cur - wid, 0, 0, -len * 0.5);
    c.closePath();
    c.fill();
    c.restore();
  });
}

function drawTaperedLock(
  c: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  baseWidth: number,
  fill: string,
  alpha: number,
) {
  if (alpha <= 0.01 || baseWidth <= 0.2) return;
  const dx = x1 - cx;
  const dy = y1 - cy;
  const len = Math.max(1, Math.hypot(dx, dy));
  const nx = (-dy / len) * baseWidth;
  const ny = (dx / len) * baseWidth;
  const bdx = cx - x0;
  const bdy = cy - y0;
  const blen = Math.max(1, Math.hypot(bdx, bdy));
  const bnx = (-bdy / blen) * baseWidth * 0.85;
  const bny = (bdx / blen) * baseWidth * 0.85;

  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x0 + bnx, y0 + bny);
  c.quadraticCurveTo(cx + nx * 0.65, cy + ny * 0.65, x1, y1);
  c.quadraticCurveTo(cx - nx * 0.65, cy - ny * 0.65, x0 - bnx, y0 - bny);
  c.closePath();
  c.fill();
  c.restore();
}

function drawEditorialBust(
  c: CanvasRenderingContext2D,
  R: number,
  pose: DivePose,
  idleSway: number,
  alpha: number,
) {
  if (alpha <= 0.01) return;

  const ft = pose.frontTrim;
  const ct = pose.crownTrim;
  const nt = pose.napeTrim;
  const sway = idleSway * (1 - pose.hairTrimProgress * 0.88);

  c.save();
  c.globalAlpha = alpha;

  // Soft studio rim shadow behind bust for depth
  c.save();
  c.fillStyle = 'rgba(0, 70, 67, 0.10)';
  c.beginPath();
  c.ellipse(-0.08 * R, 0.18 * R, 0.94 * R, 1.12 * R, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // 1. Tailored Salon Cape & Shoulders
  const capeGrad = c.createLinearGradient(-1.1 * R, 0.55 * R, 1.0 * R, 1.68 * R);
  capeGrad.addColorStop(0, '#101A19');
  capeGrad.addColorStop(0.45, '#192928');
  capeGrad.addColorStop(1, '#0B1312');

  c.fillStyle = capeGrad;
  c.beginPath();
  c.moveTo(-1.26 * R, 1.72 * R);
  c.bezierCurveTo(-1.16 * R, 1.18 * R, -0.96 * R, 0.88 * R, -0.44 * R, 0.72 * R);
  c.lineTo(0.24 * R, 0.70 * R);
  c.bezierCurveTo(0.76 * R, 0.84 * R, 0.98 * R, 1.18 * R, 1.12 * R, 1.72 * R);
  c.closePath();
  c.fill();

  // Minimalist diagonal fabric fold highlights on cape
  c.strokeStyle = 'rgba(215, 230, 228, 0.18)';
  c.lineWidth = Math.max(1, R * 0.011);
  c.beginPath();
  c.moveTo(-0.36 * R, 0.84 * R);
  c.quadraticCurveTo(-0.56 * R, 1.24 * R, -0.72 * R, 1.68 * R);
  c.moveTo(-0.08 * R, 0.86 * R);
  c.quadraticCurveTo(-0.22 * R, 1.28 * R, -0.28 * R, 1.68 * R);
  c.moveTo(0.26 * R, 0.86 * R);
  c.quadraticCurveTo(0.48 * R, 1.22 * R, 0.64 * R, 1.68 * R);
  c.stroke();

  // Crisp alabaster salon paper neck strip
  c.fillStyle = '#FAF8F4';
  c.beginPath();
  c.moveTo(-0.42 * R, 0.69 * R);
  c.quadraticCurveTo(-0.08 * R, 0.82 * R, 0.28 * R, 0.66 * R);
  c.lineTo(0.32 * R, 0.78 * R);
  c.quadraticCurveTo(-0.08 * R, 0.97 * R, -0.47 * R, 0.82 * R);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(17, 17, 17, 0.16)';
  c.lineWidth = Math.max(0.8, R * 0.008);
  c.stroke();

  // 2. Sculpted Neck & Side-Profile Face (Alabaster Editorial Porcelain)
  const skinGrad = c.createLinearGradient(-0.35 * R, -0.58 * R, 0.68 * R, 0.45 * R);
  skinGrad.addColorStop(0, '#E8E2D6');
  skinGrad.addColorStop(0.55, '#F5F1E9');
  skinGrad.addColorStop(1, '#FAF8F4');

  c.fillStyle = skinGrad;
  c.beginPath();
  // Neck rear up into head base
  c.moveTo(-0.36 * R, 0.74 * R);
  c.quadraticCurveTo(-0.34 * R, 0.46 * R, -0.40 * R, 0.22 * R);
  // Cranium back sweep (hidden mostly behind hair)
  c.bezierCurveTo(-0.62 * R, -0.10 * R, -0.58 * R, -0.68 * R, -0.14 * R, -0.82 * R);
  // Crown to forehead
  c.bezierCurveTo(0.28 * R, -0.88 * R, 0.56 * R, -0.66 * R, 0.58 * R, -0.34 * R);
  // Subtle brow bridge
  c.quadraticCurveTo(0.59 * R, -0.24 * R, 0.55 * R, -0.17 * R);
  // Sculpted nose bridge & tip
  c.bezierCurveTo(0.64 * R, -0.05 * R, 0.73 * R, 0.07 * R, 0.71 * R, 0.14 * R);
  c.quadraticCurveTo(0.68 * R, 0.19 * R, 0.58 * R, 0.19 * R);
  // Philtrum & calm refined upper lip
  c.lineTo(0.59 * R, 0.25 * R);
  c.quadraticCurveTo(0.64 * R, 0.29 * R, 0.58 * R, 0.32 * R);
  // Lower lip
  c.quadraticCurveTo(0.62 * R, 0.36 * R, 0.56 * R, 0.40 * R);
  // Chin & poised jawline
  c.bezierCurveTo(0.59 * R, 0.48 * R, 0.55 * R, 0.56 * R, 0.42 * R, 0.56 * R);
  c.bezierCurveTo(0.26 * R, 0.56 * R, 0.18 * R, 0.51 * R, 0.10 * R, 0.50 * R);
  // Front neck descending cleanly into collar
  c.quadraticCurveTo(0.14 * R, 0.61 * R, 0.22 * R, 0.72 * R);
  c.closePath();
  c.fill();

  // Delicate architectural shadow beneath jaw & throat
  c.fillStyle = 'rgba(0, 70, 67, 0.13)';
  c.beginPath();
  c.moveTo(0.10 * R, 0.50 * R);
  c.bezierCurveTo(-0.08 * R, 0.49 * R, -0.18 * R, 0.39 * R, -0.18 * R, 0.28 * R);
  c.quadraticCurveTo(-0.10 * R, 0.52 * R, 0.14 * R, 0.73 * R);
  c.lineTo(0.22 * R, 0.72 * R);
  c.quadraticCurveTo(0.14 * R, 0.61 * R, 0.10 * R, 0.50 * R);
  c.closePath();
  c.fill();

  // Crisp editorial jawline & profile ink stroke
  c.strokeStyle = 'rgba(17, 17, 17, 0.42)';
  c.lineWidth = Math.max(1.1, R * 0.011);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(0.56 * R, -0.34 * R);
  c.quadraticCurveTo(0.59 * R, -0.24 * R, 0.55 * R, -0.17 * R);
  c.bezierCurveTo(0.64 * R, -0.05 * R, 0.73 * R, 0.07 * R, 0.71 * R, 0.14 * R);
  c.quadraticCurveTo(0.68 * R, 0.19 * R, 0.58 * R, 0.19 * R);
  c.moveTo(0.59 * R, 0.25 * R);
  c.quadraticCurveTo(0.64 * R, 0.29 * R, 0.58 * R, 0.32 * R);
  c.quadraticCurveTo(0.62 * R, 0.36 * R, 0.56 * R, 0.40 * R);
  c.bezierCurveTo(0.59 * R, 0.48 * R, 0.55 * R, 0.56 * R, 0.42 * R, 0.56 * R);
  c.bezierCurveTo(0.26 * R, 0.56 * R, 0.16 * R, 0.51 * R, -0.02 * R, 0.42 * R);
  c.stroke();

  // Calm minimalist editorial brow & closed eyelid contour
  c.strokeStyle = 'rgba(17, 17, 17, 0.72)';
  c.lineWidth = Math.max(1.3, R * 0.015);
  c.beginPath();
  c.moveTo(0.32 * R, -0.22 * R);
  c.quadraticCurveTo(0.45 * R, -0.26 * R, 0.54 * R, -0.20 * R);
  c.stroke();

  c.lineWidth = Math.max(1.0, R * 0.011);
  c.beginPath();
  c.moveTo(0.35 * R, -0.10 * R);
  c.quadraticCurveTo(0.44 * R, -0.06 * R, 0.52 * R, -0.11 * R);
  c.stroke();

  // Subtle corner lip line
  c.strokeStyle = 'rgba(17, 17, 17, 0.38)';
  c.lineWidth = Math.max(0.9, R * 0.008);
  c.beginPath();
  c.moveTo(0.47 * R, 0.32 * R);
  c.quadraticCurveTo(0.53 * R, 0.33 * R, 0.58 * R, 0.32 * R);
  c.stroke();

  // Sculpted Anatomical Ear peeking cleanly behind sideburn
  const earGrad = c.createLinearGradient(-0.18 * R, -0.10 * R, 0.02 * R, 0.22 * R);
  earGrad.addColorStop(0, '#E1DBD0');
  earGrad.addColorStop(1, '#F6F2EA');
  c.fillStyle = earGrad;
  c.beginPath();
  c.moveTo(-0.08 * R, -0.09 * R);
  c.bezierCurveTo(-0.18 * R, -0.11 * R, -0.20 * R, 0.02 * R, -0.15 * R, 0.14 * R);
  c.bezierCurveTo(-0.12 * R, 0.21 * R, -0.02 * R, 0.21 * R, 0.0 * R, 0.11 * R);
  c.bezierCurveTo(0.02 * R, 0.01 * R, 0.0 * R, -0.08 * R, -0.08 * R, -0.09 * R);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(17, 17, 17, 0.30)';
  c.lineWidth = Math.max(0.85, R * 0.0085);
  c.stroke();
  // Subtle inner helix fold
  c.beginPath();
  c.moveTo(-0.09 * R, -0.03 * R);
  c.quadraticCurveTo(-0.13 * R, 0.04 * R, -0.09 * R, 0.12 * R);
  c.stroke();

  // 3. Subtle Tailor Mapping Cut Lines before each snip
  if (pose.progress > 0.06 && pose.hairTrimProgress < 0.99) {
    c.save();
    c.setLineDash([4, 5]);
    c.strokeStyle = `rgba(0, 70, 67, ${0.42 * (1 - pose.hairTrimProgress * 0.95)})`;
    c.lineWidth = Math.max(1.0, R * 0.01);
    if (ft < 0.85) {
      c.globalAlpha = alpha * (1 - ft) * 0.72;
      c.beginPath();
      c.moveTo(0.35 * R, -0.66 * R);
      c.quadraticCurveTo(0.56 * R, -0.64 * R, 0.68 * R, -0.44 * R);
      c.stroke();
    }
    if (ct < 0.85) {
      c.globalAlpha = alpha * (1 - ct) * 0.72;
      c.beginPath();
      c.moveTo(-0.32 * R, -0.92 * R);
      c.quadraticCurveTo(0.08 * R, -1.03 * R, 0.44 * R, -0.86 * R);
      c.stroke();
    }
    if (nt < 0.85) {
      c.globalAlpha = alpha * (1 - nt) * 0.72;
      c.beginPath();
      c.moveTo(-0.66 * R, -0.14 * R);
      c.quadraticCurveTo(-0.52 * R, 0.14 * R, -0.34 * R, 0.34 * R);
      c.stroke();
    }
    c.restore();
  }

  // 4. Sculpted Organic Hair Silhouette (Tousled Layered Cut -> Razor Tailored Crop)
  const hairPath = new Path2D();

  // Start at top-rear crown curve
  const rearCrownX = lerp(-0.74, -0.60, ct);
  const rearCrownY = lerp(-0.48, -0.44, ct);
  hairPath.moveTo(rearCrownX * R, rearCrownY * R);

  // Back of head toward nape (fuller wavy length -> crisp barbershop taper above collar)
  hairPath.bezierCurveTo(
    lerp(-0.92, -0.74, nt) * R,
    lerp(-0.18, -0.18, nt) * R,
    lerp(-0.94 + sway * 0.012, -0.62, nt) * R,
    lerp(0.24, 0.04, nt) * R,
    lerp(-0.76 + sway * 0.016, -0.40, nt) * R,
    lerp(0.56, 0.28, nt) * R,
  );
  // Nape feather curving gracefully behind collar -> razor clean neckline
  hairPath.quadraticCurveTo(
    lerp(-0.56, -0.35, nt) * R,
    lerp(0.60, 0.34, nt) * R,
    lerp(-0.36, -0.33, nt) * R,
    lerp(0.42, 0.30, nt) * R,
  );
  // Sweep smoothly up behind ear into temple fade
  hairPath.bezierCurveTo(
    lerp(-0.28, -0.25, nt) * R,
    lerp(0.20, 0.12, nt) * R,
    lerp(-0.22, -0.19, nt) * R,
    lerp(-0.04, -0.10, nt) * R,
    lerp(-0.10, -0.10, ft) * R,
    lerp(-0.15, -0.15, ft) * R,
  );
  // Crisp tailored sideburn framing ear
  hairPath.quadraticCurveTo(
    lerp(0.05, 0.06, ft) * R,
    lerp(-0.15, -0.17, ft) * R,
    lerp(0.09, 0.08, ft) * R,
    lerp(0.04, -0.02, ft) * R,
  );
  hairPath.lineTo(lerp(0.14, 0.13, ft) * R, lerp(-0.12, -0.16, ft) * R);
  // Smooth temple hairline curving seamlessly upward toward forehead (no abrupt notch)
  hairPath.bezierCurveTo(
    lerp(0.20, 0.20, ft) * R,
    lerp(-0.32, -0.38, ft) * R,
    lerp(0.32, 0.34, ft) * R,
    lerp(-0.46, -0.52, ft) * R,
    lerp(0.54, 0.50, ft) * R,
    lerp(-0.40, -0.54, ft) * R,
  );
  // Sculpted front fringe (soft longer layered wave dipping over brow -> sharp lifted crop)
  hairPath.bezierCurveTo(
    lerp(0.72, 0.62, ft) * R,
    lerp(-0.34 + sway * 0.012, -0.56, ft) * R,
    lerp(0.78 + sway * 0.016, 0.68, ft) * R,
    lerp(-0.46, -0.70, ft) * R,
    lerp(0.64, 0.54, ft) * R,
    lerp(-0.70, -0.82, ft) * R,
  );
  // Upper front volume sweep
  hairPath.bezierCurveTo(
    lerp(0.54, 0.40, ct) * R,
    lerp(-0.96, -0.96, ct) * R,
    lerp(0.32, 0.18, ct) * R,
    lerp(-1.18, -1.03, ct) * R,
    lerp(0.06, -0.04, ct) * R,
    lerp(-1.20, -1.00, ct) * R,
  );
  // Top crown silhouette (natural taller tousled volume -> smooth sculpted editorial arc)
  hairPath.bezierCurveTo(
    lerp(-0.22, -0.30, ct) * R,
    lerp(-1.22, -0.96, ct) * R,
    lerp(-0.56, -0.50, ct) * R,
    lerp(-0.98, -0.82, ct) * R,
    rearCrownX * R,
    rearCrownY * R,
  );
  hairPath.closePath();

  const hairGrad = c.createLinearGradient(-0.9 * R, -1.2 * R, 0.72 * R, 0.4 * R);
  hairGrad.addColorStop(0, '#091110');
  hairGrad.addColorStop(0.52, '#142221');
  hairGrad.addColorStop(1, '#203331');
  c.fillStyle = hairGrad;
  c.fill(hairPath);

  // Soft tapered organic locks (zero stiff antenna sticks!) retracting smoothly as each section is snipped
  const frontAlpha = alpha * clamp01(1 - ft * 1.15);
  drawTaperedLock(
    c,
    0.52 * R,
    -0.60 * R,
    0.72 * R,
    -0.52 * R,
    (0.84 + sway * 0.015) * R,
    -0.31 * R,
    R * 0.095 * (1 - ft * 0.7),
    '#142322',
    frontAlpha,
  );
  drawTaperedLock(
    c,
    0.42 * R,
    -0.52 * R,
    0.62 * R,
    -0.42 * R,
    (0.71 + sway * 0.012) * R,
    -0.27 * R,
    R * 0.072 * (1 - ft * 0.7),
    '#1A2B29',
    frontAlpha * 0.9,
  );

  const crownAlpha = alpha * clamp01(1 - ct * 1.15);
  drawTaperedLock(
    c,
    0.04 * R,
    -1.08 * R,
    -0.14 * R,
    -1.26 * R,
    (-0.32 + sway * 0.014) * R,
    -1.15 * R,
    R * 0.085 * (1 - ct * 0.7),
    '#111E1D',
    crownAlpha,
  );
  drawTaperedLock(
    c,
    0.26 * R,
    -1.02 * R,
    0.42 * R,
    -1.16 * R,
    (0.56 + sway * 0.012) * R,
    -1.00 * R,
    R * 0.075 * (1 - ct * 0.7),
    '#172726',
    crownAlpha * 0.92,
  );

  const napeAlpha = alpha * clamp01(1 - nt * 1.15);
  drawTaperedLock(
    c,
    -0.78 * R,
    0.24 * R,
    -0.92 * R,
    0.48 * R,
    (-0.78 + sway * 0.018) * R,
    0.72 * R,
    R * 0.11 * (1 - nt * 0.7),
    '#0E1A19',
    napeAlpha,
  );
  drawTaperedLock(
    c,
    -0.62 * R,
    0.34 * R,
    -0.74 * R,
    0.58 * R,
    (-0.56 + sway * 0.014) * R,
    0.74 * R,
    R * 0.08 * (1 - nt * 0.7),
    '#162625',
    napeAlpha * 0.88,
  );

  // Subtle barbershop temple taper fade emerging cleanly as cut completes
  if (nt > 0.25 || ft > 0.25) {
    const fadeAmt = clamp01((nt * 0.55 + ft * 0.45 - 0.2) / 0.8);
    c.save();
    c.clip(hairPath);
    const fadeGrad = c.createRadialGradient(-0.22 * R, 0.22 * R, 0.04 * R, -0.22 * R, 0.22 * R, 0.44 * R);
    fadeGrad.addColorStop(0, `rgba(244, 239, 230, ${0.42 * fadeAmt})`);
    fadeGrad.addColorStop(1, 'rgba(244, 239, 230, 0)');
    c.fillStyle = fadeGrad;
    c.fillRect(-0.75 * R, -0.3 * R, 0.9 * R, 0.8 * R);
    c.restore();
  }

  // Clipped inner hair texture strands & fresh-cut glossy highlight shimmer sweep
  c.save();
  c.clip(hairPath);
  c.strokeStyle = 'rgba(215, 230, 228, 0.24)';
  c.lineWidth = Math.max(1.0, R * 0.012);
  c.lineCap = 'round';
  const strandArcs = [
    [[-0.58, -0.34], [-0.28, -0.82], [0.24, -0.86]],
    [[-0.52, -0.14], [-0.14, -0.64], [0.46, -0.72]],
    [[-0.42, 0.08], [-0.10, -0.44], [0.48, -0.58]],
    [[-0.68, -0.02], [-0.52, -0.48], [-0.10, -0.78]],
  ];
  strandArcs.forEach(([p0, p1, p2]) => {
    c.beginPath();
    c.moveTo(p0[0] * R, p0[1] * R);
    c.quadraticCurveTo(p1[0] * R, p1[1] * R, p2[0] * R, p2[1] * R);
    c.stroke();
  });

  // Diagonal luminous salon sheen sweeping across fresh tailored cut
  if (pose.shimmerProgress > -0.2 && pose.shimmerProgress < 1.2) {
    const sx = lerp(-1.35 * R, 1.35 * R, pose.shimmerProgress);
    const sheen = c.createLinearGradient(sx - 0.38 * R, -1.1 * R, sx + 0.38 * R, 0.3 * R);
    sheen.addColorStop(0, 'rgba(250, 248, 244, 0)');
    sheen.addColorStop(0.5, 'rgba(250, 248, 244, 0.38)');
    sheen.addColorStop(1, 'rgba(250, 248, 244, 0)');
    c.fillStyle = sheen;
    c.fillRect(-1.3 * R, -1.5 * R, 2.6 * R, 2.6 * R);
  }
  c.restore();

  // Crisp subtle ivory rim highlight tracing finished crown curve
  if (pose.hairTrimProgress > 0.35) {
    const rimAlpha = clamp01((pose.hairTrimProgress - 0.35) / 0.55) * 0.48;
    c.save();
    c.strokeStyle = `rgba(250, 248, 244, ${rimAlpha})`;
    c.lineWidth = Math.max(1.2, R * 0.015);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-0.56 * R, -0.68 * R);
    c.bezierCurveTo(-0.22 * R, -1.0 * R, 0.24 * R, -1.04 * R, 0.58 * R, -0.78 * R);
    c.stroke();
    c.restore();
  }

  c.restore();
}

function drawBarberComb(c: CanvasRenderingContext2D, R: number, pose: DivePose) {
  if (pose.combProgress <= 0.02) return;
  c.save();
  c.globalAlpha = pose.combProgress * 0.94;
  c.translate(pose.combOffsetX * R, pose.combOffsetY * R);
  c.rotate(pose.combAngleRad);

  const len = R * 0.72;
  const spineH = R * 0.055;
  const toothH = R * 0.14;

  // Spine body
  c.fillStyle = '#0D1918';
  drawRoundedRectPath(c, -len * 0.5, -spineH * 0.5, len, spineH, spineH * 0.4);
  c.fill();
  c.strokeStyle = 'rgba(250, 248, 244, 0.6)';
  c.lineWidth = Math.max(0.8, R * 0.007);
  c.stroke();

  // Crisp parallel teeth
  const teeth = 15;
  const toothW = R * 0.017;
  c.fillStyle = '#182827';
  for (let i = 0; i < teeth; i += 1) {
    const tx = lerp(-len * 0.44, len * 0.44, i / (teeth - 1));
    c.fillRect(tx - toothW * 0.5, spineH * 0.42, toothW, toothH);
  }
  c.restore();
}

function drawArticulatedShears(c: CanvasRenderingContext2D, R: number, pose: DivePose) {
  if (pose.shearAlpha <= 0.01) return;
  c.save();
  c.globalAlpha = pose.shearAlpha;
  c.translate(pose.shearOffsetX * R, pose.shearOffsetY * R);
  c.rotate(pose.shearAngleRad);

  const spread = 0.045 + pose.shearOpenFactor * 0.34;
  const bladeLen = R * 0.58;
  const handleLen = R * 0.42;

  const drawSingleBlade = (dir: -1 | 1) => {
    c.save();
    c.rotate(dir * spread);

    // Tapered stainless blade extending left toward hair
    const bladeGrad = c.createLinearGradient(-bladeLen, -R * 0.05, 0, R * 0.05);
    bladeGrad.addColorStop(0, '#FFFFFF');
    bladeGrad.addColorStop(0.55, '#DCE7E5');
    bladeGrad.addColorStop(1, '#B6C9C6');

    c.fillStyle = bladeGrad;
    c.beginPath();
    c.moveTo(R * 0.03, dir * R * 0.012);
    c.lineTo(-bladeLen, -dir * R * 0.008);
    c.quadraticCurveTo(-bladeLen * 0.42, dir * R * 0.068, R * 0.04, dir * R * 0.048);
    c.closePath();
    c.fill();
    c.strokeStyle = '#0D1F1E';
    c.lineWidth = Math.max(1.0, R * 0.011);
    c.stroke();

    // Shank connecting pivot to ergonomic finger ring
    c.strokeStyle = '#112120';
    c.lineWidth = Math.max(2.2, R * 0.034);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(handleLen * 0.42, dir * R * 0.06, handleLen * 0.78, dir * R * 0.13);
    c.stroke();

    // Subtle ivory metallic highlight along shank
    c.strokeStyle = 'rgba(250, 248, 244, 0.78)';
    c.lineWidth = Math.max(1.0, R * 0.012);
    c.stroke();

    // Hollow polished ergonomic finger/thumb ring
    c.beginPath();
    c.ellipse(handleLen * 0.94, dir * R * 0.16, R * 0.10, R * 0.068, dir * 0.25, 0, Math.PI * 2);
    c.strokeStyle = '#0A1817';
    c.lineWidth = Math.max(2.6, R * 0.036);
    c.stroke();
    c.strokeStyle = '#FAF8F4';
    c.lineWidth = Math.max(1.5, R * 0.020);
    c.stroke();

    // Pinky tang on lower blade handle
    if (dir === 1) {
      c.strokeStyle = '#FAF8F4';
      c.lineWidth = Math.max(1.4, R * 0.017);
      c.beginPath();
      c.moveTo(handleLen * 1.08, dir * R * 0.20);
      c.quadraticCurveTo(handleLen * 1.24, dir * R * 0.26, handleLen * 1.32, dir * R * 0.19);
      c.stroke();
    }
    c.restore();
  };

  drawSingleBlade(-1);
  drawSingleBlade(1);

  // Precision central pivot screw
  c.fillStyle = '#004643';
  c.beginPath();
  c.arc(0, 0, R * 0.036, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#FAF8F4';
  c.lineWidth = Math.max(1.0, R * 0.012);
  c.stroke();

  c.fillStyle = '#FAF8F4';
  c.beginPath();
  c.arc(0, 0, R * 0.012, 0, Math.PI * 2);
  c.fill();

  c.restore();
}

function drawSnipSparkle(c: CanvasRenderingContext2D, R: number, pose: DivePose) {
  if (pose.snipFlash <= 0.02) return;
  const x = pose.snipFlashX * R;
  const y = pose.snipFlashY * R;
  const intensity = pose.snipFlash;
  const rayLen = R * (0.14 + intensity * 0.24);

  c.save();
  c.translate(x, y);
  c.globalAlpha = intensity;

  // Soft expanding radial pulse ring
  c.strokeStyle = `rgba(0, 70, 67, ${0.42 * intensity})`;
  c.lineWidth = 1.4;
  c.beginPath();
  c.arc(0, 0, R * (0.06 + (1 - intensity) * 0.28), 0, Math.PI * 2);
  c.stroke();

  // Crisp editorial 4-point star glint
  c.fillStyle = '#FFFFFF';
  c.beginPath();
  c.moveTo(0, -rayLen);
  c.quadraticCurveTo(rayLen * 0.08, -rayLen * 0.08, rayLen, 0);
  c.quadraticCurveTo(rayLen * 0.08, rayLen * 0.08, 0, rayLen);
  c.quadraticCurveTo(-rayLen * 0.08, rayLen * 0.08, -rayLen, 0);
  c.quadraticCurveTo(-rayLen * 0.08, -rayLen * 0.08, 0, -rayLen);
  c.closePath();
  c.fill();

  c.restore();
}

function drawCascadingProposalSheets(
  c: CanvasRenderingContext2D,
  R: number,
  morph: number,
) {
  if (morph <= 0.01) return;

  const sheetCount = 8;
  const cardW = R * 1.42;
  const cardH = R * 1.88;

  for (let i = 0; i < sheetCount; i += 1) {
    const rev = sheetCount - 1 - i;
    const delay = rev * 0.045;
    const localT = easeOutCubic(clamp01((morph - delay) / (1 - delay * 0.65)));
    if (localT <= 0.01) continue;

    // Fan elegantly from center behind the bust into an architectural dossier cascade
    const spread = (i - 3.5) / 3.5;
    const offsetX = lerp(0, spread * R * 0.92, localT);
    const offsetY = lerp(R * 0.35, -R * 0.04 + Math.abs(spread) * R * 0.14 - rev * R * 0.03, localT);
    const rot = lerp(0, spread * 0.22, localT);
    const scale = lerp(0.54, 0.92 + (i === sheetCount - 1 ? 0.18 : 0), localT);

    c.save();
    c.translate(offsetX, offsetY);
    c.rotate(rot);
    c.scale(scale, scale);
    c.globalAlpha = clamp01(localT * 1.25);

    // Elevation shadow
    c.shadowColor = 'rgba(3, 30, 28, 0.26)';
    c.shadowBlur = 18 * localT;
    c.shadowOffsetY = 8 * localT;

    // Crisp Alabaster Ivory sheet body
    c.fillStyle = i === sheetCount - 1 ? '#FAF8F4' : i % 2 === 0 ? '#F2EFE9' : '#FFFFFF';
    drawRoundedRectPath(c, -cardW * 0.5, -cardH * 0.5, cardW, cardH, R * 0.06);
    c.fill();
    c.shadowColor = 'transparent';

    c.strokeStyle = 'rgba(0, 70, 67, 0.28)';
    c.lineWidth = Math.max(1, R * 0.01);
    c.stroke();

    // Minimalist architectural editorial page layout lines
    const padX = -cardW * 0.38;
    const innerW = cardW * 0.76;

    // Top teal band on cover & alternate pages
    c.fillStyle = i === sheetCount - 1 ? '#004643' : 'rgba(0, 70, 67, 0.14)';
    drawRoundedRectPath(c, padX, -cardH * 0.39, innerW, cardH * 0.18, R * 0.02);
    c.fill();

    // Chapter index numeral ordered cleanly left-to-right (01 -> 07 behind, Cover hero right-front)
    const isCover = i === sheetCount - 1;
    const chapterNum = isCover ? '08 CHAPTERS' : String(i + 1).padStart(2, '0');
    c.font = `600 ${Math.round(R * (isCover ? 0.078 : 0.105))}px "JetBrains Mono", monospace`;
    c.fillStyle = isCover ? '#FAF8F4' : '#004643';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText(chapterNum, padX + R * 0.055, -cardH * 0.30);

    // Clean typographic wireframe lines inside sheet
    const rows = isCover ? ['CUT & CO.', 'GROWTH DOSSIER'] : [];
    if (rows.length > 0) {
      c.font = `600 ${Math.round(R * 0.145)}px Fraunces, Georgia, serif`;
      c.fillStyle = '#062927';
      c.fillText('CUT & CO.', padX, -cardH * 0.07);
      c.font = `500 ${Math.round(R * 0.064)}px "JetBrains Mono", monospace`;
      c.fillStyle = '#004643';
      c.fillText('REX MEDIA PROPOSAL', padX, cardH * 0.04);
    }

    const lineStartY = rows.length > 0 ? cardH * 0.17 : -cardH * 0.1;
    const lineCount = rows.length > 0 ? 3 : 6;
    for (let li = 0; li < lineCount; li += 1) {
      const lw = innerW * (li === lineCount - 1 ? 0.56 : li % 2 === 0 ? 0.94 : 0.78);
      c.fillStyle = li === 0 && rows.length === 0 ? 'rgba(0, 70, 67, 0.26)' : 'rgba(17, 17, 17, 0.12)';
      c.fillRect(padX, lineStartY + li * cardH * 0.075, lw, Math.max(2, R * 0.022));
    }

    c.restore();
  }
}

export function IntroPortal2D({
  active,
  soundEnabled,
  onToggleSound,
  onComplete,
}: IntroPortal2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const diveStartMsRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const snippedRef = useRef<[boolean, boolean, boolean]>([false, false, false]);
  const completedRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);
  const [diving, setDiving] = useState(false);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    onComplete();
  }, [onComplete]);

  const startDive = useCallback(() => {
    if (diveStartMsRef.current !== null || completedRef.current) return;
    proposalAudio.unlockFromGesture();
    snippedRef.current = [false, false, false];
    if (soundEnabledRef.current) {
      proposalAudio.playDiveCue();
    }
    diveStartMsRef.current = performance.now();
    setDiving(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    completedRef.current = false;
    diveStartMsRef.current = null;
    snippedRef.current = [false, false, false];
    setDiving(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishIntro();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startDive();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, finishIntro, startDive]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const renderFrame = (nowMs: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const aspect = width / Math.max(1, height);
      const isCompact = width < 640;

      // Smooth pointer parallax damping
      pointerRef.current.x +=
        (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y +=
        (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      let pose: DivePose = evaluateDivePose(0, aspect);
      if (diveStartMsRef.current !== null) {
        const elapsedSec = (nowMs - diveStartMsRef.current) / 1000;
        const t = elapsedSec / DIVE_DURATION_SECONDS;
        pose = evaluateDivePose(t, aspect);

        // Fire delicate metallic shear snip cue once per snip crossing
        if (soundEnabledRef.current) {
          HAIR_SNIP_EVENTS.forEach((ev, idx) => {
            if (!snippedRef.current[idx] && pose.progress >= ev.atProgress) {
              snippedRef.current[idx] = true;
              proposalAudio.playSnipCue(SNIP_PITCHES[idx]);
            }
          });
        }

        if (pose.completed) {
          finishIntro();
          return;
        }
      }

      const idleBreath = Math.sin(nowMs * 0.0016) * 3.5;
      const idleSway = Math.sin(nowMs * 0.0021);
      const px = pointerRef.current.x * (isCompact ? 7 : 15) * (1 - pose.proposalMorphProgress);
      const py = pointerRef.current.y * (isCompact ? 5 : 10) * (1 - pose.proposalMorphProgress);

      // 1. Deep Forest Teal Sanctuary Backdrop
      const bgGrad = ctx.createRadialGradient(
        width * 0.5 + px * 0.65,
        height * 0.43 + py * 0.65,
        24,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.86,
      );
      bgGrad.addColorStop(0, '#07635F');
      bgGrad.addColorStop(0.5, '#004643');
      bgGrad.addColorStop(1, '#031E1C');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Kinetic drifting editorial ribbon marquee (updated copy: FACIAL SERVICES, zero dashes)
      if (pose.proposalMorphProgress < 0.78) {
        ctx.save();
        ctx.globalAlpha = 0.06 * (1 - pose.proposalMorphProgress * 1.25);
        ctx.fillStyle = '#FAF8F4';
        const ribbonFont = isCompact ? 34 : 56;
        ctx.font = `600 ${ribbonFont}px Fraunces, Georgia, serif`;
        ctx.textBaseline = 'middle';
        const bannerText =
          'CUT & CO. · HAIRCUTS · CREATIVE STYLING · FACIAL SERVICES · DHA PHASE 8 · ';
        const shiftA = ((nowMs * 0.022) % 1500) - 1500;
        const shiftB = -((nowMs * 0.018) % 1500);
        ctx.fillText(bannerText + bannerText, shiftA, height * 0.21);
        ctx.fillText(bannerText + bannerText, shiftB, height * 0.73);
        ctx.restore();
      }

      // Subtle architectural vertical hairline framing
      ctx.save();
      ctx.strokeStyle = 'rgba(250, 248, 244, 0.055)';
      ctx.lineWidth = 1;
      [0.18, 0.5, 0.82].forEach((ratio) => {
        ctx.beginPath();
        ctx.moveTo(width * ratio, 0);
        ctx.lineTo(width * ratio, height);
        ctx.stroke();
      });
      ctx.restore();

      // Responsive head radius sizing guaranteeing crisp margins on desktop & mobile
      const R = isCompact
        ? Math.min(width * 0.245, height * 0.138, 102)
        : Math.min(width * 0.125, height * 0.165, 148);

      const archHalfW = R * 1.48;
      const archTopY = -R * 1.66;
      const archBottomY = R * 1.48;

      const centerX = width * 0.5 + px;
      const centerY =
        height * (isCompact ? 0.425 : 0.455) +
        idleBreath * (1 - pose.proposalMorphProgress) +
        py;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(pose.zoomScale, pose.zoomScale);

      // 2. Ambient Floating Light Dust Motes around arch mirror
      if (pose.proposalMorphProgress < 0.72) {
        const moteFade = 1 - pose.proposalMorphProgress * 1.35;
        DUST_MOTES.forEach((mote) => {
          const a = mote.baseAngle + nowMs * 0.00042 * mote.speed;
          const rx = archHalfW * (1.06 + (mote.orbitRadius - 0.95) * 0.55);
          const ry = R * (1.58 + (mote.orbitRadius - 0.95) * 0.42);
          ctx.fillStyle = `rgba(250, 248, 244, ${mote.alpha * moteFade})`;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * rx, Math.sin(a) * ry, mote.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 3. Soft Backlit Architectural Arch Halo
      const haloGrad = ctx.createRadialGradient(
        0,
        -R * 0.22,
        R * 0.4,
        0,
        0,
        R * (2.0 + pose.revealGlow * 0.35),
      );
      haloGrad.addColorStop(0, `rgba(250, 248, 244, ${0.28 + pose.revealGlow * 0.26})`);
      haloGrad.addColorStop(0.55, `rgba(215, 230, 228, ${0.1 + pose.revealGlow * 0.1})`);
      haloGrad.addColorStop(1, 'rgba(0, 70, 67, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(0, 0, R * 2.35, 0, Math.PI * 2);
      ctx.fill();

      // 4. Arched Studio Mirror Interior
      const morphFadeOut = clamp01(1 - pose.proposalMorphProgress * 1.15);

      ctx.save();
      drawArchPath(ctx, archHalfW, archTopY, archBottomY);
      ctx.clip();

      // Backlit warm alabaster mirror glass backdrop
      const mirrorGrad = ctx.createLinearGradient(0, archTopY, 0, archBottomY);
      mirrorGrad.addColorStop(0, '#FAF8F4');
      mirrorGrad.addColorStop(0.58, '#EFECE3');
      mirrorGrad.addColorStop(1, '#DCE5E3');
      ctx.fillStyle = mirrorGrad;
      ctx.fillRect(-archHalfW, archTopY, archHalfW * 2, archBottomY - archTopY);

      // Subtle interior arch hairline accent
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 70, 67, 0.11)';
      ctx.lineWidth = 1;
      drawArchPath(ctx, archHalfW - R * 0.1, archTopY + R * 0.1, archBottomY - R * 0.08);
      ctx.stroke();
      ctx.restore();

      // Subtle editorial top caption inside mirror rim
      ctx.save();
      ctx.globalAlpha = 0.78 * morphFadeOut;
      ctx.fillStyle = '#004643';
      ctx.font = `600 ${Math.max(9, Math.round(R * 0.068))}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const caption =
        pose.hairTrimProgress < 0.92 ? 'SIGNATURE HAIRCUT' : 'CUT & CO.';
      ctx.fillText(caption, 0, archTopY + R * 0.30);
      ctx.restore();

      // Dynamic pointer glass sheen across mirror backdrop
      const sheenOffset = pointerRef.current.x * archHalfW * 0.5;
      const sheenGrad = ctx.createLinearGradient(
        -archHalfW + sheenOffset,
        archTopY,
        archHalfW * 0.4 + sheenOffset,
        archBottomY,
      );
      sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.28)');
      sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(-archHalfW, archTopY, archHalfW * 2, archBottomY - archTopY);

      // Person seated in salon chair (smoothly fades & recedes as sheets morph forward)
      ctx.save();
      const bustScale = lerp(1, 0.84, pose.proposalMorphProgress);
      ctx.translate(0, R * 0.14);
      ctx.scale(bustScale, bustScale);
      drawEditorialBust(ctx, R, pose, idleSway, morphFadeOut);

      // Falling trimmed hair locks synced to each snip
      drawHairCutLocks(
        ctx,
        R,
        HAIR_SNIP_EVENTS[0].x,
        HAIR_SNIP_EVENTS[0].y + 0.14,
        FRONT_LOCKS,
        pose.frontFallProgress,
      );
      drawHairCutLocks(
        ctx,
        R,
        HAIR_SNIP_EVENTS[1].x,
        HAIR_SNIP_EVENTS[1].y + 0.1,
        CROWN_LOCKS,
        pose.crownFallProgress,
      );
      drawHairCutLocks(
        ctx,
        R,
        HAIR_SNIP_EVENTS[2].x,
        HAIR_SNIP_EVENTS[2].y + 0.14,
        NAPE_LOCKS,
        pose.napeFallProgress,
      );
      ctx.restore();

      // Fresh-cut celebratory arch glow & brand mark just before morph
      if (pose.hairTrimProgress > 0.7 && pose.proposalMorphProgress < 0.78) {
        const badgeAlpha =
          clamp01((pose.hairTrimProgress - 0.7) / 0.28) *
          clamp01(1 - pose.proposalMorphProgress * 1.45);
        ctx.save();
        ctx.globalAlpha = badgeAlpha;
        ctx.fillStyle = '#FAF8F4';
        ctx.font = `600 ${Math.round(R * 0.175)}px Fraunces, Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Cut & Co.', 0, archBottomY - R * 0.34);
        ctx.font = `500 ${Math.max(8, Math.round(R * 0.062))}px "JetBrains Mono", monospace`;
        ctx.fillStyle = '#D7E6E4';
        ctx.fillText('READY FOR GROWTH', 0, archBottomY - R * 0.18);
        ctx.restore();
      }

      ctx.restore(); // end arch clip

      // 5. Crisp Architectural Mirror Arch Bezel
      ctx.save();
      ctx.globalAlpha = clamp01(1 - pose.proposalMorphProgress * 0.85);
      drawArchPath(ctx, archHalfW, archTopY, archBottomY);
      ctx.strokeStyle = '#0E1C1B';
      ctx.lineWidth = isCompact ? 5.5 : 7.5;
      ctx.stroke();

      drawArchPath(ctx, archHalfW + 5, archTopY - 5, archBottomY + 5);
      ctx.strokeStyle = 'rgba(250, 248, 244, 0.76)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Slim pedestal shelf ledge under mirror
      const ledgeW = archHalfW * 2.18;
      ctx.fillStyle = '#0A1716';
      drawRoundedRectPath(ctx, -ledgeW * 0.5, archBottomY + 2, ledgeW, isCompact ? 6 : 8, 4);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250, 248, 244, 0.48)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // 6. Master Barber Comb, Articulated Shears & Snip Glint (can glide cleanly past frame)
      if (pose.proposalMorphProgress < 0.35) {
        ctx.save();
        ctx.translate(0, R * 0.14);
        drawBarberComb(ctx, R, pose);
        drawArticulatedShears(ctx, R, pose);
        drawSnipSparkle(ctx, R, pose);
        ctx.restore();
      }

      // 7. Transformation into 8 Cascading Proposal Chapter Sheets
      if (pose.proposalMorphProgress > 0.01) {
        drawCascadingProposalSheets(ctx, R, pose.proposalMorphProgress);
      }

      ctx.restore(); // end zoom & center transform

      // 8. Warm Ivory Optical Crossfade Veil into Chapter 01
      if (pose.veilOpacity > 0.005) {
        ctx.fillStyle = `rgba(250, 248, 244, ${pose.veilOpacity})`;
        ctx.fillRect(0, 0, width, height);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, finishIntro]);

  if (!active) return null;

  return (
    <section
      data-testid="intro-portal-2d"
      data-cursor-theme="dark"
      aria-label="Interactive CUT & CO. haircut transformation entrance"
      className="fixed inset-0 z-40 overflow-hidden bg-[#004643] text-[#FAF8F4] select-none"
      onPointerMove={(e) => {
        const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        pointerRef.current.targetX = nx;
        pointerRef.current.targetY = ny;
      }}
    >
      <canvas
        ref={canvasRef}
        data-testid="intro-portal-canvas"
        onClick={startDive}
        className="block h-full w-full cursor-pointer"
      />

      {/* Top Editorial Identity & Controls */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-center justify-between gap-2 px-4 py-3.5 sm:px-8 sm:py-6">
        <div className="pointer-events-auto flex items-center gap-2.5">
          <span className="font-display text-sm font-semibold tracking-tight text-[#FAF8F4] sm:text-lg">
            {CLIENT_CONFIG.brandName}
          </span>
          <span aria-hidden="true" className="hidden text-[#D7E6E4]/50 sm:inline">
            ·
          </span>
          <span className="hidden font-mono text-xs tracking-[0.14em] text-[#D7E6E4] uppercase sm:inline">
            Unisex Salon · Karachi
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              proposalAudio.unlockFromGesture();
              onToggleSound();
            }}
            aria-label={soundEnabled ? 'Mute sound' : 'Turn sound on'}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#FAF8F4]/25 bg-[#062927]/90 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#FAF8F4] transition-colors hover:border-[#FAF8F4]/60 hover:bg-[#062927] sm:min-h-[40px] sm:px-3.5"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden xs:inline sm:inline">
              {soundEnabled ? 'Sound On' : 'Sound Off'}
            </span>
          </button>

          <button
            type="button"
            onClick={finishIntro}
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#FAF8F4]/25 bg-[#062927]/90 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#FAF8F4] transition-colors hover:border-[#FAF8F4]/60 hover:bg-[#062927] sm:min-h-[40px] sm:px-3.5"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Single Minimal Bottom Launch Dock */}
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-10 flex flex-col items-center px-3.5 transition-opacity duration-300 sm:bottom-7 sm:px-6 ${
          diving ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="pointer-events-auto flex w-full max-w-2xl flex-col items-stretch justify-between gap-2.5 rounded-xl border border-[#FAF8F4]/20 bg-[#062927]/94 px-4 py-3 text-center shadow-xl sm:w-auto sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-3.5 sm:text-left">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#D7E6E4] uppercase sm:text-[11px]">
              Rex Media × {CLIENT_CONFIG.brandName}
            </p>
            <p className="mt-0.5 text-xs text-[#FAF8F4]/90">
              Tap the mirror to watch the haircut transformation
            </p>
          </div>
          <button
            type="button"
            onClick={startDive}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#FAF8F4] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#004643] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#F0EDE5] sm:min-h-[44px] sm:px-5 sm:text-sm"
          >
            <Scissors className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Begin Transformation</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
