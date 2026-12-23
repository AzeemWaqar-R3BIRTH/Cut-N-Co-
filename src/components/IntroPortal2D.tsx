import { Volume2, VolumeX, ArrowRight, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CLIENT_CONFIG } from '../data/proposalData';
import {
  DIVE_DURATION_SECONDS,
  DivePose,
  evaluateDivePose,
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

const STUDIO_PILLARS = [
  { code: '01', label: 'MEN GROOMING', tone: [261.63, 329.63, 392.0] },
  { code: '02', label: 'WOMEN STYLING', tone: [293.66, 369.99, 440.0] },
  { code: '03', label: 'LUXURY FACIALS', tone: [329.63, 415.3, 493.88] },
];

const DUST_MOTES: DustMote[] = Array.from({ length: 28 }, (_, idx) => ({
  orbitRadius: 0.25 + ((idx * 17) % 19) * 0.055,
  baseAngle: (idx / 28) * Math.PI * 2,
  speed: (idx % 2 === 0 ? 1 : -1) * (0.14 + ((idx * 13) % 9) * 0.025),
  size: 1.5 + (idx % 3) * 0.85,
  alpha: 0.22 + (idx % 5) * 0.09,
}));

export function IntroPortal2D({
  active,
  soundEnabled,
  onToggleSound,
  onComplete,
}: IntroPortal2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const diveStartMsRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const activePillarRef = useRef(0);
  const completedRef = useRef(false);
  const [diving, setDiving] = useState(false);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    onComplete();
  }, [onComplete]);

  const startDive = useCallback(() => {
    if (diveStartMsRef.current !== null || completedRef.current) return;
    proposalAudio.unlockFromGesture();
    if (soundEnabled) {
      proposalAudio.playDiveCue();
    }
    diveStartMsRef.current = performance.now();
    setDiving(true);
  }, [soundEnabled]);

  useEffect(() => {
    activePillarRef.current = activePillarIdx;
  }, [activePillarIdx]);

  useEffect(() => {
    if (!active) return;
    completedRef.current = false;
    diveStartMsRef.current = null;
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

    const drawCircularText = (
      c: CanvasRenderingContext2D,
      text: string,
      radius: number,
      startAngle: number,
      fontSpec: string,
      fillStyle: string,
    ) => {
      c.save();
      c.font = fontSpec;
      c.fillStyle = fillStyle;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const step = (Math.PI * 2) / Math.max(1, text.length);
      for (let i = 0; i < text.length; i += 1) {
        const a = startAngle + i * step;
        c.save();
        c.rotate(a);
        c.translate(0, -radius);
        c.fillText(text[i], 0, 0);
        c.restore();
      }
      c.restore();
    };

    const drawPrecisionShearBlade = (
      c: CanvasRenderingContext2D,
      side: -1 | 1,
      baseRadius: number,
      sweepRad: number,
      alpha: number,
    ) => {
      if (alpha <= 0.01) return;
      c.save();
      c.globalAlpha = alpha;
      c.rotate(side * (0.28 + sweepRad));
      c.strokeStyle = 'rgba(250, 248, 244, 0.85)';
      c.fillStyle = 'rgba(240, 237, 229, 0.14)';
      c.lineWidth = 1.4;

      // Sculpted architectural shear blade extending across bezel
      c.beginPath();
      c.moveTo(0, -baseRadius * 0.12);
      c.lineTo(side * baseRadius * 0.09, -baseRadius * 0.96);
      c.lineTo(0, -baseRadius * 1.16);
      c.lineTo(-side * baseRadius * 0.04, -baseRadius * 0.92);
      c.closePath();
      c.fill();
      c.stroke();

      // Opposite counterweight handle loop
      c.beginPath();
      c.arc(side * baseRadius * 0.06, baseRadius * 0.98, baseRadius * 0.09, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    };

    const renderFrame = (nowMs: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const aspect = width / Math.max(1, height);
      const isCompact = width < 640;

      // Pointer parallax damping
      pointerRef.current.x +=
        (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y +=
        (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      let pose: DivePose = evaluateDivePose(0, aspect);
      if (diveStartMsRef.current !== null) {
        const elapsedSec = (nowMs - diveStartMsRef.current) / 1000;
        const t = elapsedSec / DIVE_DURATION_SECONDS;
        pose = evaluateDivePose(t, aspect);
        if (pose.completed) {
          finishIntro();
          return;
        }
      }

      const idleBreath = Math.sin(nowMs * 0.0017) * 4;
      const px = pointerRef.current.x * (isCompact ? 8 : 18) * (1 - pose.plungeProgress);
      const py = pointerRef.current.y * (isCompact ? 6 : 13) * (1 - pose.plungeProgress);

      // Background: Deep Forest Teal sanctuary gradient
      const bgGrad = ctx.createRadialGradient(
        width * 0.5 + px * 0.8,
        height * 0.44 + py * 0.8,
        20,
        width * 0.5,
        height * 0.46,
        Math.max(width, height) * 0.82,
      );
      bgGrad.addColorStop(0, '#07635F');
      bgGrad.addColorStop(0.52, '#004643');
      bgGrad.addColorStop(1, '#031E1C');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Kinetic drifting editorial ribbon marquee in background
      if (pose.plungeProgress < 0.72) {
        ctx.save();
        ctx.globalAlpha = 0.065 * (1 - pose.plungeProgress * 1.35);
        ctx.fillStyle = '#FAF8F4';
        const ribbonFont = isCompact ? 34 : 58;
        ctx.font = `600 ${ribbonFont}px Fraunces, Georgia, serif`;
        ctx.textBaseline = 'middle';
        const bannerText =
          'CUT & CO. · HAIRCUTS · CREATIVE STYLING · LUXURY FACIALS · DHA PHASE 8 · ';
        const shiftA = ((nowMs * 0.025) % 1400) - 1400;
        const shiftB = -((nowMs * 0.02) % 1400);
        ctx.fillText(bannerText + bannerText, shiftA, height * 0.22);
        ctx.fillText(bannerText + bannerText, shiftB, height * 0.72);
        ctx.restore();
      }

      // Vertical architectural hairline framing
      ctx.save();
      ctx.strokeStyle = 'rgba(250, 248, 244, 0.06)';
      ctx.lineWidth = 1;
      [0.2, 0.5, 0.8].forEach((ratio) => {
        ctx.beginPath();
        ctx.moveTo(width * ratio, 0);
        ctx.lineTo(width * ratio, height);
        ctx.stroke();
      });
      ctx.restore();

      const baseRadius = isCompact
        ? Math.min(width * 0.34, height * 0.24, 152)
        : Math.min(width * 0.28, height * 0.27, 215);
      const centerX = width * 0.5 + px;
      const centerY =
        height * (isCompact ? 0.41 : 0.45) +
        idleBreath * (1 - pose.plungeProgress) +
        py;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(pose.zoomScale, pose.zoomScale);

      // 1. Subtle Atelier Floating Light Dust Motes around mirror
      if (pose.plungeProgress < 0.75) {
        const moteFade = 1 - pose.plungeProgress * 1.25;
        DUST_MOTES.forEach((mote) => {
          const a = mote.baseAngle + nowMs * 0.00055 * mote.speed;
          const r = baseRadius * (0.98 + mote.orbitRadius * 0.9);
          const mx = Math.cos(a) * r;
          const my = Math.sin(a) * r * (isCompact ? 0.92 : 0.82);
          ctx.fillStyle = `rgba(250, 248, 244, ${mote.alpha * moteFade})`;
          ctx.beginPath();
          ctx.arc(mx, my, mote.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 2. Rotating Studio Address Dial Ring around Bezel
      if (pose.plungeProgress < 0.65) {
        const dialAlpha = 0.42 * (1 - pose.plungeProgress * 1.4);
        const dialRadius = baseRadius * 1.15;
        ctx.save();
        ctx.strokeStyle = `rgba(215, 230, 228, ${dialAlpha * 0.45})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, dialRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        drawCircularText(
          ctx,
          'AL MURTAZA COMMERCIAL · LANE 1 · JAS TOWER 12C · DHA PHASE 8 · ',
          dialRadius + 12,
          nowMs * 0.00018,
          `500 ${isCompact ? 8 : 9}px "JetBrains Mono", monospace`,
          `rgba(240, 237, 229, ${dialAlpha})`,
        );
      }

      // 3. Illuminated Inner Atelier Sanctuary (Revealed as 8-blade iris opens)
      const sanctuaryGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, baseRadius);
      sanctuaryGrad.addColorStop(
        0,
        `rgba(250, 248, 244, ${0.32 + pose.sanctuaryGlow * 0.68})`,
      );
      sanctuaryGrad.addColorStop(
        0.58,
        `rgba(215, 230, 228, ${0.2 + pose.sanctuaryGlow * 0.45})`,
      );
      sanctuaryGrad.addColorStop(1, 'rgba(0, 70, 67, 0.96)');

      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.94, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = sanctuaryGrad;
      ctx.fillRect(-baseRadius, -baseRadius, baseRadius * 2, baseRadius * 2);

      // Expanding 4 concentric sanctuary rings
      pose.ringScales.forEach((scaleMult, idx) => {
        ctx.strokeStyle = `rgba(250, 248, 244, ${
          (0.18 + pose.sanctuaryGlow * 0.42) * (1 - idx * 0.14)
        })`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(0, 0, baseRadius * 0.42 * scaleMult, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Spinning architectural light prism rosette inside sanctuary
      ctx.save();
      ctx.rotate((pose.vortexAngleDeg * Math.PI) / 180);
      ctx.strokeStyle = `rgba(0, 70, 67, ${0.22 + pose.sanctuaryGlow * 0.48})`;
      ctx.lineWidth = 1.15;
      for (let i = 0; i < 16; i += 1) {
        const a = (i / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * baseRadius * 0.16, Math.sin(a) * baseRadius * 0.16);
        ctx.lineTo(Math.cos(a) * baseRadius * 0.8, Math.sin(a) * baseRadius * 0.8);
        ctx.stroke();
      }
      ctx.restore();

      // Sanctuary headline inside open chamber
      ctx.save();
      ctx.globalAlpha = 0.25 + pose.sanctuaryGlow * 0.75;
      ctx.fillStyle = '#062927';
      ctx.font = `600 ${Math.round(baseRadius * 0.16)}px Fraunces, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CUT & CO.', 0, -baseRadius * 0.05);
      ctx.font = `600 ${Math.round(baseRadius * 0.068)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = '#004643';
      ctx.fillText('SIGNATURE LOOK ATELIER', 0, baseRadius * 0.13);
      ctx.restore();

      // 4. 8-Petal Studio Iris Aperture Blades (retract gracefully outward as irisApertureOpen rises)
      const bladeCount = 8;
      const openFactor = pose.irisApertureOpen;
      if (openFactor < 0.98) {
        for (let i = 0; i < bladeCount; i += 1) {
          const baseAngle = (i / bladeCount) * Math.PI * 2;
          const pivotAngle = baseAngle + openFactor * 0.92;
          ctx.save();
          ctx.rotate(pivotAngle);
          ctx.translate(baseRadius * openFactor * 0.76, 0);

          ctx.beginPath();
          ctx.moveTo(-baseRadius * 0.08, -baseRadius * 0.06);
          ctx.lineTo(baseRadius * 1.05, -baseRadius * 0.56);
          ctx.lineTo(baseRadius * 1.05, baseRadius * 0.52);
          ctx.closePath();

          const bladeGrad = ctx.createLinearGradient(
            -baseRadius * 0.1,
            -baseRadius * 0.4,
            baseRadius * 0.95,
            baseRadius * 0.4,
          );
          bladeGrad.addColorStop(0, i % 2 === 0 ? '#FAF8F4' : '#EFECE4');
          bladeGrad.addColorStop(1, '#D7D2C6');
          ctx.fillStyle = bladeGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(17, 17, 17, 0.28)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Dynamic Specular Glass Sheen Tracking Pointer across Closed Mirror
      if (openFactor < 0.85) {
        const sheenOffset = pointerRef.current.x * baseRadius * 0.65;
        const sheenGrad = ctx.createLinearGradient(
          -baseRadius + sheenOffset,
          -baseRadius,
          baseRadius * 0.35 + sheenOffset,
          baseRadius,
        );
        sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        sheenGrad.addColorStop(0.5, `rgba(255, 255, 255, ${0.38 * (1 - openFactor)})`);
        sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sheenGrad;
        ctx.fillRect(-baseRadius, -baseRadius, baseRadius * 2, baseRadius * 2);
      }

      // 5. Center Precision Monogram Seal ("Cut & Co.")
      if (pose.doorOpenDeg < 75) {
        const claspScale = 1 - Math.max(0, (pose.doorOpenDeg - 26) / 49);
        ctx.save();
        ctx.scale(claspScale, claspScale);
        ctx.rotate((pose.claspAngleDeg * Math.PI) / 180);

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, 0, baseRadius * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.strokeStyle = 'rgba(17, 17, 17, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, baseRadius * 0.31, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#111111';
        ctx.font = `600 ${Math.round(baseRadius * 0.125)}px Fraunces, Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Cut & Co.', 0, -baseRadius * 0.02);

        const activePillar = STUDIO_PILLARS[activePillarRef.current];
        ctx.fillStyle = '#004643';
        ctx.font = `600 ${Math.round(baseRadius * 0.052)}px "JetBrains Mono", monospace`;
        ctx.fillText(activePillar.label, 0, baseRadius * 0.12);

        ctx.restore();
      }

      ctx.restore(); // end mirror clip

      // 6. Dual Architectural Shear Blades Crossing Outer Frame (Sweep wide on click)
      const shearAlpha = Math.max(0, 1 - pose.plungeProgress * 1.55);
      const shearSweepRad = (pose.shearSweepDeg * Math.PI) / 180;
      drawPrecisionShearBlade(ctx, -1, baseRadius, shearSweepRad, shearAlpha);
      drawPrecisionShearBlade(ctx, 1, baseRadius, shearSweepRad, shearAlpha);

      // 7. Outer Mirror Bezel Rings
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = isCompact ? 4.5 : 6;
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.955, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(250, 248, 244, 0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 1.005, 0, Math.PI * 2);
      ctx.stroke();

      // 8. Rising Mist Ribbon Glow on Opening
      if (pose.mistOpacity > 0.01) {
        for (let i = 0; i < 14; i += 1) {
          const drift = ((nowMs * 0.0009 + i * 0.19) % 1);
          const a = (i / 14) * Math.PI * 2 + nowMs * 0.0003;
          const dist = baseRadius * (0.2 + drift * 0.85);
          const mx = Math.cos(a) * dist * 0.72;
          const my = -drift * baseRadius * 0.85 + Math.sin(a) * dist * 0.35;
          const rad = (14 + (i % 4) * 7) * (0.7 + drift * 0.75);
          const mGrad = ctx.createRadialGradient(mx, my, 0, mx, my, rad);
          mGrad.addColorStop(0, `rgba(250, 248, 244, ${0.18 * pose.mistOpacity})`);
          mGrad.addColorStop(1, 'rgba(250, 248, 244, 0)');
          ctx.fillStyle = mGrad;
          ctx.beginPath();
          ctx.arc(mx, my, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore(); // end zoom/center transform

      // 9. Warm Ivory Optical Crossfade Veil into Chapter 01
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
      aria-label="Interactive CUT & CO. proposal entrance"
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

      {/* Bottom Interactive Atelier Pillar Selector + Launch CTA */}
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-10 flex flex-col items-center gap-2.5 px-3.5 transition-opacity duration-300 sm:bottom-7 sm:px-6 ${
          diving ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Interactive Pillar Tactile Switcher */}
        <div
          role="group"
          aria-label="Preview CUT & CO. studio pillars"
          className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5"
        >
          {STUDIO_PILLARS.map((pillar, idx) => {
            const isSelected = activePillarIdx === idx;
            return (
              <button
                key={pillar.code}
                type="button"
                onClick={() => {
                  setActivePillarIdx(idx);
                  if (soundEnabled) {
                    proposalAudio.unlockFromGesture();
                    proposalAudio.playServiceChord(pillar.tone);
                  }
                }}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors sm:px-3 sm:py-1.5 sm:text-[11px] ${
                  isSelected
                    ? 'border-[#FAF8F4] bg-[#FAF8F4] font-semibold text-[#004643]'
                    : 'border-[#FAF8F4]/25 bg-[#062927]/85 text-[#D7E6E4] hover:border-[#FAF8F4]/55'
                }`}
              >
                {pillar.code} · {pillar.label}
              </button>
            );
          })}
        </div>

        {/* Sleek Atelier Launch Dock */}
        <div className="pointer-events-auto flex w-full max-w-xl flex-col items-stretch justify-between gap-2.5 rounded-xl border border-[#FAF8F4]/20 bg-[#062927]/94 px-4 py-3 text-center shadow-xl sm:w-auto sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-3.5 sm:text-left">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#D7E6E4] uppercase sm:text-[11px]">
              Rex Media × {CLIENT_CONFIG.brandName}
            </p>
            <p className="mt-0.5 text-xs text-[#FAF8F4]/90">
              Tap the mirror lens to open the 8 chapter growth dossier
            </p>
          </div>
          <button
            type="button"
            onClick={startDive}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#FAF8F4] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#004643] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#F0EDE5] sm:min-h-[44px] sm:px-5 sm:text-sm"
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Open Cut &amp; Co. Dossier</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
