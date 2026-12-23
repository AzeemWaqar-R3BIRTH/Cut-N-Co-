import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'Full 6 Month Growth Retainer · PKR 275,000 / month',
  'Retainer + Starter Ad Tier (PKR 50,000 / month starting Month 3)',
  'Retainer + Growth Ad Tier (PKR 100,000 / month starting Month 3)',
  'Retainer + Aggressive Ad Tier (PKR 150,000 / month starting Month 3)',
];

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [selectedScope, setSelectedScope] = useState(SCOPE_OPTIONS[0]);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'brief' | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const emailSubject = `Growth Mandate Approval · ${CLIENT_CONFIG.brandName} × ${AGENCY_CONFIG.agencyName}`;

  const briefMessage = useMemo(() => {
    const lines = [
      `Hello Rex Media Team,`,
      ``,
      `We would like to move forward with the Six Month Commercial Growth Proposal for ${CLIENT_CONFIG.brandName} (${CLIENT_CONFIG.instagramHandle}).`,
      `Studio Location: ${CLIENT_CONFIG.address}`,
      `Selected Mandate: ${selectedScope}`,
    ];
    if (contactName.trim()) {
      lines.push(`Primary Contact: ${contactName.trim().replace(/[-–—]/g, ' ')}`);
    }
    if (contactPhone.trim()) {
      lines.push(`Contact Number: ${contactPhone.trim().replace(/[-–—]/g, ' ')}`);
    }
    if (notes.trim()) {
      lines.push(`Onboarding Notes: ${notes.trim().replace(/[-–—]/g, ' ')}`);
    }
    lines.push(
      ``,
      `Please share the onboarding calendar and Instagram Insights review schedule.`,
    );
    return lines.join('\n');
  }, [selectedScope, contactName, contactPhone, notes]);

  if (!open) return null;

  const copyText = (value: string, kind: 'email' | 'brief') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      void navigator.clipboard
        .writeText(value)
        .then(() => {
          setCopiedField(kind);
          window.setTimeout(() => setCopiedField(null), 2000);
        })
        .catch(() => fallbackCopy(value, kind));
    } else {
      fallbackCopy(value, kind);
    }
  };

  const fallbackCopy = (value: string, kind: 'email' | 'brief') => {
    const el = textareaRef.current;
    if (!el) return;
    el.value = value;
    el.select();
    try {
      document.execCommand('copy');
      setCopiedField(kind);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const encodedSubject = encodeURIComponent(emailSubject);
  const encodedBody = encodeURIComponent(briefMessage);
  const mailtoHref = `mailto:${AGENCY_CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    AGENCY_CONFIG.email,
  )}&su=${encodedSubject}&body=${encodedBody}`;
  const zohoHref = `https://mail.zoho.com/zm/#compose?to=${encodeURIComponent(
    AGENCY_CONFIG.email,
  )}&subject=${encodedSubject}&body=${encodedBody}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    AGENCY_CONFIG.email,
  )}&subject=${encodedSubject}&body=${encodedBody}`;
  const whatsappUrl = `${AGENCY_CONFIG.whatsappHref}?text=${encodedBody}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      data-cursor-theme="light"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062927]/75 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#004643]/25 bg-[#FAF8F4] p-5 text-[#111111] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#004643]/15 pb-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#004643] uppercase">
              Rex Media × {CLIENT_CONFIG.brandName}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#111111]"
            >
              Order Your Growth &amp; Launch Onboarding
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#004643]/20 text-[#111111] transition-colors hover:bg-[#F0EDE5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="mandate-scope"
              className="block font-mono text-xs font-medium text-[#004643] uppercase"
            >
              Mandate &amp; Media Tier
            </label>
            <select
              id="mandate-scope"
              value={selectedScope}
              onChange={(e) => setSelectedScope(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#004643] focus:outline-none"
            >
              {SCOPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs font-medium text-[#004643] uppercase"
              >
                Decision Maker Name (Optional)
              </label>
              <input
                id="contact-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Name at CUT & CO."
                className="mt-1.5 w-full rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#004643] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block font-mono text-xs font-medium text-[#004643] uppercase"
              >
                Direct Phone / WhatsApp (Optional)
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+92 3XX XXXXXXX"
                className="mt-1.5 w-full rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#004643] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="onboarding-notes"
              className="block font-mono text-xs font-medium text-[#004643] uppercase"
            >
              Shoot Schedule or Priority Notes (Optional)
            </label>
            <textarea
              id="onboarding-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Preferred onboarding call date or JAS Tower studio shoot hours"
              className="mt-1.5 w-full rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#111111] focus:border-[#004643] focus:outline-none"
            />
          </div>

          {/* Live Brief Preview */}
          <div className="rounded-lg border border-[#004643]/15 bg-[#F0EDE5] p-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#004643] uppercase">
              Live Prefilled Brief Preview
            </p>
            <pre className="mt-2 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#27272A]">
              {briefMessage}
            </pre>
          </div>

          {/* Direct One Click Channels */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#004643] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#062927]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp ({AGENCY_CONFIG.phoneDisplay})</span>
            </a>

            <a
              href={AGENCY_CONFIG.telHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#004643] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#004643] transition-colors hover:bg-[#F0EDE5]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {AGENCY_CONFIG.phoneDisplay}</span>
            </a>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#3D5A58] uppercase">
              Send via Webmail or Default Mail Client
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F0EDE5]"
              >
                <Mail className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
                <span>Gmail Web</span>
              </a>
              <a
                href={zohoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F0EDE5]"
              >
                <Mail className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
                <span>Zoho Web</span>
              </a>
              <a
                href={outlookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F0EDE5]"
              >
                <Mail className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
                <span>Outlook Web</span>
              </a>
              <a
                href={mailtoHref}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F0EDE5]"
              >
                <Mail className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
                <span>Mail App</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[#004643]/15 pt-4">
            <button
              type="button"
              onClick={() => copyText(AGENCY_CONFIG.email, 'email')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#111111] hover:bg-[#F0EDE5]"
            >
              {copiedField === 'email' ? (
                <Check className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
              )}
              <span>
                {copiedField === 'email'
                  ? 'Email Copied'
                  : `Copy ${AGENCY_CONFIG.email}`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => copyText(briefMessage, 'brief')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#004643]/25 bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#111111] hover:bg-[#F0EDE5]"
            >
              {copiedField === 'brief' ? (
                <Check className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#004643]" aria-hidden="true" />
              )}
              <span>
                {copiedField === 'brief' ? 'Brief Copied' : 'Copy Full Message'}
              </span>
            </button>
          </div>

          <textarea
            ref={textareaRef}
            aria-hidden="true"
            readOnly
            tabIndex={-1}
            className="sr-only"
          />
        </div>
      </div>
    </div>
  );
}
