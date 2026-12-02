import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CaseStudy, RetainerTier } from './data/studioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { RetainersSection } from './components/RetainersSection';
import { FooterSection } from './components/FooterSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import {
  ProjectInquiryModal,
  type SubmittedInquiry,
} from './components/ProjectInquiryModal';
import { ConciergeDrawer } from './components/ConciergeDrawer';

gsap.registerPlugin(ScrollTrigger);

const THEME_STORAGE_KEY = 'vanguard_theme';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage read issues
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => getInitialTheme());
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedRetainerLabel, setSelectedRetainerLabel] = useState<string | undefined>(
    undefined,
  );
  const [submittedBriefs, setSubmittedBriefs] = useState<SubmittedInquiry[]>([]);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [seededPrompt, setSeededPrompt] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  // Sync theme class with <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write issues
    }
  }, [theme]);

  // Initialize Lenis smooth inertia scroll synced seamlessly with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause background inertia scroll when an overlay modal or drawer is open
  useEffect(() => {
    const anyOverlayOpen = Boolean(selectedStudy) || inquiryOpen || conciergeOpen;
    if (anyOverlayOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedStudy, inquiryOpen, conciergeOpen]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenConcierge = useCallback((prompt?: string) => {
    if (prompt) {
      setSeededPrompt(prompt);
    }
    setConciergeOpen(true);
  }, []);

  const handleSelectRetainer = useCallback((tier: RetainerTier) => {
    setSelectedRetainerLabel(`${tier.name} (${tier.price} · ${tier.cadence})`);
    setInquiryOpen(true);
  }, []);

  const handleBriefSubmitted = useCallback((brief: SubmittedInquiry) => {
    setSubmittedBriefs((prev) => [brief, ...prev]);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#0b0b0e] transition-colors duration-300 dark:bg-[#070709] dark:text-[#fafaf9]">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onOpenConcierge={() => handleOpenConcierge()}
      />

      <main>
        <HeroSection
          onViewWork={() => handleNavigate('work')}
          onOpenConcierge={() => handleOpenConcierge()}
        />

        <SelectedWorkSection onSelectStudy={setSelectedStudy} />

        <DisciplinesSection
          onAskConcierge={(prompt) => handleOpenConcierge(prompt)}
        />

        <RetainersSection
          onSelectRetainer={handleSelectRetainer}
          onAskConcierge={(prompt) => handleOpenConcierge(prompt)}
        />
      </main>

      <FooterSection
        onOpenConcierge={() => handleOpenConcierge()}
        onOpenInquiry={() => {
          setSelectedRetainerLabel(undefined);
          setInquiryOpen(true);
        }}
        onNavigate={handleNavigate}
        submittedBriefCount={submittedBriefs.length}
      />

      <ProjectDetailModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onDiscussInConcierge={(prompt) => handleOpenConcierge(prompt)}
        onStartBrief={() => {
          setSelectedRetainerLabel(undefined);
          setInquiryOpen(true);
        }}
      />

      <ProjectInquiryModal
        open={inquiryOpen}
        defaultRetainer={selectedRetainerLabel}
        onClose={() => setInquiryOpen(false)}
        onSubmitted={handleBriefSubmitted}
        onOpenConciergeWithBrief={(prompt) => handleOpenConcierge(prompt)}
      />

      <ConciergeDrawer
        open={conciergeOpen}
        seededPrompt={seededPrompt}
        onConsumeSeededPrompt={() => setSeededPrompt(null)}
        onOpen={() => setConciergeOpen(true)}
        onClose={() => setConciergeOpen(false)}
        onOpenInquiry={() => {
          setSelectedRetainerLabel(undefined);
          setInquiryOpen(true);
        }}
      />
    </div>
  );
}
