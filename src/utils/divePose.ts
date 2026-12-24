export interface HairSnipEvent {
  /** Normalized progress [0, 1] when blades snap shut */
  atProgress: number;
  /** Target offset in head-radius units relative to head center */
  x: number;
  y: number;
  /** Shear blade approach rotation in radians */
  angleRad: number;
  /** Section label for subtle telemetry */
  section: 'front' | 'crown' | 'nape';
}

export interface DivePose {
  /** Clamped normalized timeline [0, 1] */
  progress: number;
  /** Haircut transformation progress [0 (tousled) -> 1 (tailored)] */
  hairTrimProgress: number;
  /** Individual section trim amounts [0..1] for organic progressive cutting */
  frontTrim: number;
  crownTrim: number;
  napeTrim: number;
  /** Comb approach and lift amount [0..1] */
  combProgress: number;
  /** Comb position offset relative to head center in head-radius units */
  combOffsetX: number;
  combOffsetY: number;
  /** Comb tilt in radians */
  combAngleRad: number;
  /** Shear visibility / glide-in alpha [0..1] */
  shearAlpha: number;
  /** Shear pivot offset relative to head center in head-radius units */
  shearOffsetX: number;
  shearOffsetY: number;
  /** Shear overall orientation in radians */
  shearAngleRad: number;
  /** Shear blade opening factor [0 (closed) .. 1 (wide open)] */
  shearOpenFactor: number;
  /** Brief metallic flash intensity [0..1] synced to each snip */
  snipFlash: number;
  /** Active snip anchor coordinates in head-radius units */
  snipFlashX: number;
  snipFlashY: number;
  /** Progress of falling cut hair locks [0..1] */
  frontFallProgress: number;
  crownFallProgress: number;
  napeFallProgress: number;
  /** Fresh-cut highlight shimmer sweep [-0.2..1.2] */
  shimmerProgress: number;
  /** Reveal opacity for the styled bust halo and typography [0..1] */
  revealGlow: number;
  /** Morph from finished salon silhouette into cascading proposal pages [0..1] */
  proposalMorphProgress: number;
  /** Mirror arch expansion & camera zoom [1..2.35] */
  zoomScale: number;
  /** Warm ivory crossfade veil opacity [0..1] into Chapter 01 */
  veilOpacity: number;
  /** Backwards-compatible summary angles used by existing contracts */
  doorOpenDeg: number;
  irisApertureOpen: number;
  shearSweepDeg: number;
  plungeProgress: number;
  /** True once entrance transition completes */
  completed: boolean;
}

export const DIVE_DURATION_SECONDS = 3.85;

export const HAIR_SNIP_EVENTS: HairSnipEvent[] = [
  { atProgress: 0.25, x: 0.62, y: -0.92, angleRad: -0.58, section: 'front' },
  { atProgress: 0.39, x: 0.08, y: -1.16, angleRad: -0.06, section: 'crown' },
  { atProgress: 0.53, x: -0.88, y: -0.18, angleRad: 1.18, section: 'nape' },
];

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInCubic(t: number): number {
  const x = clamp01(t);
  return x * x * x;
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutQuart(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 4);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function quadBezier(p0: number, p1: number, p2: number, t: number): number {
  const x = clamp01(t);
  const inv = 1 - x;
  return inv * inv * p0 + 2 * inv * x * p1 + x * x * p2;
}

function pulseAt(progress: number, center: number, width: number): number {
  const dist = Math.abs(progress - center);
  if (dist >= width) return 0;
  return easeOutCubic(1 - dist / width);
}

export function evaluateDivePose(
  rawProgress: number,
  viewportAspect = 16 / 9,
): DivePose {
  const progress = clamp01(rawProgress);

  const isPortrait = viewportAspect < 0.85;
  const idleShearX = isPortrait ? 1.08 : 1.56;
  const idleShearY = isPortrait ? -1.16 : -0.82;
  const idleShearAngle = isPortrait ? -0.92 : -0.46;

  if (progress <= 0) {
    return {
      progress: 0,
      hairTrimProgress: 0,
      frontTrim: 0,
      crownTrim: 0,
      napeTrim: 0,
      combProgress: 0,
      combOffsetX: isPortrait ? 1.48 : 1.95,
      combOffsetY: -0.35,
      combAngleRad: -0.45,
      shearAlpha: 1,
      shearOffsetX: idleShearX,
      shearOffsetY: idleShearY,
      shearAngleRad: idleShearAngle,
      shearOpenFactor: 0.72,
      snipFlash: 0,
      snipFlashX: HAIR_SNIP_EVENTS[0].x,
      snipFlashY: HAIR_SNIP_EVENTS[0].y,
      frontFallProgress: 0,
      crownFallProgress: 0,
      napeFallProgress: 0,
      shimmerProgress: -0.25,
      revealGlow: 0.16,
      proposalMorphProgress: 0,
      zoomScale: 1,
      veilOpacity: 0,
      doorOpenDeg: 0,
      irisApertureOpen: 0,
      shearSweepDeg: 0,
      plungeProgress: 0,
      completed: false,
    };
  }

  // Individual section trims tied directly to each shear closing moment
  const frontTrim = easeOutCubic(clamp01((progress - 0.21) / 0.11));
  const crownTrim = easeOutCubic(clamp01((progress - 0.35) / 0.11));
  const napeTrim = easeOutCubic(clamp01((progress - 0.49) / 0.11));
  const hairTrimProgress = clamp01(frontTrim * 0.34 + crownTrim * 0.33 + napeTrim * 0.33);

  // Falling locks released exactly as each snip completes
  const frontFallProgress = clamp01((progress - 0.25) / 0.42);
  const crownFallProgress = clamp01((progress - 0.39) / 0.4);
  const napeFallProgress = clamp01((progress - 0.53) / 0.38);

  // Precision comb glides in (0.04 -> 0.17), lifts hair, glides past crown, exits by 0.64
  const combIn = easeOutCubic(clamp01((progress - 0.03) / 0.13));
  const combOut = easeInOutCubic(clamp01((progress - 0.54) / 0.12));
  const combProgress = clamp01(combIn * (1 - combOut));

  let combOffsetX = lerp(2.05, 0.72, combIn);
  let combOffsetY = lerp(-0.35, -0.82, combIn);
  let combAngleRad = lerp(-0.45, -0.68, combIn);

  if (progress > 0.16 && progress <= 0.44) {
    const t = easeInOutCubic((progress - 0.16) / 0.28);
    combOffsetX = lerp(0.72, -0.14, t);
    combOffsetY = lerp(-0.82, -1.24, t);
    combAngleRad = lerp(-0.68, -0.12, t);
  } else if (progress > 0.44 && progress <= 0.56) {
    const t = easeInOutCubic((progress - 0.44) / 0.12);
    combOffsetX = lerp(-0.14, -1.04, t);
    combOffsetY = lerp(-1.24, -0.34, t);
    combAngleRad = lerp(-0.12, 1.05, t);
  } else if (progress > 0.56) {
    const t = easeInCubic(clamp01((progress - 0.56) / 0.12));
    combOffsetX = lerp(-1.04, -2.35, t);
    combOffsetY = lerp(-0.34, 0.28, t);
    combAngleRad = lerp(1.05, 1.45, t);
  }

  // Choreographed shear glide between idle -> Snip 1 (front) -> Snip 2 (crown) -> Snip 3 (nape) -> exit
  let shearOffsetX = idleShearX;
  let shearOffsetY = idleShearY;
  let shearAngleRad = idleShearAngle;
  let shearOpenFactor = 0.72;
  let shearAlpha = 1;

  if (progress <= 0.22) {
    const t = easeInOutCubic(progress / 0.22);
    shearOffsetX = lerp(idleShearX, HAIR_SNIP_EVENTS[0].x + 0.14, t);
    shearOffsetY = lerp(idleShearY, HAIR_SNIP_EVENTS[0].y - 0.04, t);
    shearAngleRad = lerp(idleShearAngle, HAIR_SNIP_EVENTS[0].angleRad, t);
    shearOpenFactor = lerp(0.72, 0.96, t);
  } else if (progress <= 0.28) {
    // Snip 1 snap shut
    const t = easeInOutCubic((progress - 0.22) / 0.06);
    shearOffsetX = HAIR_SNIP_EVENTS[0].x + lerp(0.14, 0.02, t);
    shearOffsetY = HAIR_SNIP_EVENTS[0].y - lerp(0.04, 0.0, t);
    shearAngleRad = HAIR_SNIP_EVENTS[0].angleRad;
    shearOpenFactor = lerp(0.96, 0.03, t);
  } else if (progress <= 0.36) {
    // Move to Snip 2 (crown) and reopen blades
    const t = easeInOutCubic((progress - 0.28) / 0.08);
    shearOffsetX = lerp(HAIR_SNIP_EVENTS[0].x + 0.02, HAIR_SNIP_EVENTS[1].x + 0.08, t);
    shearOffsetY = lerp(HAIR_SNIP_EVENTS[0].y, HAIR_SNIP_EVENTS[1].y - 0.08, t);
    shearAngleRad = lerp(HAIR_SNIP_EVENTS[0].angleRad, HAIR_SNIP_EVENTS[1].angleRad, t);
    shearOpenFactor = lerp(0.03, 0.94, t);
  } else if (progress <= 0.42) {
    // Snip 2 snap shut
    const t = easeInOutCubic((progress - 0.36) / 0.06);
    shearOffsetX = HAIR_SNIP_EVENTS[1].x + lerp(0.08, 0.0, t);
    shearOffsetY = HAIR_SNIP_EVENTS[1].y - lerp(0.08, 0.0, t);
    shearAngleRad = HAIR_SNIP_EVENTS[1].angleRad;
    shearOpenFactor = lerp(0.94, 0.03, t);
  } else if (progress <= 0.5) {
    // Sweep cleanly around to Snip 3 (nape taper)
    const t = easeInOutCubic((progress - 0.42) / 0.08);
    shearOffsetX = quadBezier(HAIR_SNIP_EVENTS[1].x, -0.58, HAIR_SNIP_EVENTS[2].x - 0.08, t);
    shearOffsetY = quadBezier(HAIR_SNIP_EVENTS[1].y, -1.06, HAIR_SNIP_EVENTS[2].y, t);
    shearAngleRad = lerp(HAIR_SNIP_EVENTS[1].angleRad, HAIR_SNIP_EVENTS[2].angleRad, t);
    shearOpenFactor = lerp(0.03, 0.92, t);
  } else if (progress <= 0.56) {
    // Snip 3 snap shut
    const t = easeInOutCubic((progress - 0.5) / 0.06);
    shearOffsetX = HAIR_SNIP_EVENTS[2].x - lerp(0.08, 0.0, t);
    shearOffsetY = HAIR_SNIP_EVENTS[2].y;
    shearAngleRad = HAIR_SNIP_EVENTS[2].angleRad;
    shearOpenFactor = lerp(0.92, 0.03, t);
  } else {
    // Graceful exit arc out of mirror frame
    const t = easeInCubic(clamp01((progress - 0.56) / 0.14));
    shearOffsetX = lerp(HAIR_SNIP_EVENTS[2].x, -2.55, t);
    shearOffsetY = lerp(HAIR_SNIP_EVENTS[2].y, 0.42, t);
    shearAngleRad = lerp(HAIR_SNIP_EVENTS[2].angleRad, 1.56, t);
    shearOpenFactor = lerp(0.03, 0.42, t);
    shearAlpha = clamp01(1 - (progress - 0.58) / 0.1);
  }

  // Snip flash sparkle aligned to each closing moment
  const f0 = pulseAt(progress, HAIR_SNIP_EVENTS[0].atProgress + 0.015, 0.045);
  const f1 = pulseAt(progress, HAIR_SNIP_EVENTS[1].atProgress + 0.015, 0.045);
  const f2 = pulseAt(progress, HAIR_SNIP_EVENTS[2].atProgress + 0.015, 0.045);

  let snipFlash = f0;
  let snipFlashX = HAIR_SNIP_EVENTS[0].x;
  let snipFlashY = HAIR_SNIP_EVENTS[0].y;
  if (f1 > snipFlash) {
    snipFlash = f1;
    snipFlashX = HAIR_SNIP_EVENTS[1].x;
    snipFlashY = HAIR_SNIP_EVENTS[1].y;
  }
  if (f2 > snipFlash) {
    snipFlash = f2;
    snipFlashX = HAIR_SNIP_EVENTS[2].x;
    snipFlashY = HAIR_SNIP_EVENTS[2].y;
  }

  // Shimmer highlight sweep celebrating the fresh tailored silhouette (0.55 -> 0.74)
  const shimmerProgress =
    progress < 0.55
      ? -0.25
      : progress > 0.78
        ? 1.25
        : lerp(-0.25, 1.25, easeInOutCubic((progress - 0.55) / 0.21));

  // Glow behind freshly transformed silhouette
  const revealGlow = 0.16 + 0.84 * easeOutQuart(clamp01((progress - 0.24) / 0.44));

  // Morph into 8 ascending dossier proposal pages (0.68 -> 0.96)
  const proposalMorphProgress = easeInOutCubic(clamp01((progress - 0.68) / 0.28));

  // Subtle architectural zoom forward as proposal unfolds
  const aspectFactor = viewportAspect < 0.9 ? 1.18 : 1.0;
  const zoomScale = quadBezier(1, 1.16, 1.85 * aspectFactor, proposalMorphProgress);

  // Seamless warm ivory crossfade into Chapter 01
  const veilOpacity = easeInOutCubic(clamp01((progress - 0.81) / 0.19));

  return {
    progress,
    hairTrimProgress,
    frontTrim,
    crownTrim,
    napeTrim,
    combProgress,
    combOffsetX,
    combOffsetY,
    combAngleRad,
    shearAlpha,
    shearOffsetX,
    shearOffsetY,
    shearAngleRad,
    shearOpenFactor,
    snipFlash,
    snipFlashX,
    snipFlashY,
    frontFallProgress,
    crownFallProgress,
    napeFallProgress,
    shimmerProgress,
    revealGlow,
    proposalMorphProgress,
    zoomScale,
    veilOpacity,
    doorOpenDeg: easeInOutCubic(clamp01((progress - 0.14) / 0.42)) * 118,
    irisApertureOpen: easeInOutCubic(clamp01((progress - 0.12) / 0.42)),
    shearSweepDeg: easeOutCubic(clamp01(progress / 0.28)) * 68,
    plungeProgress: proposalMorphProgress,
    completed: progress >= 1,
  };
}

export function shouldBypassIntro(
  searchString: string,
  prefersReducedMotion: boolean,
): boolean {
  if (prefersReducedMotion) return true;
  const params = new URLSearchParams(
    searchString.startsWith('?') ? searchString : `?${searchString}`,
  );
  return params.get('autostart') === '1';
}
