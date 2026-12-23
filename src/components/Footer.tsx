import { Download, RotateCcw } from 'lucide-react';
import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';

interface FooterProps {
  onReplayEntrance: () => void;
  onDownloadPdf: () => void;
}

export function Footer({ onReplayEntrance, onDownloadPdf }: FooterProps) {
  return (
    <footer
      data-cursor-theme="dark"
      className="border-t border-[#FAF8F4]/15 bg-[#062927] py-14 text-[#FAF8F4]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#FAF8F4]/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src={AGENCY_CONFIG.logoLight}
              alt="Rex Media"
              className="h-10 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D7E6E4]">
              Commercial growth, studio content production, search visibility, and performance marketing prepared exclusively for {CLIENT_CONFIG.brandName}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReplayEntrance}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#FAF8F4]/25 px-3.5 py-2 text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#FAF8F4]/60 hover:bg-[#004643]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Interactive Entrance</span>
              </button>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#FAF8F4] px-3.5 py-2 text-xs font-semibold text-[#004643] transition-colors hover:bg-[#F0EDE5]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Full Proposal PDF</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs tracking-[0.16em] text-[#D7E6E4] uppercase">
              {AGENCY_CONFIG.agencyName}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#FAF8F4]/90">
              <li>
                <a
                  href={`mailto:${AGENCY_CONFIG.email}`}
                  className="hover:underline"
                >
                  {AGENCY_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp {AGENCY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={AGENCY_CONFIG.telHref} className="hover:underline">
                  Call {AGENCY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONFIG.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {AGENCY_CONFIG.websiteLabel}
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram {AGENCY_CONFIG.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs tracking-[0.16em] text-[#D7E6E4] uppercase">
              {CLIENT_CONFIG.brandName} Studio
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#FAF8F4]/90">
              <li>{CLIENT_CONFIG.address}</li>
              <li>
                <a
                  href={CLIENT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram {CLIENT_CONFIG.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={CLIENT_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Open JAS Tower on Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#D7E6E4]/80 sm:flex-row sm:items-center">
          <span>
            {CLIENT_CONFIG.brandName} × {AGENCY_CONFIG.agencyName} · Commercial Growth Proposal
          </span>
          <span className="font-mono">{CLIENT_CONFIG.targetSubdomain}</span>
        </div>
      </div>
    </footer>
  );
}
