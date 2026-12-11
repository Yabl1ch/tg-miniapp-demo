import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Minus, Plus, ShoppingBag, Store } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  formatDays,
  formatRubles,
  type CatalogCategory,
} from '../data/studioData';
import { hapticImpact, hapticSelection } from '../utils/telegram';
import { VectorArtwork } from './VectorArtwork';

interface CatalogTabProps {
  cart: Record<string, number>;
  onUpdateQty: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
}

export function CatalogTab({ cart, onUpdateQty, onOpenCart }: CatalogTabProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('Все');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Все') return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totalCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const totalSum = useMemo(() => {
    return CATALOG_ITEMS.reduce((sum, item) => sum + (cart[item.id] ?? 0) * item.price, 0);
  }, [cart]);

  return (
    <div className="space-y-5 pb-40">
      {/* Header banner */}
      <motion.section
        initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card rounded-3xl p-5"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-300 mb-2.5">
          <Store className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Пример магазина в Telegram</span>
        </div>
        <h1 className="text-[21px] leading-tight font-bold tracking-tight text-slate-50">
          Демо-витрина и корзина
        </h1>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-400">
          Попробуйте фильтры, добавьте пару позиций и откройте корзину. Такой же удобный каталог можно собрать под ваши товары или услуги.
        </p>
      </motion.section>

      {/* Category filter rail with sliding pill */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 px-0.5"
        role="tablist"
        aria-label="Категории демо-каталога"
      >
        {CATALOG_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                hapticSelection();
                setActiveCategory(category);
              }}
              className="relative shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer transition-colors"
            >
              {active && (
                <motion.div
                  layoutId="catalog-category-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-sky-400/20 border border-sky-400/45"
                />
              )}
              <span className={`relative z-10 ${active ? 'text-sky-200' : 'text-slate-400'}`}>
                {category}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 gap-3.5">
        {filteredItems.map((item, idx) => {
          const qty = cart[item.id] ?? 0;
          return (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, filter: 'blur(8px)', y: 14 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{
                delay: idx * 0.045,
                duration: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-card rounded-3xl p-3.5 flex flex-col gap-3"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/8 bg-slate-950/60">
                <VectorArtwork variant={item.artwork} className="w-full aspect-[280/132] block" />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/12 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
                  {item.badge}
                </span>
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-300 mono-num">
                  <Clock className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                  {formatDays(item.deliveryDays)}
                </span>
              </div>

              <div className="px-1">
                <h2 className="text-[15.5px] font-bold text-slate-100 leading-snug">
                  {item.title}
                </h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1 px-1">
                <div>
                  <span className="block text-[11px] text-slate-500">Ориентир</span>
                  <span className="text-[17px] font-bold mono-num text-slate-50">
                    {formatRubles(item.price)}
                  </span>
                </div>

                {qty === 0 ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      hapticImpact('medium');
                      onUpdateQty(item.id, 1);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-400/18 border border-sky-400/40 px-4 py-2.5 text-[13px] font-semibold text-sky-200 cursor-pointer hover:bg-sky-400/25 transition-colors"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>В корзину</span>
                  </motion.button>
                ) : (
                  <div className="inline-flex items-center gap-1 rounded-xl bg-emerald-400/15 border border-emerald-400/40 p-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      aria-label={`Уменьшить количество ${item.title}`}
                      onClick={() => {
                        hapticImpact('light');
                        onUpdateQty(item.id, -1);
                      }}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-emerald-200 hover:bg-emerald-400/20 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                    <span className="min-w-7 text-center text-[14px] font-bold mono-num text-white">
                      {qty}
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      aria-label={`Увеличить количество ${item.title}`}
                      onClick={() => {
                        hapticImpact('light');
                        onUpdateQty(item.id, 1);
                      }}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-emerald-200 hover:bg-emerald-400/20 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Floating Cart Banner when items exist */}
      {totalCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="fixed left-1/2 -translate-x-1/2 bottom-[calc(5.6rem+env(safe-area-inset-bottom,0px))] w-[calc(100%-2rem)] max-w-[398px] z-30"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              hapticImpact('medium');
              onOpenCart();
            }}
            className="w-full primary-cta rounded-2xl px-4 py-3.5 flex items-center justify-between text-slate-950 font-bold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 text-[14px]">
              <span className="w-7 h-7 rounded-lg bg-slate-950/15 flex items-center justify-center mono-num text-[13px]">
                {totalCount}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                Открыть корзину
              </span>
            </span>
            <span className="text-[15px] mono-num">{formatRubles(totalSum)}</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
