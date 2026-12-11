import { useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Send,
  ShoppingBag,
  SlidersHorizontal,
  Store,
} from 'lucide-react';
import { AnimatedNumber } from './components/AnimatedNumber';
import { BuilderTab } from './components/BuilderTab';
import { CartSheet } from './components/CartSheet';
import { CatalogTab } from './components/CatalogTab';
import { PortfolioTab } from './components/PortfolioTab';
import { SuccessModal, type SubmissionSummary } from './components/SuccessModal';
import {
  CATALOG_ITEMS,
  PROJECT_MODULES,
  PROJECT_TYPES,
  URGENCY_OPTIONS,
  formatDays,
  formatRubles,
  type ProjectTypeId,
  type TabId,
  type UrgencyId,
} from './data/studioData';
import {
  hapticImpact,
  hapticSelection,
  initTelegramWebApp,
  sendPayloadToBot,
  type TelegramEnvironment,
} from './utils/telegram';

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'builder', label: 'Конструктор' },
  { id: 'catalog', label: 'Демо-каталог' },
  { id: 'portfolio', label: 'Портфолио' },
];

function StudioMark() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="studio-mark-grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="11" fill="#0F1727" stroke="rgba(56,189,248,0.42)" />
      <path
        d="M11.5 11.5L18 19.2L24.5 11.5"
        stroke="url(#studio-mark-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 19.2V25.5"
        stroke="url(#studio-mark-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="25.5" cy="24.5" r="2.2" fill="#34D399" />
    </svg>
  );
}

export function App() {
  const [tgEnv, setTgEnv] = useState<TelegramEnvironment>({
    isTelegram: false,
    canSendData: false,
    userName: null,
    platform: 'browser',
  });

  const [activeTab, setActiveTab] = useState<TabId>('builder');

  // Constructor state
  const [selectedType, setSelectedType] = useState<ProjectTypeId>('tg-miniapp');
  const [selectedModules, setSelectedModules] = useState<string[]>(['leads', 'catalog']);
  const [urgency, setUrgency] = useState<UrgencyId>('standard');
  const [comment, setComment] = useState<string>('');

  // Catalog cart state
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  // Submission confirmation state
  const [submission, setSubmission] = useState<SubmissionSummary | null>(null);

  // Init Telegram WebApp
  useEffect(() => {
    const env = initTelegramWebApp();
    setTgEnv(env);
  }, []);

  // Init Lenis smooth inertial scrolling (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Scroll smoothly to top when switching tabs
  const handleTabChange = (nextTab: TabId) => {
    if (nextTab === activeTab) return;
    hapticSelection();
    setActiveTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Live builder estimate
  const builderEstimate = useMemo(() => {
    const typeObj = PROJECT_TYPES.find((t) => t.id === selectedType) ?? PROJECT_TYPES[0];
    const moduleObjs = PROJECT_MODULES.filter((m) => selectedModules.includes(m.id));
    const urgencyObj = URGENCY_OPTIONS.find((u) => u.id === urgency) ?? URGENCY_OPTIONS[0];

    const rawPrice =
      typeObj.basePrice + moduleObjs.reduce((sum, mod) => sum + mod.price, 0);
    const totalPrice = Math.round((rawPrice * urgencyObj.priceMultiplier) / 50) * 50;

    const rawDays =
      typeObj.baseDays + moduleObjs.reduce((sum, mod) => sum + mod.days, 0);
    const totalDays = Math.max(1, Math.ceil(rawDays * urgencyObj.daysMultiplier));

    return {
      typeObj,
      moduleObjs,
      urgencyObj,
      totalPrice,
      totalDays,
    };
  }, [selectedType, selectedModules, urgency]);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const handleToggleModule = (moduleId: string) => {
    setSelectedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleUpdateCartQty = (itemId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const { [itemId]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleSubmitCalculation = () => {
    hapticImpact('medium');
    const { typeObj, moduleObjs, urgencyObj, totalPrice, totalDays } = builderEstimate;
    const trimmedNote = comment.trim();

    const payload = {
      source: 'yabl1ch_miniapp_demo',
      type: 'calculator',
      project_type: typeObj.title,
      modules: moduleObjs.map((m) => m.title),
      urgency: urgencyObj.title,
      total_price: totalPrice,
      days: totalDays,
      note: trimmedNote,
      created_at: new Date().toISOString(),
    };

    const result = sendPayloadToBot(payload);

    const lines: string[] = [
      `Проект: ${typeObj.title}`,
      `Модули: ${
        moduleObjs.length > 0 ? moduleObjs.map((m) => m.title).join(', ') : 'Базовая комплектация'
      }`,
      `Темп: ${urgencyObj.title}`,
    ];

    setSubmission({
      kind: 'calculator',
      title: 'Расчёт из конструктора',
      lines,
      totalPrice,
      days: totalDays,
      note: trimmedNote || undefined,
      sentToTelegram: result.sentToTelegram,
    });
  };

  const handleCheckoutCart = () => {
    const items = CATALOG_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
      id: item.id,
      title: item.title,
      qty: cart[item.id] ?? 0,
      price: item.price,
    }));

    if (items.length === 0) return;

    const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const maxDays = Math.max(
      ...items.map(
        (entry) => CATALOG_ITEMS.find((c) => c.id === entry.id)?.deliveryDays ?? 2
      )
    );

    const payload = {
      source: 'yabl1ch_miniapp_demo',
      type: 'order',
      items,
      total_price: totalPrice,
      days: maxDays,
      created_at: new Date().toISOString(),
    };

    const result = sendPayloadToBot(payload);
    setCartOpen(false);
    setCart({});

    setSubmission({
      kind: 'order',
      title: 'Демо-заказ из каталога',
      lines: items.map((item) => `${item.title} × ${item.qty} (${formatRubles(item.price * item.qty)})`),
      totalPrice,
      days: maxDays,
      sentToTelegram: result.sentToTelegram,
    });
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center">
      {/* Main mobile-first app shell */}
      <div className="w-full max-w-[430px] min-h-[100dvh] flex flex-col relative">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 safe-top px-4 pb-3 bg-[#090C12]/80 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <StudioMark />
              <div className="min-w-0">
                <div className="text-[14.5px] font-bold tracking-tight text-slate-50 leading-tight">
                  Yabl1ch Studio
                </div>
                <div className="text-[11.5px] text-slate-400 leading-tight mt-0.5">
                  {tgEnv.userName
                    ? `Привет, ${tgEnv.userName}`
                    : 'Конструктор бота и Mini App'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 border border-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    tgEnv.isTelegram ? 'bg-emerald-400' : 'bg-sky-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{tgEnv.isTelegram ? 'Telegram' : 'Демо'}</span>
              </span>

              {cartCount > 0 && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  aria-label="Открыть корзину"
                  onClick={() => {
                    hapticImpact('light');
                    setCartOpen(true);
                  }}
                  className="relative w-9 h-9 rounded-xl bg-sky-400/18 border border-sky-400/40 flex items-center justify-center text-sky-200 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-bold mono-num flex items-center justify-center">
                    {cartCount}
                  </span>
                </motion.button>
              )}
            </div>
          </div>
        </header>

        {/* Active Tab Viewport */}
        <main className="flex-1 px-4 pt-4">
          <AnimatePresence mode="wait">
            {activeTab === 'builder' && (
              <motion.div
                key="builder"
                initial={{ opacity: 0, filter: 'blur(6px)', y: 8 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(4px)', y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <BuilderTab
                  selectedType={selectedType}
                  onSelectType={setSelectedType}
                  selectedModules={selectedModules}
                  onToggleModule={handleToggleModule}
                  urgency={urgency}
                  onSelectUrgency={setUrgency}
                  comment={comment}
                  onChangeComment={setComment}
                />
              </motion.div>
            )}

            {activeTab === 'catalog' && (
              <motion.div
                key="catalog"
                initial={{ opacity: 0, filter: 'blur(6px)', y: 8 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(4px)', y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <CatalogTab
                  cart={cart}
                  onUpdateQty={handleUpdateCartQty}
                  onOpenCart={() => setCartOpen(true)}
                />
              </motion.div>
            )}

            {activeTab === 'portfolio' && (
              <motion.div
                key="portfolio"
                initial={{ opacity: 0, filter: 'blur(6px)', y: 8 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(4px)', y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <PortfolioTab />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Subtle bottom scrim so floating bar & nav never clash with scrolling cards */}
        <div
          className="pointer-events-none fixed left-1/2 -translate-x-1/2 bottom-0 w-full max-w-[430px] h-44 bg-gradient-to-t from-[#090C12] via-[#090C12]/85 to-transparent z-20"
          aria-hidden="true"
        />

        {/* Floating Constructor CTA Bar */}
        <AnimatePresence>
          {activeTab === 'builder' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-1/2 -translate-x-1/2 bottom-[calc(5.65rem+env(safe-area-inset-bottom,0px))] w-[calc(100%-2rem)] max-w-[398px] z-30"
            >
              <div className="glass-dock rounded-[22px] p-2.5 flex items-center justify-between gap-2.5">
                <div className="pl-2 min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedNumber
                      value={builderEstimate.totalPrice}
                      formatter={formatRubles}
                      className="text-[17px] font-bold mono-num text-slate-50 leading-none whitespace-nowrap"
                    />
                  </div>
                  <div className="text-[11px] text-slate-400 mono-num mt-1 whitespace-nowrap">
                    срок:{' '}
                    <AnimatedNumber
                      value={builderEstimate.totalDays}
                      formatter={formatDays}
                      className="text-emerald-300 font-semibold"
                    />
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSubmitCalculation}
                  className="primary-cta rounded-2xl px-3.5 py-3 flex items-center gap-1.5 text-[12.5px] font-bold text-slate-950 shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Отправить расчёт в бот</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Glass Navigation Bar */}
        <nav
          aria-label="Основная навигация"
          className="fixed left-1/2 -translate-x-1/2 bottom-0 w-full max-w-[430px] px-4 safe-bottom pt-2 z-40 pointer-events-none"
        >
          <div className="glass-dock rounded-[24px] p-1.5 grid grid-cols-3 gap-1 pointer-events-auto">
            {NAV_ITEMS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className="relative rounded-[18px] py-2.5 px-2 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  {active && (
                    <motion.div
                      layoutId="bottom-nav-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-[18px] bg-gradient-to-b from-sky-400/22 to-emerald-400/12 border border-sky-400/35"
                    />
                  )}

                  <span
                    className={`relative z-10 flex items-center justify-center ${
                      active ? 'text-sky-300' : 'text-slate-400'
                    }`}
                  >
                    {tab.id === 'builder' && <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />}
                    {tab.id === 'catalog' && (
                      <span className="relative">
                        <Store className="w-4 h-4" aria-hidden="true" />
                        {cartCount > 0 && (
                          <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-emerald-400 text-slate-950 text-[9.5px] font-bold mono-num flex items-center justify-center">
                            {cartCount}
                          </span>
                        )}
                      </span>
                    )}
                    {tab.id === 'portfolio' && <Briefcase className="w-4 h-4" aria-hidden="true" />}
                  </span>

                  <span
                    className={`relative z-10 text-[11px] font-semibold leading-none ${
                      active ? 'text-slate-50' : 'text-slate-400'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Interactive Modals */}
      <CartSheet
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateCartQty}
        onClearCart={() => setCart({})}
        onCheckout={handleCheckoutCart}
      />

      <SuccessModal summary={submission} onClose={() => setSubmission(null)} />
    </div>
  );
}

export default App;
