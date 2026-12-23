export interface DivePose {
  /** Clamped normalized timeline [0, 1] */
  progress: number;
  /** Center architectural clasp rotation in degrees [0, 92] */
  claspAngleDeg: number;
  /** Dual precision shear blade sweep angle in degrees [0, 68] */
  shearSweepDeg: number;
  /** 8-blade studio iris shutter opening factor [0, 1] */
  irisApertureOpen: number;
  /** Twin salon door swing angle in degrees [0, 118] */
  doorOpenDeg: number;
  /** Rising botanical mist opacity [0, 1] */
  mistOpacity: number;
  /** Interior sanctuary glow intensity [0, 1] */
  sanctuaryGlow: number;
  /** Four concentric parallax ring scale multipliers */
  ringScales: [number, number, number, number];
  /** Rotating centerpiece prism rosette angle in degrees */
  vortexAngleDeg: number;
  /** Perspective camera/viewport zoom multiplier [1, 6.8] */
  zoomScale: number;
  /** Simulated perspective FOV expansion in degrees [0, 34] */
  fovExpansionDeg: number;
  /** Vertical dive offset in normalized screen units [0, 1] */
  plungeProgress: number;
  /** Warm ivory crossfade veil opacity [0, 1] */
  veilOpacity: number;
  /** True once entrance transition completes */
  completed: boolean;
}

export const DIVE_DURATION_SECONDS = 2.45;

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function quadBezier(p0: number, p1: number, p2: number, t: number): number {
  const x = clamp01(t);
  const inv = 1 - x;
  return inv * inv * p0 + 2 * inv * x * p1 + x * x * p2;
}

export function evaluateDivePose(
  rawProgress: number,
  viewportAspect = 16 / 9,
): DivePose {
  const progress = clamp01(rawProgress);

  if (progress <= 0) {
    return {
      progress: 0,
      claspAngleDeg: 0,
      shearSweepDeg: 0,
      irisApertureOpen: 0,
      doorOpenDeg: 0,
      mistOpacity: 0,
      sanctuaryGlow: 0.14,
      ringScales: [0.85, 1.0, 1.15, 1.3],
      vortexAngleDeg: 0,
      zoomScale: 1,
      fovExpansionDeg: 0,
      plungeProgress: 0,
      veilOpacity: 0,
      completed: false,
    };
  }

  // Beat 1 (0.00 -> 0.28): Clasp unlocks and shear arms sweep wide
  const claspT = easeOutCubic(clamp01(progress / 0.28));
  const claspAngleDeg = claspT * 92;
  const shearSweepDeg = claspT * 68;

  // Beat 2 (0.12 -> 0.56): 8-blade studio iris & twin doors open wide past 90 deg BEFORE plunge
  const doorT = easeInOutCubic(clamp01((progress - 0.14) / 0.42));
  const doorOpenDeg = doorT * 118;
  const irisApertureOpen = easeInOutCubic(clamp01((progress - 0.12) / 0.42));

  // Mist & sanctuary illumination build as iris parts
  const mistRise = easeOutCubic(clamp01((progress - 0.18) / 0.45));
  const mistFade = 1 - clamp01((progress - 0.78) / 0.22);
  const mistOpacity = clamp01(mistRise * mistFade);
  const sanctuaryGlow =
    0.14 + 0.86 * easeOutCubic(clamp01((progress - 0.16) / 0.48));

  // Four concentric rings expand with parallax depth
  const ringExpand = easeInOutCubic(clamp01((progress - 0.2) / 0.75));
  const aspectBoost = viewportAspect < 0.9 ? 1.14 : 1.0;
  const ringScales: [number, number, number, number] = [
    (0.85 + ringExpand * 0.85) * aspectBoost,
    (1.0 + ringExpand * 1.15) * aspectBoost,
    (1.15 + ringExpand * 1.55) * aspectBoost,
    (1.3 + ringExpand * 2.0) * aspectBoost,
  ];

  // Beat 3 (0.58 -> 1.00): Plunge & zoom straight through the open atelier mirror
  const plungeProgress = easeInOutCubic(clamp01((progress - 0.58) / 0.42));
  const zoomScale = quadBezier(1, 2.35, 6.9, plungeProgress);
  const fovExpansionDeg = plungeProgress * 34;
  const vortexAngleDeg = progress * 255;

  // Warm ivory veil crossfade into Chapter 01
  const veilOpacity = easeInOutCubic(clamp01((progress - 0.76) / 0.24));

  return {
    progress,
    claspAngleDeg,
    shearSweepDeg,
    irisApertureOpen,
    doorOpenDeg,
    mistOpacity,
    sanctuaryGlow,
    ringScales,
    vortexAngleDeg,
    zoomScale,
    fovExpansionDeg,
    plungeProgress,
    veilOpacity,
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
