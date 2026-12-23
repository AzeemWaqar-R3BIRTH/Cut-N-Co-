import { useEffect, useState } from 'react';
import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';

interface PreloaderProps {
  skipImmediate: boolean;
  onComplete: () => void;
}

export function Preloader({ skipImmediate, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(skipImmediate ? 100 : 12);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (skipImmediate) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setProgress(58), 160);
    const t2 = window.setTimeout(() => setProgress(100), 420);
    const t3 = window.setTimeout(() => setFading(true), 620);
    const t4 = window.setTimeout(() => onComplete(), 960);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [skipImmediate, onComplete]);

  if (skipImmediate) return null;

  return (
    <div
      data-cursor-theme="dark"
      aria-label="Loading CUT & CO. commercial growth proposal"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#004643] px-6 text-[#FAF8F4] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex max-w-md flex-col items-center text-center">
        <img
          src={AGENCY_CONFIG.logoLight}
          alt="Rex Media"
          className="h-14 w-auto object-contain sm:h-16"
        />
        <p className="mt-6 font-mono text-xs tracking-[0.22em] text-[#D7E6E4] uppercase">
          {CLIENT_CONFIG.brandName} · Commercial Growth Proposal
        </p>
        <div className="mt-6 h-[2px] w-56 overflow-hidden bg-[#FAF8F4]/20">
          <div
            className="h-full bg-[#FAF8F4] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
