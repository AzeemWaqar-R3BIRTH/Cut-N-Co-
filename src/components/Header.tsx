import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AGENCY_CONFIG, CHAPTERS, CLIENT_CONFIG } from '../data/proposalData';

interface HeaderProps {
  onDownloadPdf: () => void;
  onOpenBookingModal: () => void;
}

export function Header({ onDownloadPdf, onOpenBookingModal }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = () => {
    setDrawerOpen(false);
  };

  return (
    <header
      data-cursor-theme="light"
      className="sticky top-0 z-30 border-b border-[#004643]/15 bg-[#FAF8F4] text-[#111111]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Lockup (Transparent Rex Media Logo + Hairline + Client Brand Name) */}
        <a
          href="#chapter-01"
          className="flex min-w-0 shrink-0 items-center gap-1.5 whitespace-nowrap sm:gap-3"
        >
          <img
            src={AGENCY_CONFIG.logoDark}
            alt="Rex Media"
            className="h-5 w-auto shrink-0 object-contain sm:h-8"
          />
          <span
            aria-hidden="true"
            className="h-3.5 w-px shrink-0 bg-[#004643]/25 sm:h-5"
          />
          <span className="font-display text-xs font-semibold tracking-tight text-[#111111] sm:text-lg">
            {CLIENT_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Single-Line Chapter Navigation Links */}
        <nav
          aria-label="Proposal chapters"
          className="hidden items-center gap-5 xl:flex"
        >
          {CHAPTERS.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="shrink-0 text-xs font-medium whitespace-nowrap text-[#27272A] transition-colors hover:text-[#004643]"
            >
              <span className="font-mono text-[11px] text-[#004643]/70">
                {chapter.number}
              </span>{' '}
              {chapter.navLabel}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Actions + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={onDownloadPdf}
            aria-label="Download Full Proposal PDF"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3 py-2 text-xs font-semibold whitespace-nowrap text-[#004643] transition-colors hover:border-[#004643] hover:bg-[#F0EDE5] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenBookingModal}
            className="inline-flex min-h-[38px] items-center rounded-lg bg-[#004643] px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-[#FAF8F4] transition-colors hover:bg-[#062927] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-xs"
          >
            Order Your Growth
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close chapter menu' : 'Open chapter menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#004643]/20 text-[#111111] transition-colors hover:bg-[#F0EDE5] xl:hidden"
          >
            {drawerOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Slide-Down Chapter Drawer */}
      {drawerOpen && (
        <nav
          aria-label="Mobile proposal chapters"
          className="border-t border-[#004643]/15 bg-[#FAF8F4] px-4 py-4 sm:px-6 xl:hidden"
        >
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center gap-3 rounded-lg border border-[#004643]/10 bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#111111] transition-colors hover:border-[#004643]/40 hover:bg-[#F0EDE5]"
              >
                <span className="font-mono text-xs font-semibold text-[#004643]">
                  {chapter.number}
                </span>
                <span>{chapter.title}</span>
              </a>
            ))}
          </div>
          <div className="mt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onDownloadPdf();
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#004643]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Full Proposal PDF</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
