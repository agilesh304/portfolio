import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ConstellationIntro } from './components/ConstellationIntro';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { MlLab } from './components/MlLab';
import { MobileDock } from './components/MobileDock';
import { Navbar } from './components/Navbar';
import { OrbitBackdrop } from './components/OrbitBackdrop';
import { ShippedWork } from './components/ShippedWork';
import { SketchbookSection } from './components/SketchbookSection';
import { SketchLightbox } from './components/SketchLightbox';
import { SuperstarTribute } from './components/SuperstarTribute';
import { CASE_STUDIES } from './data/projects';
import { SKETCH_PIECES } from './data/sketches';
import type { ThemeMode } from './types/theme';

const THEME_STORAGE_KEY = 'silent-orbit-theme';
const EMAIL_ADDRESS = 'agilesh304@gmail.com';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'orbit';
  }
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'sketch'
      ? 'sketch'
      : 'orbit';
  } catch {
    return 'orbit';
  }
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<'mvit-code' | 'nfc-menu' | null>(
    null,
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [tributeActive, setTributeActive] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'sketch') {
      root.setAttribute('data-theme', 'sketch');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in private browsing contexts
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const showNotice = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showNotice(`Copied · ${EMAIL_ADDRESS}`);
  }, [showNotice]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'orbit' ? 'sketch' : 'orbit'));
  }, []);

  const activeCaseStudy = activeCaseStudyId ? CASE_STUDIES[activeCaseStudyId] : null;

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <ConstellationIntro />
      <OrbitBackdrop theme={theme} />

      <div className="relative z-10 flex min-h-screen w-full min-w-0 flex-col">
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />

        <main className="w-full min-w-0 flex-1">
          <Hero theme={theme} onNotify={showNotice} />
          <ShippedWork onOpenCaseStudy={setActiveCaseStudyId} />
          <MlLab />
          <JourneySection />
          <SketchbookSection theme={theme} onSelectSketch={setLightboxIndex} />
        </main>

        <Footer
          onNotify={showNotice}
          onTriggerTribute={() => setTributeActive(true)}
        />
      </div>

      {/* Floating Mobile Bottom Dock (< md) */}
      <MobileDock onOpenCommandPalette={() => setPaletteOpen(true)} />

      {/* Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudyId(null)}
      />

      {/* Sketchbook Fullscreen Lightbox */}
      <SketchLightbox
        pieces={SKETCH_PIECES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      {/* Interactive ⌘K Command Palette */}
      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
        onToggleTheme={handleToggleTheme}
        onTriggerTribute={() => setTributeActive(true)}
      />

      {/* Subtle Rajinikanth Constellation Tribute Overlay */}
      <SuperstarTribute
        active={tributeActive}
        onDismiss={() => setTributeActive(false)}
      />

      {/* Subtle status toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-xs shadow-sm md:bottom-5 md:right-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
