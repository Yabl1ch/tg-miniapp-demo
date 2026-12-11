import { useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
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
  AVATAR_IMAGE,
  CATALOG_ITEMS,
  PORTFOLIO_PROJECTS,
  PROJECT_MODULES,
  PROJECT_TYPES,
  STUDIO_LINKS,
  URGENCY_OPTIONS,
  buildCalculatorShareText,
  buildOrderShareText,
  formatDaysShort,
  formatRubles,
  type ProjectTypeId,
  type TabId,
  type UrgencyId,
} from './data/studioData';
import {
  hapticImpact,
  hapticSelection,
  initTelegramWebApp,
  type TelegramEnvironment,
} from './utils/telegram';

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'builder', label: 'Конструктор' },
  { id: 'catalog', label: 'Демо-каталог' },
  { id: 'portfolio', label: 'Портфолио' },
];

export function App() {
  const [tgEnv, setTgEnv] = useState<TelegramEnvironment>({
    isTelegram: false,
    canSendViaBot: false,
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

  // Preload lightweight WebP portfolio images during browser idle time
  useEffect(() => {
    const preload = () => {
      for (const project of PORTFOLIO_PROJECTS) {
        const img = new Image();
        img.decoding = 'async';
        img.src = project.image;
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(preload, { timeout: 600 });
      return () => {
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(preload, 200);
    return () => window.clearTimeout(timerId);
  }, []);

  // Enable Lenis smooth scroll ONLY on fine-pointer desktop (keep native 120Hz touch scroll on phones)
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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

  const handleTabChange = (nextTab: TabId) => {
    if (nextTab === activeTab) return;
    hapticSelection();
    setActiveTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'auto' });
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
    const moduleNames = moduleObjs.map((m) => m.title);

    const rawPayload = {
      source: 'yabl1ch_miniapp_demo',
      type: 'calculator',
      project_type_id: typeObj.id,
      project_type: typeObj.title,
      modules: moduleNames,
      urgency: urgencyObj.title,
      total_price: totalPrice,
      days: totalDays,
      note: trimmedNote,
      created_at: new Date().toISOString(),
    };

    const shareText = buildCalculatorShareText({
      projectType: typeObj.title,
      modules: moduleNames,
      urgency: urgencyObj.title,
      totalPrice,
      days: totalDays,
      note: trimmedNote || undefined,
    });

    const lines: string[] = [
      `Проект: ${typeObj.title}`,
      `Модули: ${moduleNames.length > 0 ? moduleNames.join(', ') : 'Базовая комплектация'}`,
      `Темп: ${urgencyObj.title}`,
    ];

    setSubmission({
      kind: 'calculator',
      title: 'Расчёт из конструктора',
      lines,
      totalPrice,
      days: totalDays,
      note: trimmedNote || undefined,
      shareText,
      kworkUrl: typeObj.kworkUrl,
      rawPayload,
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

    const rawPayload = {
      source: 'yabl1ch_miniapp_demo',
      type: 'order',
      items,
      total_price: totalPrice,
      days: maxDays,
      created_at: new Date().toISOString(),
    };

    const shareText = buildOrderShareText({
      items,
      totalPrice,
      days: maxDays,
    });

    setCartOpen(false);

    setSubmission({
      kind: 'order',
      title: 'Заказ из каталога',
      lines: items.map((item) => `${item.title} × ${item.qty} (${formatRubles(item.price * item.qty)})`),
      totalPrice,
      days: maxDays,
      shareText,
      kworkUrl: STUDIO_LINKS.kwork,
      rawPayload,
    });
  };

  return (
    <div className="ds-canvas app-hydrate-fade w-full flex flex-col items-center">
      {/* Main mobile-first Bento shell */}
      <div className="w-full max-w-[430px] min-h-[100dvh] flex flex-col relative">
        {/* Flush Sticky Header — zero top gap, opaque dark emerald backdrop */}
        <header className="sticky top-0 z-30 w-full bg-[#06100C]/94 backdrop-blur-xl border-b border-[#4ADE80]/12 px-4 pt-[max(0.625rem,env(safe-area-inset-top,0px))] pb-2.5">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={AVATAR_IMAGE}
                alt="Yabl1ch"
                width={38}
                height={38}
                decoding="async"
                className="w-[38px] h-[38px] rounded-full object-cover shrink-0 border-[1.5px] border-[#4ADE80]/45 shadow-[0_0_14px_rgba(74,222,128,0.2)]"
              />
              <div className="min-w-0">
                <div
                  className="text-[13px] font-semibold tracking-[-0.02em] text-[#ECFDF5] leading-tight truncate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Yabl1ch Studio
                </div>
                <div className="text-[11px] text-[#78B898] leading-tight mt-0.5 truncate">
                  {tgEnv.userName
                    ? `Привет, ${tgEnv.userName}`
                    : 'Конструктор бота и Mini App'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1D15] border border-[#86EFAC]/20 px-2.5 py-1 text-[10.5px] font-medium text-[#B7E4CE] mono-num">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]"
                  aria-hidden="true"
                />
                <span>{tgEnv.isTelegram ? 'TG' : 'Демо'}</span>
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
                  className="relative w-9 h-9 rounded-[12px] bg-[#4ADE80]/16 border border-[#4ADE80]/45 flex items-center justify-center text-[#ECFDF5] cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#4ADE80] text-[#052014] text-[10px] font-bold mono-num flex items-center justify-center">
                    {cartCount}
                  </span>
                </motion.button>
              )}
            </div>
          </div>
        </header>

        {/* Active Tab Viewport — all tabs kept mounted for instant <50ms switching */}
        <main className="flex-1 px-4 pt-3.5">
          <div className={activeTab === 'builder' ? 'tab-panel-enter' : 'hidden'}>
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
          </div>

          <div className={activeTab === 'catalog' ? 'tab-panel-enter' : 'hidden'}>
            <CatalogTab
              cart={cart}
              onUpdateQty={handleUpdateCartQty}
              onOpenCart={() => setCartOpen(true)}
            />
          </div>

          <div className={activeTab === 'portfolio' ? 'tab-panel-enter' : 'hidden'}>
            <PortfolioTab />
          </div>
        </main>

        {/* Subtle bottom scrim so floating bar & nav stay crisp over scrolling cards */}
        <div
          className="pointer-events-none fixed left-1/2 -translate-x-1/2 bottom-0 w-full max-w-[430px] h-44 bg-gradient-to-t from-[#06100C] via-[#06100C]/88 to-transparent z-20"
          aria-hidden="true"
        />

        {/* Floating Constructor CTA Bar — narrow-screen safe down to 320px */}
        {activeTab === 'builder' && (
          <div className="fixed left-1/2 -translate-x-1/2 bottom-[calc(5.6rem+env(safe-area-inset-bottom,0px))] w-[calc(100%-1.5rem)] max-w-[398px] z-30">
            <div
              data-testid="builder-cta-bar"
              className="glass-dock rounded-[20px] p-2 flex items-center justify-between gap-2.5"
            >
              <div data-testid="builder-price-block" className="shrink-0 min-w-0 pl-1.5">
                <div className="leading-none">
                  <AnimatedNumber
                    value={builderEstimate.totalPrice}
                    formatter={formatRubles}
                    className="text-[16px] sm:text-[18px] font-bold mono-num text-[#ECFDF5] leading-none whitespace-nowrap"
                  />
                </div>
                <div className="text-[11px] sm:text-[12px] text-[#78B898] mono-num mt-1 whitespace-nowrap">
                  срок:{' '}
                  <AnimatedNumber
                    value={builderEstimate.totalDays}
                    formatter={formatDaysShort}
                    className="text-[#4ADE80] font-semibold"
                  />
                </div>
              </div>

              <motion.button
                type="button"
                data-testid="builder-submit-btn"
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmitCalculation}
                className="primary-cta rounded-[15px] px-3.5 py-2.5 flex items-center justify-center gap-1.5 text-[13px] font-bold shrink-0 whitespace-nowrap cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Отправить расчёт</span>
              </motion.button>
            </div>
          </div>
        )}

        {/* Bottom Organic Glass Navigation Dock */}
        <nav
          aria-label="Основная навигация"
          className="fixed left-1/2 -translate-x-1/2 bottom-0 w-full max-w-[430px] px-3 safe-bottom pt-2 z-40 pointer-events-none"
        >
          <div className="glass-dock rounded-[22px] p-1.5 grid grid-cols-3 gap-1 pointer-events-auto">
            {NAV_ITEMS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className="relative rounded-[16px] py-2.5 px-1.5 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  {active && (
                    <motion.div
                      layoutId="bottom-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[16px] bg-gradient-to-b from-[#4ADE80]/22 to-[#22C55E]/10 border border-[#4ADE80]/45 shadow-[0_0_20px_rgba(74,222,128,0.16)]"
                    />
                  )}

                  <span
                    className={`relative z-10 flex items-center justify-center ${
                      active
                        ? 'text-[#4ADE80] drop-shadow-[0_0_8px_rgba(74,222,128,0.45)]'
                        : 'text-[#78B898]'
                    }`}
                  >
                    {tab.id === 'builder' && <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />}
                    {tab.id === 'catalog' && (
                      <span className="relative">
                        <Store className="w-4 h-4" aria-hidden="true" />
                        {cartCount > 0 && (
                          <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#4ADE80] text-[#052014] text-[9.5px] font-bold mono-num flex items-center justify-center">
                            {cartCount}
                          </span>
                        )}
                      </span>
                    )}
                    {tab.id === 'portfolio' && <Briefcase className="w-4 h-4" aria-hidden="true" />}
                  </span>

                  <span
                    className={`relative z-10 text-[11px] font-semibold leading-none whitespace-nowrap ${
                      active ? 'text-[#ECFDF5]' : 'text-[#78B898]'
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

      <SuccessModal
        summary={submission}
        canSendViaBot={tgEnv.canSendViaBot}
        onClose={() => setSubmission(null)}
        onOrderDispatched={() => {
          if (submission?.kind === 'order') {
            setCart({});
          }
        }}
      />
    </div>
  );
}

export default App;
