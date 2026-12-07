import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { CODING_PROFILES } from '../data/journey';
import { SignatureMark } from './SignatureMark';

interface FooterProps {
  onNotify: (message: string) => void;
  onTriggerTribute: () => void;
}

const EMAIL_ADDRESS = 'agilesh304@gmail.com';

function formatPondyTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function Footer({ onNotify, onTriggerTribute }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>(formatPondyTime);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstTime(formatPondyTime());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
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

    setCopied(true);
    onNotify(`Copied · ${EMAIL_ADDRESS}`);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <footer
      id="signal"
      className="relative scroll-mt-24 border-t"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 md:pb-12 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left: Editorial Closing Callout */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em]">
              <span style={{ color: 'var(--accent-gold)' }}>05 ·</span>
              <span style={{ color: 'var(--text-primary)' }}>SIGNAL</span>
              <span style={{ color: 'var(--text-muted)' }}>/</span>
              <span
                className="font-tamil text-sm normal-case tracking-normal"
                style={{ color: 'var(--text-primary)', opacity: 0.55 }}
              >
                தொடர்பு
              </span>
            </div>

            <h2
              className="mt-4 max-w-xl font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Open to AI/ML, Data &amp; Software Engineering roles.
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 items-center gap-2 rounded-sm px-4 text-sm font-medium transition-colors duration-150 cursor-pointer"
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
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2.3} />
                    <span>Copied ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email ({EMAIL_ADDRESS})</span>
                  </>
                )}
              </button>

              <a
                href="/assets/Agilesh_S_Resume.pdf"
                download="Agilesh_S_Resume.pdf"
                className="inline-flex h-10 items-center gap-1.5 rounded-sm border px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors duration-150"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-strong)';
                  e.currentTarget.style.color = 'var(--accent-gold)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }}
              >
                <span>Download Resume</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://www.linkedin.com/in/agilesh-s-252b5a290"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-sm border px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors duration-150"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-strong)';
                  e.currentTarget.style.color = 'var(--accent-gold)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
              </a>
            </div>
          </div>

          {/* Right: Minimal Pondicherry Telemetry Block + SignatureMark */}
          <div
            className="min-w-0 rounded-xl border p-5 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  LOCAL TELEMETRY
                </div>
                <div
                  className="mt-1.5 font-mono text-xs font-medium tabular-nums sm:text-[13px]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {istTime} IST · PUDUCHERRY, IN
                </div>
                <div
                  className="mt-1 font-mono text-[11px] tabular-nums"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  11.9416° N · 79.8083° E
                </div>
              </div>

              <div style={{ color: 'var(--text-primary)' }}>
                <SignatureMark className="h-9 w-auto" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            © 2026 Agilesh S · Designed &amp; built with care
          </div>

          <nav aria-label="Footer external links" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {CODING_PROFILES.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] transition-colors duration-150"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent-gold)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                {profile.label}
              </a>
            ))}
          </nav>

          {/* Subtle Clickable 4-Point Gold Star Easter Egg */}
          <button
            type="button"
            onClick={onTriggerTribute}
            title="Quiet presence. Loud craft."
            aria-label="Trigger Superstar constellation tribute"
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm border text-sm transition-transform duration-150 hover:scale-110 cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--accent-gold)',
            }}
          >
            ✦
          </button>
        </div>
      </div>
    </footer>
  );
}
