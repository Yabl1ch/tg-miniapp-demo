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
      {/* Header Bento Banner */}
      <motion.section
        initial={{ opacity: 0, filter: 'blur(8px)', y: 14, scale: 0.985 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card rounded-[26px] p-5 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#4ADE80]/14 blur-3xl"
          aria-hidden="true"
        />
        <div className="inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/12 px-3 py-1 hud-label text-[#86EFAC] mb-2.5">
          <Store className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
          <span>Пример магазина в Telegram</span>
        </div>
        <h1 className="text-[19px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#ECFDF5]">
          Демо-витрина и корзина
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#B7E4CE]">
          Попробуйте фильтры, добавьте пару позиций и откройте корзину. Такой же удобный каталог можно собрать под ваши товары или услуги.
        </p>
      </motion.section>

      {/* Category filter rail with sliding emerald pill */}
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
              className="relative shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold cursor-pointer transition-colors"
            >
              {active && (
                <motion.div
                  layoutId="catalog-category-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#4ADE80]/20 border border-[#4ADE80]/50 shadow-[0_0_18px_rgba(74,222,128,0.16)]"
                />
              )}
              <span className={`relative z-10 ${active ? 'text-[#ECFDF5]' : 'text-[#78B898]'}`}>
                {category}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product Bento Cards */}
      <div className="grid grid-cols-1 gap-3.5">
        {filteredItems.map((item, idx) => {
          const qty = cart[item.id] ?? 0;
          return (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, filter: 'blur(8px)', y: 16, scale: 0.985 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
              transition={{
                delay: idx * 0.045,
                duration: 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-card rounded-[24px] p-3.5 flex flex-col gap-3 overflow-hidden"
            >
              <span className="ds-card-sweep-bar" aria-hidden="true" />
              <div className="relative rounded-[16px] overflow-hidden border border-[#86EFAC]/16 bg-[#050D0A]">
                <VectorArtwork variant={item.artwork} className="w-full aspect-[280/132] block" />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-[#06100C]/85 backdrop-blur-md border border-[#4ADE80]/30 px-2.5 py-1 text-[10.5px] font-semibold text-[#86EFAC]">
                  {item.badge}
                </span>
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#06100C]/85 backdrop-blur-md border border-[#86EFAC]/16 px-2.5 py-1 text-[10.5px] font-medium text-[#B7E4CE] mono-num">
                  <Clock className="w-3 h-3 text-[#4ADE80]" aria-hidden="true" />
                  {formatDays(item.deliveryDays)}
                </span>
              </div>

              <div className="px-1">
                <h2 className="text-[14.5px] font-semibold text-[#ECFDF5] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#78B898]">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1 px-1">
                <div>
                  <span className="block text-[10.5px] uppercase tracking-wider font-mono text-[#78B898]">
                    Ориентир
                  </span>
                  <span className="text-[17px] font-bold mono-num text-[#ECFDF5]">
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
                    className="inline-flex items-center gap-2 rounded-[14px] bg-[#4ADE80]/16 border border-[#4ADE80]/45 px-4 py-2.5 text-[13px] font-semibold text-[#ECFDF5] cursor-pointer hover:bg-[#4ADE80]/24 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>В корзину</span>
                  </motion.button>
                ) : (
                  <div className="inline-flex items-center gap-1 rounded-[14px] bg-[#4ADE80]/16 border border-[#4ADE80]/50 p-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      aria-label={`Уменьшить количество ${item.title}`}
                      onClick={() => {
                        hapticImpact('light');
                        onUpdateQty(item.id, -1);
                      }}
                      className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[#86EFAC] hover:bg-[#4ADE80]/20 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </motion.button>
                    <span className="min-w-7 text-center text-[14px] font-bold mono-num text-[#ECFDF5]">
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
                      className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[#86EFAC] hover:bg-[#4ADE80]/20 cursor-pointer"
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
            className="w-full primary-cta rounded-[20px] px-4 py-3.5 flex items-center justify-between font-bold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 text-[14px]">
              <span className="w-7 h-7 rounded-[10px] bg-[#052014]/15 flex items-center justify-center mono-num text-[13px]">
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
