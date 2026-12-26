import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Copy,
  CornerDownLeft,
  Moon,
  PenTool,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { LIVE_URLS, RESUME_FILENAME, RESUME_URL } from '../data/profile';
import { useDialogFocus } from '../hooks/useDialogFocus';
import type { ThemeMode } from '../types/theme';

interface CommandPaletteProps {
  open: boolean;
  theme: ThemeMode;
  onClose: () => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
  onTriggerTribute: () => void;
}

interface CommandItem {
  id: string;
  group: 'Navigate' | 'Actions' | 'Profiles' | 'Secret';
  label: string;
  hint?: string;
  keywords: string;
  icon: 'nav' | 'copy' | 'download' | 'theme' | 'external' | 'star';
  action: () => void;
  isSecret?: boolean;
}

function resumeCommand(url: string, onDone: () => void): CommandItem {
  return {
    id: 'act-resume',
    group: 'Actions',
    label: 'Download Resume PDF',
    hint: 'PDF',
    keywords: 'download resume cv pdf',
    icon: 'download',
    action: () => {
      const link = document.createElement('a');
      link.href = url;
      link.download = RESUME_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onDone();
    },
  };
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onCopyEmail,
  onToggleTheme,
  onTriggerTribute,
}: CommandPaletteProps) {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useDialogFocus(open, dialogRef, inputRef);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setSelectedIndex(0);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const jumpTo = (selector: string) => {
    onClose();
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const openExternal = (url: string) => {
    onClose();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const baseCommands: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-top',
        group: 'Navigate',
        label: '00 · Top / Hero',
        hint: 'Jump',
        keywords: 'top hero home intro silent orbit',
        icon: 'nav',
        action: () => jumpTo('#top'),
      },
      {
        id: 'nav-work',
        group: 'Navigate',
        label: '01 · Shipped Work',
        hint: 'Jump',
        keywords: 'shipped work projects mvit world mvit code nfc menu neet pace upi intelligence',
        icon: 'nav',
        action: () => jumpTo('#work'),
      },
      {
        id: 'nav-ml',
        group: 'Navigate',
        label: '02 · ML Lab',
        hint: 'Jump',
        keywords: 'ml lab machine learning gold price aqi',
        icon: 'nav',
        action: () => jumpTo('#ml-lab'),
      },
      {
        id: 'nav-journey',
        group: 'Navigate',
        label: '03 · Journey & Stack',
        hint: 'Jump',
        keywords: 'journey timeline stack github recognition certifications',
        icon: 'nav',
        action: () => jumpTo('#journey'),
      },
      {
        id: 'nav-sketchbook',
        group: 'Navigate',
        label: '04 · Sketchbook',
        hint: 'Jump',
        keywords: 'sketchbook drawings art kalam graphite',
        icon: 'nav',
        action: () => jumpTo('#sketchbook'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: '05 · Contact',
        hint: 'Jump',
        keywords: 'contact footer signal email signature',
        icon: 'nav',
        action: () => jumpTo('#contact'),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy Email (agilesh304@gmail.com)',
        hint: 'Clipboard',
        keywords: 'copy email mail contact agilesh304',
        icon: 'copy',
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      ...(RESUME_URL !== null
        ? [resumeCommand(RESUME_URL, onClose)]
        : []),
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Toggle Orbit / Sketch Theme (Current: ${theme === 'orbit' ? 'Orbit Dark' : 'Sketch Light'})`,
        hint: 'Theme',
        keywords: 'toggle theme orbit dark sketch light paper mode',
        icon: 'theme',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-world-live',
        group: 'Actions',
        label: 'Open Live MVIT World',
        hint: 'External ↗',
        keywords: 'open live mvit world 3d campus game multiplayer threejs',
        icon: 'external',
        action: () => openExternal(LIVE_URLS.mvitWorld),
      },
      {
        id: 'act-mvit-live',
        group: 'Actions',
        label: 'Open Live MVIT CODE',
        hint: 'External ↗',
        keywords: 'open live mvit code bb campus platform vercel',
        icon: 'external',
        action: () => openExternal(LIVE_URLS.mvitCode),
      },
      {
        id: 'act-neet-live',
        group: 'Actions',
        label: 'Open Live NEET Pace',
        hint: 'External ↗',
        keywords: 'open live neet pace study tracker offline pwa',
        icon: 'external',
        action: () => openExternal(LIVE_URLS.neetPace),
      },
      {
        id: 'prof-github',
        group: 'Profiles',
        label: 'GitHub',
        hint: '@agilesh304 ↗',
        keywords: 'github profile repositories code',
        icon: 'external',
        action: () => openExternal('https://github.com/agilesh304'),
      },
      {
        id: 'prof-linkedin',
        group: 'Profiles',
        label: 'LinkedIn',
        hint: 'agilesh-s ↗',
        keywords: 'linkedin profile experience',
        icon: 'external',
        action: () => openExternal('https://www.linkedin.com/in/agilesh-s-252b5a290'),
      },
      {
        id: 'prof-leetcode',
        group: 'Profiles',
        label: 'LeetCode',
        hint: '@agilesh304 ↗',
        keywords: 'leetcode dsa coding',
        icon: 'external',
        action: () => openExternal('https://leetcode.com/u/agilesh304/'),
      },
      {
        id: 'prof-codechef',
        group: 'Profiles',
        label: 'CodeChef',
        hint: '@agilesh304 ↗',
        keywords: 'codechef competitive programming',
        icon: 'external',
        action: () => openExternal('https://www.codechef.com/users/agilesh304'),
      },
      {
        id: 'prof-hackerrank',
        group: 'Profiles',
        label: 'HackerRank',
        hint: '@agilesh304 ↗',
        keywords: 'hackerrank python certificate',
        icon: 'external',
        action: () => openExternal('https://www.hackerrank.com/profile/agilesh304'),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme],
  );

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: CommandItem[] = [];

    if (q.includes('superstar') || q.includes('rajini')) {
      list.push({
        id: 'secret-superstar',
        group: 'Secret',
        label: '★ Trigger Constellation Tribute',
        hint: 'Quiet presence. Loud craft.',
        keywords: 'superstar rajini tribute',
        icon: 'star',
        isSecret: true,
        action: () => {
          onClose();
          onTriggerTribute();
        },
      });
    }

    if (!q) {
      return [...list, ...baseCommands];
    }

    const matches = baseCommands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q),
    );

    return [...list, ...matches];
  }, [query, baseCommands, onClose, onTriggerTribute]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    dialogRef.current
      ?.querySelector('[data-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      // Close only the palette when it is open over another dialog
      event.stopPropagation();
      onClose();
      return;
    }

    if (filteredCommands.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filteredCommands[selectedIndex] ?? filteredCommands[0];
      target?.action();
    }
  };

  const renderIcon = (kind: CommandItem['icon']) => {
    switch (kind) {
      case 'copy':
        return <Copy className="h-3.5 w-3.5" />;
      case 'download':
        return <ArrowDown className="h-3.5 w-3.5" />;
      case 'theme':
        return theme === 'orbit' ? (
          <PenTool className="h-3.5 w-3.5" />
        ) : (
          <Moon className="h-3.5 w-3.5" />
        );
      case 'external':
        return <ArrowUpRight className="h-3.5 w-3.5" />;
      case 'star':
        return <Sparkles className="h-3.5 w-3.5" />;
      default:
        return <Compass className="h-3.5 w-3.5" />;
    }
  };

  const groups = useMemo(() => {
    const order: CommandItem['group'][] = ['Secret', 'Navigate', 'Actions', 'Profiles'];
    return order
      .map((group) => ({
        group,
        items: filteredCommands.filter((item) => item.group === group),
      }))
      .filter((entry) => entry.items.length > 0);
  }, [filteredCommands]);

  return (
    <AnimatePresence>
      {open && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onKeyDown={handleKeyDown}
          className="fixed inset-0 z-50 flex items-start justify-center px-3 outline-none pt-16 sm:px-4 sm:pt-[15vh]"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            tabIndex={-1}
            aria-label="Close command palette"
            onClick={onClose}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 backdrop-blur-sm cursor-pointer"
            style={{ backgroundColor: 'var(--drawer-backdrop)' }}
          />

          {/* Centered Modal */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Search Input */}
            <div
              className="flex items-center gap-3 border-b px-4 py-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-gold)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, toggle theme, or search…"
                aria-label="Search commands"
                className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
                style={{ color: 'var(--text-primary)' }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border cursor-pointer"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-secondary)',
                }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[54vh] overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div
                  className="px-3 py-8 text-center font-mono text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                <div className="space-y-3 py-1">
                  {groups.map(({ group, items }) => (
                    <div key={group}>
                      <div
                        className="px-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.12em]"
                        style={{
                          color:
                            group === 'Secret'
                              ? 'var(--accent-gold)'
                              : 'var(--text-muted)',
                        }}
                      >
                        {group === 'Secret' ? 'EASTER EGG' : group}
                      </div>

                      <div className="space-y-0.5">
                        {items.map((item) => {
                          const flatIndex = filteredCommands.findIndex((c) => c.id === item.id);
                          const isSelected = flatIndex === selectedIndex;

                          return (
                            <button
                              key={item.id}
                              type="button"
                              data-selected={isSelected}
                              onMouseEnter={() => setSelectedIndex(flatIndex)}
                              onClick={item.action}
                              className="flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left transition-colors duration-100 cursor-pointer"
                              style={{
                                backgroundColor: item.isSecret
                                  ? 'var(--gold-wash)'
                                  : isSelected
                                    ? 'var(--bg-surface-hover)'
                                    : 'transparent',
                                borderColor: item.isSecret
                                  ? 'var(--border-strong)'
                                  : isSelected
                                    ? 'var(--border-subtle)'
                                    : 'transparent',
                                color: item.isSecret
                                  ? 'var(--accent-gold)'
                                  : 'var(--text-primary)',
                              }}
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span
                                  className="shrink-0"
                                  style={{
                                    color:
                                      isSelected || item.isSecret
                                        ? 'var(--accent-gold)'
                                        : 'var(--text-secondary)',
                                  }}
                                >
                                  {renderIcon(item.icon)}
                                </span>
                                <span className="truncate text-xs font-medium sm:text-[13px]">
                                  {item.label}
                                </span>
                              </div>

                              {item.hint && (
                                <span
                                  className="shrink-0 font-mono text-[10px]"
                                  style={{
                                    color: item.isSecret
                                      ? 'var(--accent-gold)'
                                      : 'var(--text-muted)',
                                  }}
                                >
                                  {item.hint}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Hints */}
            <div
              className="flex items-center justify-between border-t px-4 py-2 font-mono text-[10px]"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--text-muted)',
              }}
            >
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-2.5 w-2.5" /> Execute
                </span>
              </div>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
