import { ArrowDown, Moon, PenTool } from 'lucide-react';
import type { ThemeMode } from '../types/theme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'ML Lab', href: '#ml-lab' },
  { label: 'Journey', href: '#journey' },
  { label: 'Sketchbook', href: '#sketchbook' },
];

export function Navbar({ theme, onToggleTheme, onOpenCommandPalette }: NavbarProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--nav-backdrop)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 md:h-16">
        {/* Left: Brand mark + live Pondicherry coordinates (hidden below md) */}
        <a
          href="#top"
          className="group flex items-baseline gap-3 whitespace-nowrap rounded-sm"
        >
          <span
            className="font-display text-sm font-semibold tracking-[0.06em] sm:text-[15px]"
            style={{ color: 'var(--text-primary)' }}
          >
            AGILESH S
          </span>
          <span
            aria-hidden="true"
            className="hidden h-1 w-1 rounded-full md:inline-block"
            style={{ backgroundColor: 'var(--accent-gold)', transform: 'translateY(-2px)' }}
          />
          <span
            className="hidden font-mono text-[11px] tracking-[0.08em] md:inline-block"
            style={{ color: 'var(--text-muted)' }}
          >
            11.94°N · 79.80°E
          </span>
        </a>

        {/* Right: Desktop navigation & controls */}
        <div className="hidden items-center gap-5 md:flex">
          <nav aria-label="Primary sections" className="flex items-center gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium transition-colors duration-150 hover:opacity-100"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div
            aria-hidden="true"
            className="h-4 w-px"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          />

          <div className="flex items-center gap-2.5">
            {/* ⌘K Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Open command palette (⌘K / Ctrl+K)"
              aria-label="Open command palette"
              className="inline-flex h-8 items-center gap-1.5 rounded border px-2.5 font-mono text-[11px] tracking-[0.06em] transition-colors duration-150 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              <span>⌘K</span>
            </button>

            {/* Orbit / Sketch Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'orbit'
                  ? 'Switch to Sketch Light mode'
                  : 'Switch to Orbit Dark mode'
              }
              className="inline-flex h-8 items-center gap-1.5 rounded border px-2.5 font-mono text-[11px] uppercase tracking-[0.07em] transition-colors duration-150 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)';
                e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
              }}
            >
              {theme === 'orbit' ? (
                <>
                  <PenTool className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                  <span>Sketch</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
                  <span>Orbit</span>
                </>
              )}
            </button>

            {/* High-contrast Resume CTA */}
            <a
              href="/assets/Agilesh_S_Resume.pdf"
              download="Agilesh_S_Resume.pdf"
              className="inline-flex h-8 items-center gap-1.5 rounded px-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.07em] transition-colors duration-150"
              style={{
                backgroundColor: 'var(--cta-primary-bg)',
                color: 'var(--cta-primary-text)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--cta-primary-hover)';
                e.currentTarget.style.color = '#0B0D13';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--cta-primary-bg)';
                e.currentTarget.style.color = 'var(--cta-primary-text)';
              }}
            >
              <span>Resume</span>
              <ArrowDown className="h-3 w-3" strokeWidth={2.25} />
            </a>
          </div>
        </div>

        {/* Clean Mobile Top Bar (< md): icon-only theme toggle + Resume pill */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'orbit'
                ? 'Switch to Sketch Light mode'
                : 'Switch to Orbit Dark mode'
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'orbit' ? (
              <PenTool className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
            ) : (
              <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
            )}
          </button>

          <a
            href="/assets/Agilesh_S_Resume.pdf"
            download="Agilesh_S_Resume.pdf"
            className="inline-flex h-8 items-center gap-1 rounded px-3 font-mono text-[11px] font-medium uppercase tracking-[0.06em]"
            style={{
              backgroundColor: 'var(--cta-primary-bg)',
              color: 'var(--cta-primary-text)',
            }}
          >
            <span>Resume</span>
            <ArrowDown className="h-3 w-3" strokeWidth={2.25} />
          </a>
        </div>
      </div>
    </header>
  );
}
