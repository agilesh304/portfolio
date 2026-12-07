import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Compass, FlaskConical, Layers, PenTool, Search } from 'lucide-react';

interface MobileDockProps {
  onOpenCommandPalette: () => void;
}

type SectionId = 'work' | 'ml-lab' | 'journey' | 'sketchbook';

const DOCK_LINKS: {
  id: SectionId;
  label: string;
  href: string;
  Icon: typeof Layers;
}[] = [
  { id: 'work', label: 'Work', href: '#work', Icon: Layers },
  { id: 'ml-lab', label: 'Lab', href: '#ml-lab', Icon: FlaskConical },
  { id: 'journey', label: 'Journey', href: '#journey', Icon: Compass },
  { id: 'sketchbook', label: 'Art', href: '#sketchbook', Icon: PenTool },
];

export function MobileDock({ onOpenCommandPalette }: MobileDockProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect(() => {
    const sections = DOCK_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0.08, 0.25, 0.5],
      },
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScrollTopReset = () => {
      if (window.scrollY < 220) {
        setActiveSection(null);
      }
    };

    window.addEventListener('scroll', handleScrollTopReset, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTopReset);
    };
  }, []);

  const handleDockNav = (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    event.preventDefault();
    setActiveSection(id);
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <nav
      aria-label="Mobile quick dock"
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-full border px-2 py-1.5 shadow-lg backdrop-blur-md md:hidden"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
        borderColor: 'var(--border-strong)',
      }}
    >
      <div className="grid grid-cols-5 items-center gap-1">
        {DOCK_LINKS.map(({ id, label, href, Icon }) => {
          const isActive = activeSection === id;
          return (
            <a
              key={id}
              href={href}
              onClick={(e) => handleDockNav(e, id)}
              className="flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1 transition-colors duration-150"
              style={{
                backgroundColor: isActive ? 'var(--gold-wash)' : 'transparent',
                color: isActive ? 'var(--accent-gold)' : 'var(--text-secondary)',
              }}
            >
              <Icon className="h-4 w-4" strokeWidth={isActive ? 2.1 : 1.75} />
              <span className="font-mono text-[9.5px] font-medium tracking-[0.04em]">
                {label}
              </span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette"
          className="flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-full border px-1 py-1 transition-colors duration-150 cursor-pointer"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--gold-wash)',
            color: 'var(--accent-gold)',
          }}
        >
          <Search className="h-3.5 w-3.5" strokeWidth={2} />
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.05em]">
            ⌘K
          </span>
        </button>
      </div>
    </nav>
  );
}
