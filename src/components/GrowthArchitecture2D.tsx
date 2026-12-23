import { RotateCcw, Volume2, VolumeX, Layers } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ORBITAL_PRESETS,
  ORBITAL_SERVICE_NODES,
  OrbitalFilterPreset,
  OrbitalServiceNode,
  computeOrbitalNodePosition,
  dampValue,
  filterOrbitalNodes,
} from '../utils/orbitalGraph';
import { proposalAudio } from '../utils/proposalAudio';

interface GrowthArchitecture2DProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function GrowthArchitecture2D({
  soundEnabled,
  onToggleSound,
}: GrowthArchitecture2DProps) {
  const [preset, setPreset] = useState<OrbitalFilterPreset>('all');
  const [selectedId, setSelectedId] = useState<string>(ORBITAL_SERVICE_NODES[0].id);
  const [spread, setSpread] = useState<number>(0.65);
  const [zoom, setZoom] = useState<number>(1.0);
  const [isCompactStage, setIsCompactStage] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const animRef = useRef({
    rotation: 0,
    targetRotation: 0,
    spread: 0.65,
    targetSpread: 0.65,
    zoom: 1.0,
    targetZoom: 1.0,
    dragging: false,
    lastPointerX: 0,
  });

  const visibleNodes = useMemo(() => filterOrbitalNodes(preset), [preset]);

  const selectedNode = useMemo(() => {
    return (
      ORBITAL_SERVICE_NODES.find((n) => n.id === selectedId) ||
      ORBITAL_SERVICE_NODES[0]
    );
  }, [selectedId]);

  useEffect(() => {
    animRef.current.targetSpread = spread;
  }, [spread]);

  useEffect(() => {
    animRef.current.targetZoom = zoom;
  }, [zoom]);

  const focusNode = useCallback(
    (node: OrbitalServiceNode) => {
      setSelectedId(node.id);
      const idx = ORBITAL_SERVICE_NODES.findIndex((n) => n.id === node.id);
      if (idx >= 0) {
        const step = (Math.PI * 2) / ORBITAL_SERVICE_NODES.length;
        animRef.current.targetRotation = -idx * step + Math.PI * 0.15;
      }
      if (soundEnabled) {
        proposalAudio.unlockFromGesture();
        proposalAudio.playServiceChord(node.chordHz);
      }
    },
    [soundEnabled],
  );

  const handlePresetChange = (nextPreset: OrbitalFilterPreset) => {
    setPreset(nextPreset);
    const filtered = filterOrbitalNodes(nextPreset);
    if (filtered.length > 0 && !filtered.some((n) => n.id === selectedId)) {
      focusNode(filtered[0]);
    }
  };

  const handleResetView = () => {
    setPreset('all');
    setSpread(0.65);
    setZoom(1.0);
    animRef.current.targetRotation = 0;
    setSelectedId(ORBITAL_SERVICE_NODES[0].id);
  };

  const [nodeCoords, setNodeCoords] = useState<
    Array<{ id: string; x: number; y: number; visible: boolean }>
  >([]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setIsCompactStage(rect.width < 560);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const state = animRef.current;
      state.rotation = dampValue(state.rotation, state.targetRotation, 7, dt);
      state.spread = dampValue(state.spread, state.targetSpread, 9, dt);
      state.zoom = dampValue(state.zoom, state.targetZoom, 8, dt);

      const rect = stage.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const compact = w < 560;
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Mobile uses spacious circular ring with 44px circular badges (zero overlap guaranteed)
      const baseRx = compact
        ? Math.min(w * 0.35, h * 0.34, 126) * state.zoom
        : Math.min(w * 0.34, 212) * state.zoom;
      const baseRy = compact
        ? Math.min(w * 0.35, h * 0.34, 122) * state.zoom
        : Math.min(h * 0.3, 166) * state.zoom;

      ctx.clearRect(0, 0, w, h);

      // Architectural blueprint rings
      const ringMultipliers = [
        0.44,
        0.72 + state.spread * 0.42,
        1.02 + state.spread * 0.48,
      ];
      ringMultipliers.forEach((mult, i) => {
        ctx.save();
        ctx.strokeStyle =
          i === 1 ? 'rgba(250, 248, 244, 0.24)' : 'rgba(250, 248, 244, 0.1)';
        ctx.lineWidth = i === 1 ? 1.5 : 1;
        if (i === 2) ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.ellipse(cx, cy, baseRx * mult, baseRy * mult, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      const visibleSet = new Set(visibleNodes.map((n) => n.id));
      const positions = ORBITAL_SERVICE_NODES.map((node, index) => {
        const pos = computeOrbitalNodePosition(
          index,
          ORBITAL_SERVICE_NODES.length,
          state.spread,
          state.rotation,
          baseRx,
          baseRy,
        );
        return {
          node,
          x: cx + pos.x,
          y: cy + pos.y,
          visible: visibleSet.has(node.id),
        };
      });

      // Glowing conduit arcs between connected services
      const pulsePhase = (now * 0.0012) % 1;
      positions.forEach((src) => {
        if (!src.visible) return;
        const isSelectedSrc = src.node.id === selectedId;
        src.node.connectedTo.forEach((targetId) => {
          const dst = positions.find((p) => p.node.id === targetId);
          if (!dst || !dst.visible) return;

          const activeArc = isSelectedSrc || dst.node.id === selectedId;
          ctx.save();
          ctx.strokeStyle = activeArc
            ? 'rgba(250, 248, 244, 0.72)'
            : 'rgba(215, 230, 228, 0.18)';
          ctx.lineWidth = activeArc ? 2 : 1;

          const midX = (src.x + dst.x) * 0.5 + (cx - (src.x + dst.x) * 0.5) * 0.35;
          const midY = (src.y + dst.y) * 0.5 + (cy - (src.y + dst.y) * 0.5) * 0.35;

          ctx.beginPath();
          ctx.moveTo(src.x, src.y);
          ctx.quadraticCurveTo(midX, midY, dst.x, dst.y);
          ctx.stroke();

          if (activeArc) {
            const t = pulsePhase;
            const inv = 1 - t;
            const px = inv * inv * src.x + 2 * inv * t * midX + t * t * dst.x;
            const py = inv * inv * src.y + 2 * inv * t * midY + t * t * dst.y;
            ctx.fillStyle = '#FAF8F4';
            ctx.beginPath();
            ctx.arc(px, py, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        });

        ctx.save();
        ctx.strokeStyle = isSelectedSrc
          ? 'rgba(250, 248, 244, 0.55)'
          : 'rgba(250, 248, 244, 0.12)';
        ctx.lineWidth = isSelectedSrc ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(src.x, src.y);
        ctx.stroke();
        ctx.restore();
      });

      setNodeCoords(
        positions.map((p) => ({
          id: p.node.id,
          x: p.x,
          y: p.y,
          visible: p.visible,
        })),
      );

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [selectedId, visibleNodes]);

  return (
    <section
      id="chapter-04"
      data-cursor-theme="dark"
      className="scroll-mt-16 border-t border-[#FAF8F4]/15 bg-[#004643] py-14 text-[#FAF8F4] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[#D7E6E4] uppercase">
            Chapter 04 · Core Growth Architecture
          </p>
          <h2 className="mt-3 font-display text-[1.75rem] leading-tight font-semibold text-[#FAF8F4] sm:text-4xl">
            Eight Connected Systems Orbiting One Unisex Salon Brand
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E2ECEA] sm:mt-4 sm:text-base">
            Explore how Rex Media unifies studio production, Instagram optimization, local search, an owned website, and performance advertising into one connected growth architecture. Drag the orbital map or tap any station to inspect its commercial role.
          </p>
        </div>

        {/* Responsive Interactive Toolbar */}
        <div className="mt-7 flex flex-col gap-3.5 border-y border-[#FAF8F4]/15 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Growth architecture stage filters"
            className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center"
          >
            {ORBITAL_PRESETS.map((item) => {
              const isActive = preset === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handlePresetChange(item.id)}
                  className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:px-3.5 ${
                    isActive
                      ? 'bg-[#FAF8F4] text-[#004643]'
                      : 'border border-[#FAF8F4]/20 bg-[#062927]/70 text-[#FAF8F4]/85 hover:border-[#FAF8F4]/50 hover:text-[#FAF8F4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-start sm:gap-3">
            <label className="flex items-center gap-2 text-xs text-[#D7E6E4]">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Layer Spread</span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(spread * 100)}
                onChange={(e) => setSpread(Number(e.target.value) / 100)}
                aria-label="Adjust orbital layer spread"
                className="h-1.5 w-20 cursor-pointer accent-[#FAF8F4] sm:w-24"
              />
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#FAF8F4]/25 bg-[#062927]/70 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#FAF8F4] transition-colors hover:border-[#FAF8F4]/60 sm:min-h-[40px] sm:px-3"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset View</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  proposalAudio.unlockFromGesture();
                  onToggleSound();
                }}
                aria-label={soundEnabled ? 'Mute sound' : 'Turn sound on'}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#FAF8F4]/25 bg-[#062927]/70 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#FAF8F4] transition-colors hover:border-[#FAF8F4]/60 sm:min-h-[40px] sm:px-3"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 2D Orbital Stage + Mobile Index Grid + Structured Service Inspector */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <div className="space-y-3 lg:col-span-7">
            <div
              ref={stageRef}
              data-testid="orbital-2d-stage"
              className="relative min-h-[340px] overflow-hidden rounded-xl border border-[#FAF8F4]/20 bg-[#062927] select-none sm:min-h-[480px]"
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                animRef.current.dragging = true;
                animRef.current.lastPointerX = e.clientX;
              }}
              onPointerMove={(e) => {
                if (!animRef.current.dragging) return;
                const dx = e.clientX - animRef.current.lastPointerX;
                animRef.current.lastPointerX = e.clientX;
                animRef.current.targetRotation += dx * 0.0065;
              }}
              onPointerUp={() => {
                animRef.current.dragging = false;
              }}
              onPointerLeave={() => {
                animRef.current.dragging = false;
              }}
              onWheel={(e) => {
                if (e.ctrlKey || e.altKey) {
                  e.preventDefault();
                  setZoom((prev) =>
                    Math.min(1.25, Math.max(0.84, prev - e.deltaY * 0.001)),
                  );
                }
              }}
            >
              <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 h-full w-full"
              />

              {/* Compact Mobile Top Selection Badge */}
              <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between sm:hidden">
                <span className="rounded-md border border-[#FAF8F4]/20 bg-[#004643]/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#FAF8F4] uppercase">
                  {selectedNode.index} · {selectedNode.shortLabel}
                </span>
                <span className="font-mono text-[10px] text-[#D7E6E4]/80">
                  Drag to rotate
                </span>
              </div>

              {/* Central CUT & CO. Hub Medallion */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#FAF8F4] bg-[#FAF8F4] text-center text-[#111111] shadow-lg sm:h-28 sm:w-28">
                <span className="font-display text-xs font-semibold sm:text-base">
                  Cut &amp; Co.
                </span>
                <span className="mt-0.5 font-mono text-[8px] tracking-[0.12em] text-[#004643] uppercase sm:text-[9px] sm:tracking-[0.14em]">
                  Growth Core
                </span>
              </div>

              {/* 8 Clickable Orbital Service Stations (Compact circles on mobile, full pills on sm+) */}
              {ORBITAL_SERVICE_NODES.map((node) => {
                const coord = nodeCoords.find((c) => c.id === node.id);
                const isSelected = node.id === selectedId;
                const isVisible = coord ? coord.visible : true;
                if (!coord || !isVisible) return null;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => focusNode(node)}
                    style={{
                      transform: `translate3d(${coord.x}px, ${coord.y}px, 0) translate(-50%, -50%)`,
                    }}
                    aria-label={`${node.index}. ${node.title}`}
                    aria-pressed={isSelected}
                    className={`absolute top-0 left-0 flex items-center justify-center transition-colors duration-150 ${
                      isCompactStage
                        ? 'h-10 w-10 rounded-full border text-xs font-semibold'
                        : 'min-h-[40px] gap-2 rounded-lg border px-3 py-1.5 text-left'
                    } ${
                      isSelected
                        ? 'z-20 border-[#FAF8F4] bg-[#FAF8F4] text-[#004643] shadow-md'
                        : 'z-10 border-[#FAF8F4]/35 bg-[#004643]/95 text-[#FAF8F4] hover:border-[#FAF8F4]/80'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
                        isSelected ? 'text-[#004643]' : 'text-[#D7E6E4]'
                      }`}
                    >
                      {node.index}
                    </span>
                    {!isCompactStage && (
                      <span className="text-xs font-semibold whitespace-nowrap">
                        {node.shortLabel}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="pointer-events-none absolute bottom-3 left-4 hidden font-mono text-[11px] text-[#D7E6E4]/80 sm:block">
                Drag canvas to rotate · Tap any station to inspect
              </div>
            </div>

            {/* Mobile-Only Clean 2x4 Station Index Grid synced with Orbital Canvas */}
            <div className="grid grid-cols-2 gap-2 sm:hidden">
              {visibleNodes.map((node) => {
                const isSelected = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => focusNode(node)}
                    className={`flex min-h-[42px] items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-[#FAF8F4] bg-[#FAF8F4] text-[#004643]'
                        : 'border-[#FAF8F4]/25 bg-[#062927]/85 text-[#FAF8F4]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#004643]' : 'text-[#D7E6E4]'
                      }`}
                    >
                      {node.index}
                    </span>
                    <span className="truncate">{node.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Structured Inspector Panel (Zero Pricing) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#FAF8F4]/20 bg-[#FAF8F4] p-5 text-[#111111] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#004643]/15 pb-3.5 sm:pb-4">
                <span className="font-mono text-[11px] tracking-[0.12em] text-[#004643] uppercase sm:text-xs sm:tracking-[0.14em]">
                  Station {selectedNode.index} · {selectedNode.classification}
                </span>
                <span className="font-mono text-xs text-[#27272A]">
                  {visibleNodes.length} of 8 active
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold text-[#111111] sm:mt-5 sm:text-2xl">
                {selectedNode.title}
              </h3>

              <dl className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
                <div className="border-b border-[#004643]/12 pb-3.5 sm:pb-4">
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#004643] uppercase">
                    Problem Solved
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#27272A]">
                    {selectedNode.problemSolved}
                  </dd>
                </div>

                <div className="border-b border-[#004643]/12 pb-3.5 sm:pb-4">
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#004643] uppercase">
                    Monthly Execution
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#27272A]">
                    {selectedNode.execution}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#004643] uppercase">
                    Commercial Outcome
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed font-medium text-[#111111]">
                    {selectedNode.commercialOutcome}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-[#004643]/15 pt-4 sm:mt-8">
              <p className="font-mono text-[11px] leading-relaxed text-[#3D5A58]">
                Connected modules:{' '}
                {selectedNode.connectedTo
                  .map(
                    (cid) =>
                      ORBITAL_SERVICE_NODES.find((n) => n.id === cid)
                        ?.shortLabel ?? cid,
                  )
                  .join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
