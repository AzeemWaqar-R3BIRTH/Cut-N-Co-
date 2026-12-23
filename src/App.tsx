import { useCallback, useEffect, useState } from 'react';
import { AdaptiveCursor } from './components/AdaptiveCursor';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IntroPortal2D } from './components/IntroPortal2D';
import { Preloader } from './components/Preloader';
import { ProposalSections } from './components/ProposalSections';
import { AGENCY_CONFIG } from './data/proposalData';
import { shouldBypassIntro } from './utils/divePose';
import { downloadProposalPdf } from './utils/pdfGenerator';
import { proposalAudio } from './utils/proposalAudio';

function loadLogoAsDataUrl(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 600;
        canvas.height = img.naturalHeight || 309;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export default function App() {
  const [bypassIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return shouldBypassIntro(window.location.search, reduced);
  });

  const [preloaderDone, setPreloaderDone] = useState<boolean>(bypassIntro);
  const [introActive, setIntroActive] = useState<boolean>(!bypassIntro);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [logoLightDataUrl, setLogoLightDataUrl] = useState<string | null>(null);
  const [logoDarkDataUrl, setLogoDarkDataUrl] = useState<string | null>(null);

  useEffect(() => {
    void loadLogoAsDataUrl(AGENCY_CONFIG.logoLight).then(setLogoLightDataUrl);
    void loadLogoAsDataUrl(AGENCY_CONFIG.logoDark).then(setLogoDarkDataUrl);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      proposalAudio.setEnabled(next);
      return next;
    });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayEntrance = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroActive(true);
  }, []);

  const handleDownloadPdf = useCallback(() => {
    downloadProposalPdf(logoLightDataUrl, logoDarkDataUrl);
  }, [logoLightDataUrl, logoDarkDataUrl]);

  return (
    <div
      data-app-state={introActive ? 'intro' : 'proposal'}
      className="min-h-screen bg-[#FAF8F4] text-[#111111]"
    >
      <AdaptiveCursor />

      {!preloaderDone && (
        <Preloader
          skipImmediate={bypassIntro}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      <IntroPortal2D
        active={introActive}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onComplete={handleIntroComplete}
      />

      <Header
        onDownloadPdf={handleDownloadPdf}
        onOpenBookingModal={() => setBookingModalOpen(true)}
      />

      <ProposalSections
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onDownloadPdf={handleDownloadPdf}
        onOpenBookingModal={() => setBookingModalOpen(true)}
      />

      <Footer
        onReplayEntrance={handleReplayEntrance}
        onDownloadPdf={handleDownloadPdf}
      />

      <BookingModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}
