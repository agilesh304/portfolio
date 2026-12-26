import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChefHat,
  Pause,
  Play,
  Plus,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { CAFE_MENU_ITEMS } from '../data/projects';

const SAMPLE_ORDER = ['filter-coffee', 'masala-dosa'];

const STEPS = [
  { id: 0, short: '01 TAP', label: '01 · Tap NFC' },
  { id: 1, short: '02 ORDER', label: '02 · Menu and Order' },
  { id: 2, short: '03 SAVED', label: '03 · Order Saved' },
  { id: 3, short: '04 COOK', label: '04 · Kitchen Display' },
];

export function NfcFlowWidget() {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [table, setTable] = useState('7');
  const [picked, setPicked] = useState<string[]>(SAMPLE_ORDER);

  useEffect(() => {
    if (!autoPlay) {
      return;
    }
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % STEPS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const toggleItem = (id: string) => {
    setPicked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const selectedItems = useMemo(
    () => CAFE_MENU_ITEMS.filter((item) => picked.includes(item.id)),
    [picked],
  );
  const totalAmount = selectedItems.reduce((sum, item) => sum + item.price, 0);
  const averageTime = selectedItems.length
    ? Math.round(selectedItems.reduce((sum, item) => sum + item.minutes, 0) / selectedItems.length)
    : 0;
  const canOrder = table !== '' && selectedItems.length > 0;

  // The stepper can jump past the menu, so the later steps always have an order to show.
  const orderedItems = canOrder
    ? selectedItems
    : CAFE_MENU_ITEMS.filter((item) => SAMPLE_ORDER.includes(item.id));
  const orderTotal = orderedItems.reduce((sum, item) => sum + item.price, 0);
  const orderTable = canOrder ? table : '7';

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
            className="font-mono text-[10px] font-medium tracking-[0.06em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Sample order
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer"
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
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer"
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
                TAP PHONE ON TAG
              </div>

              <p
                className="mt-2.5 max-w-xs text-xs leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                The tag holds the menu&rsquo;s web link, so the phone opens it in the browser. No app
                to install.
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
                  <label
                    htmlFor="nfc-table"
                    className="font-mono text-[10px] uppercase tracking-[0.1em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    Table number
                  </label>
                  <input
                    id="nfc-table"
                    type="text"
                    inputMode="numeric"
                    maxLength={2}
                    autoComplete="off"
                    value={table}
                    onChange={(event) => setTable(event.target.value.replace(/\D/g, ''))}
                    className="w-14 rounded-sm border px-2 py-1 text-center font-mono text-base tabular-nums sm:text-xs"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div className="px-3.5">
                  {CAFE_MENU_ITEMS.map((item, idx) => {
                    const added = picked.includes(item.id);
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
                            ₹{item.price} · {item.minutes} min
                          </div>
                        </div>

                        <button
                          type="button"
                          aria-pressed={added}
                          aria-label={`Add ${item.name}`}
                          onClick={() => toggleItem(item.id)}
                          className="inline-flex h-7 w-[4.75rem] shrink-0 items-center justify-center gap-1 rounded-sm border font-mono text-[10px] cursor-pointer"
                          style={{
                            borderColor: added ? 'var(--border-strong)' : 'var(--border-subtle)',
                            backgroundColor: added ? 'var(--gold-wash)' : 'var(--bg-canvas)',
                            color: added ? 'var(--accent-gold)' : 'var(--text-primary)',
                          }}
                        >
                          {added ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                          <span>{added ? 'Added' : 'Add'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div
                  className="flex items-center justify-between border-t px-3.5 py-2.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    <span style={{ color: 'var(--accent-gold)' }}>₹{totalAmount}</span>
                    {averageTime > 0 && ` · avg. ${averageTime} min`}
                  </div>

                  <button
                    type="button"
                    disabled={!canOrder}
                    onClick={() => handleStepSelect(2)}
                    className="inline-flex items-center gap-1 rounded-sm px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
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
                        Order saved to Firestore
                      </div>
                      <div
                        className="font-mono text-[10px] uppercase tracking-[0.08em]"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        SAMPLE ORDER · TABLE {orderTable}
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
                    <span>BILL</span>
                    <span>₹{orderTotal}</span>
                  </div>
                  {orderedItems.map((item) => (
                    <div key={item.id} className="flex justify-between py-0.5">
                      <span>{item.name}</span>
                      <span>₹{item.price}</span>
                    </div>
                  ))}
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
                      TABLE {orderTable}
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
                    PENDING
                  </span>
                </div>

                <div className="mt-3 space-y-1.5">
                  {orderedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-sm border px-3 py-1.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span>{item.name}</span>
                      <span style={{ color: 'var(--text-muted)' }}>₹{item.price}</span>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-3 font-mono text-[10px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Staff move it to Cooking, then Ready to Serve. The customer&rsquo;s page shows the same status.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
