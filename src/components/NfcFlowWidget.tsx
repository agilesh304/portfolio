import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Pause,
  Play,
  Plus,
  Minus,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { CAFE_MENU_ITEMS } from '../data/projects';

const STEPS = [
  { id: 0, short: '01 TAP', label: '01 · Tap NFC' },
  { id: 1, short: '02 MENU', label: '02 · Digital Menu' },
  { id: 2, short: '03 SYNC', label: '03 · Order Placed' },
  { id: 3, short: '04 KOT', label: '04 · Kitchen Synced' },
];

export function NfcFlowWidget() {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({
    'filter-coffee': 1,
    'masala-dosa': 1,
    'ghee-roast': 0,
  });

  useEffect(() => {
    if (!autoPlay) {
      return;
    }
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % STEPS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, Math.min(5, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: nextQty };
    });
  };

  const selectedItems = useMemo(
    () => CAFE_MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0),
    [cart],
  );

  const totalAmount = useMemo(
    () =>
      CAFE_MENU_ITEMS.reduce(
        (sum, item) => sum + item.price * (cart[item.id] ?? 0),
        0,
      ),
    [cart],
  );

  const totalCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const handleStepSelect = (index: number) => {
    setAutoPlay(false);
    setStep(index);
  };

  const handleNextStep = () => {
    setAutoPlay(false);
    setStep((prev) => (prev + 1) % STEPS.length);
  };

  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-lg border"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Top Stepper Bar */}
      <div
        className="border-b px-3 py-2.5"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.12em]"
            style={{ color: 'var(--text-muted)' }}
          >
            NFC WORKFLOW SIMULATOR
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer"
              style={{
                borderColor: autoPlay ? 'var(--border-strong)' : 'var(--border-subtle)',
                backgroundColor: autoPlay ? 'var(--gold-wash)' : 'var(--bg-canvas)',
                color: autoPlay ? 'var(--accent-gold)' : 'var(--text-secondary)',
              }}
            >
              {autoPlay ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
              <span>{autoPlay ? 'Pause' : 'Auto-Play'}</span>
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--text-primary)',
              }}
            >
              <span>Next</span>
              <ArrowRight className="h-2.5 w-2.5" style={{ color: 'var(--accent-gold)' }} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1">
          {STEPS.map((item) => {
            const active = step === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleStepSelect(item.id)}
                className="whitespace-nowrap rounded-sm border px-1.5 py-1.5 text-center font-mono text-[9.5px] font-medium tracking-[0.06em] transition-colors duration-150 cursor-pointer sm:px-2 sm:text-[10px] sm:tracking-[0.08em]"
                style={{
                  borderColor: active ? 'var(--border-strong)' : 'var(--border-subtle)',
                  backgroundColor: active ? 'var(--gold-wash)' : 'var(--bg-canvas)',
                  color: active ? 'var(--accent-gold)' : 'var(--text-secondary)',
                }}
              >
                {item.short}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Step Viewport */}
      <div className="flex min-h-[268px] flex-1 items-center justify-center p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex w-full flex-col items-center justify-center text-center"
            >
              <div className="relative flex h-28 w-28 items-center justify-center">
                {!prefersReducedMotion ? (
                  <>
                    <motion.span
                      animate={{ scale: [0.85, 1.35], opacity: [0.55, 0] }}
                      transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border"
                      style={{ borderColor: 'var(--accent-gold)' }}
                    />
                    <motion.span
                      animate={{ scale: [0.85, 1.35], opacity: [0.55, 0] }}
                      transition={{
                        duration: 2.1,
                        delay: 0.9,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="absolute inset-2 rounded-full border"
                      style={{ borderColor: 'var(--accent-gold)' }}
                    />
                  </>
                ) : (
                  <span
                    className="absolute inset-1 rounded-full border opacity-45"
                    style={{ borderColor: 'var(--accent-gold)' }}
                  />
                )}

                <div
                  className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <Wifi className="h-5 w-5 rotate-90" style={{ color: 'var(--accent-gold)' }} />
                  <Smartphone className="mt-1 h-4 w-4" style={{ color: 'var(--text-primary)' }} />
                </div>
              </div>

              <div
                className="mt-4 rounded-sm border px-3 py-1 font-mono text-[11px] font-medium tracking-[0.1em]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                TABLE #07 · TAP PHONE
              </div>

              <p
                className="mt-2.5 max-w-xs text-xs leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                NDEF NFC tag launches the table-bound React menu directly in the mobile browser—no
                app install required.
              </p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <div
                className="rounded-md border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div
                  className="flex items-center justify-between border-b px-3.5 py-2"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.1em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    TABLE #07 · LIVE MENU
                  </span>
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Tap + / − to test
                  </span>
                </div>

                <div className="px-3.5">
                  {CAFE_MENU_ITEMS.map((item, idx) => {
                    const qty = cart[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between gap-2 py-2.5 ${
                          idx > 0 ? 'border-t' : ''
                        }`}
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="min-w-0">
                          <div
                            className="text-xs font-medium"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {item.name}
                          </div>
                          <div
                            className="font-mono text-[10px]"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {item.tag} · ₹{item.price}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-sm border cursor-pointer"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-canvas)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <Minus className="h-3 w-3" />
                          </button>

                          <span
                            className="w-5 text-center font-mono text-xs tabular-nums"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {qty}
                          </span>

                          <button
                            type="button"
                            aria-label={`Add ${item.name}`}
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-sm border cursor-pointer"
                            style={{
                              borderColor: qty > 0 ? 'var(--border-strong)' : 'var(--border-subtle)',
                              backgroundColor: qty > 0 ? 'var(--gold-wash)' : 'var(--bg-canvas)',
                              color: qty > 0 ? 'var(--accent-gold)' : 'var(--text-primary)',
                            }}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  className="flex items-center justify-between border-t px-3.5 py-2.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {totalCount} {totalCount === 1 ? 'item' : 'items'} ·{' '}
                    <span style={{ color: 'var(--accent-gold)' }}>₹{totalAmount}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStepSelect(2)}
                    className="inline-flex items-center gap-1 rounded-sm px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] cursor-pointer"
                    style={{
                      backgroundColor: 'var(--cta-primary-bg)',
                      color: 'var(--cta-primary-text)',
                    }}
                  >
                    <span>Place Order</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <div
                className="rounded-md border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0"
                      style={{ color: 'var(--accent-gold)' }}
                    />
                    <div>
                      <div
                        className="font-display text-sm font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Order #204 synced to Firestore
                      </div>
                      <div
                        className="font-mono text-[10px] uppercase tracking-[0.08em]"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        LATENCY: 0.4s · TABLE #07
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="mt-4 rounded-sm border p-3 font-mono text-[11px]"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div className="mb-1.5 flex justify-between" style={{ color: 'var(--text-muted)' }}>
                    <span>PAYLOAD SUMMARY</span>
                    <span>₹{totalAmount > 0 ? totalAmount : 125}</span>
                  </div>
                  {selectedItems.length > 0 ? (
                    selectedItems.map((item) => (
                      <div key={item.id} className="flex justify-between py-0.5">
                        <span>
                          {cart[item.id]}× {item.name}
                        </span>
                        <span>₹{item.price * (cart[item.id] ?? 0)}</span>
                      </div>
                    ))
                  ) : (
                    <div className="flex justify-between py-0.5">
                      <span>1× Filter Coffee + 1× Masala Dosa</span>
                      <span>₹125</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <div
                className="rounded-md border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex items-center gap-2">
                    <ChefHat className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
                    <span
                      className="font-mono text-xs font-medium tracking-[0.06em]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      KOT #204 · TABLE 07
                    </span>
                  </div>

                  <span
                    className="rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--gold-wash)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    STATUS: PREPARING
                  </span>
                </div>

                <div className="mt-3 space-y-1.5">
                  {(selectedItems.length > 0
                    ? selectedItems.map((item) => ({
                        id: item.id,
                        label: `${cart[item.id]}× ${item.name}`,
                      }))
                    : [
                        { id: 'fc', label: '1× Filter Coffee' },
                        { id: 'md', label: '1× Masala Dosa' },
                      ]
                  ).map((line) => (
                    <div
                      key={line.id}
                      className="flex items-center justify-between rounded-sm border px-3 py-1.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span>{line.label}</span>
                      <span style={{ color: 'var(--accent-ink)' }}>QUEUED</span>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-3 font-mono text-[10px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Live Firestore listener renders ticket automatically without manual verbal relay.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
