import { useEffect, useRef, useState } from 'react';
import { CursorTheme, resolveCursorTheme } from '../utils/cursorLuminance';

export function AdaptiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [theme, setTheme] = useState<CursorTheme>('dark');
  const [pressed, setPressed] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateEnabled = () => {
      const active =
        mq.matches && !reduced.matches && window.innerWidth >= 768;
      setEnabled(active);
      if (active) {
        document.body.classList.add('adaptive-cursor-active');
      } else {
        document.body.classList.remove('adaptive-cursor-active');
      }
    };
    updateEnabled();
    mq.addEventListener('change', updateEnabled);
    reduced.addEventListener('change', updateEnabled);
    window.addEventListener('resize', updateEnabled);
    return () => {
      mq.removeEventListener('change', updateEnabled);
      reduced.removeEventListener('change', updateEnabled);
      window.removeEventListener('resize', updateEnabled);
      document.body.classList.remove('adaptive-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const sampleSurfaceAt = (x: number, y: number) => {
      const stack = document.elementsFromPoint(x, y);
      let explicitTheme: string | null = null;
      let bgColor: string | null = null;

      for (const el of stack) {
        if (!(el instanceof HTMLElement)) continue;
        if (el.dataset.cursorIgnore === 'true') continue;
        const themeAttr = el.closest('[data-cursor-theme]') as HTMLElement | null;
        if (themeAttr?.dataset.cursorTheme) {
          explicitTheme = themeAttr.dataset.cursorTheme;
          break;
        }
        const computed = window.getComputedStyle(el).backgroundColor;
        if (
          computed &&
          computed !== 'rgba(0, 0, 0, 0)' &&
          computed !== 'transparent'
        ) {
          bgColor = computed;
          break;
        }
      }

      setTheme(resolveCursorTheme({ explicitTheme, backgroundColor: bgColor }));

      const topEl = stack.find(
        (el) => el instanceof HTMLElement && el.dataset.cursorIgnore !== 'true',
      ) as HTMLElement | undefined;
      const isInteractive = Boolean(
        topEl?.closest('a, button, input, textarea, select, [role="button"]'),
      );
      setHoverInteractive(isInteractive);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || window.innerWidth < 768) {
        setVisible(false);
        return;
      }
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;
      setVisible(true);
      sampleSurfaceAt(e.clientX, e.clientY);
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onPointerLeave = () => setVisible(false);

    const animate = () => {
      const p = posRef.current;
      p.x += (p.targetX - p.x) * 0.24;
      p.y += (p.targetY - p.y) * 0.24;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${
          pressed ? 0.82 : hoverInteractive ? 1.35 : 1
        })`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.targetX}px, ${p.targetY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [enabled, pressed, hoverInteractive]);

  if (!enabled || !visible) return null;

  const isLightCursor = theme === 'light';
  const ringBorder = isLightCursor
    ? 'border-[#FAF8F4]/85 bg-[#FAF8F4]/10'
    : 'border-[#111111]/80 bg-[#111111]/5';
  const dotBg = isLightCursor ? 'bg-[#FAF8F4]' : 'bg-[#111111]';

  return (
    <>
      <div
        ref={ringRef}
        data-cursor-ignore="true"
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[70] h-8 w-8 rounded-full border transition-[border-color,background-color] duration-150 ${ringBorder}`}
      />
      <div
        ref={dotRef}
        data-cursor-ignore="true"
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[70] h-1.5 w-1.5 rounded-full transition-colors duration-150 ${dotBg}`}
      />
    </>
  );
}
