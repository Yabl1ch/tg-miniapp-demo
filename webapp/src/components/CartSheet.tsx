import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Send, ShoppingBag, Trash2, X } from 'lucide-react';
import { CATALOG_ITEMS, formatRubles } from '../data/studioData';
import { hapticImpact } from '../utils/telegram';
import { AnimatedNumber } from './AnimatedNumber';

interface CartSheetProps {
  open: boolean;
  onClose: () => void;
  cart: Record<string, number>;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export function CartSheet({
  open,
  onClose,
  cart,
  onUpdateQty,
  onClearCart,
  onCheckout,
}: CartSheetProps) {
  const cartItems = CATALOG_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
    ...item,
    qty: cart[item.id] ?? 0,
  }));

  const totalSum = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Корзина демо-каталога"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            style={{ overscrollBehavior: 'contain' }}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="relative z-10 w-full max-w-[430px] glass-sheet rounded-t-[28px] px-5 pt-3 safe-bottom max-h-[82dvh] flex flex-col"
          >
            {/* Drag handle visual */}
            <div className="w-10 h-1 rounded-full bg-slate-600/70 mx-auto mb-3.5" aria-hidden="true" />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/8">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-400/15 border border-sky-400/35 flex items-center justify-center text-sky-300">
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-slate-50 leading-tight">
                    Корзина заказа
                  </h2>
                  <p className="text-[12px] text-slate-400">Демо-режим магазина</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {cartItems.length > 0 && (
                  <button
                    type="button"
                    aria-label="Очистить корзину"
                    onClick={() => {
                      hapticImpact('light');
                      onClearCart();
                    }}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-300 hover:bg-white/5 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Закрыть корзину"
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-300 bg-white/6 hover:bg-white/10 cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="py-4 space-y-2.5 overflow-y-auto flex-1">
              {cartItems.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-[14.5px] font-semibold text-slate-200">Корзина пока пуста</p>
                  <p className="text-[12.5px] text-slate-400">
                    Добавьте нужные позиции из каталога, чтобы проверить оформление заказа.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-900/75 border border-white/8 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-semibold text-slate-100 leading-snug">
                        {item.title}
                      </div>
                      <div className="text-[12.5px] mono-num text-sky-300 mt-0.5">
                        {formatRubles(item.price)} × {item.qty}
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-xl bg-slate-800/90 border border-white/10 p-1 shrink-0">
                      <button
                        type="button"
                        aria-label={`Уменьшить ${item.title}`}
                        onClick={() => {
                          hapticImpact('light');
                          onUpdateQty(item.id, -1);
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:bg-white/10 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-6 text-center text-[13px] font-bold mono-num text-white">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Увеличить ${item.title}`}
                        onClick={() => {
                          hapticImpact('light');
                          onUpdateQty(item.id, 1);
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:bg-white/10 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="pt-3 pb-2 border-t border-white/8 space-y-3">
                <div className="flex items-baseline justify-between px-1">
                  <span className="text-[13.5px] text-slate-400">Итого по демо-заказу</span>
                  <AnimatedNumber
                    value={totalSum}
                    formatter={formatRubles}
                    className="text-[20px] font-bold mono-num text-slate-50"
                  />
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onCheckout}
                  className="w-full primary-cta rounded-2xl py-3.5 px-4 flex items-center justify-center gap-2 text-[14.5px] font-bold text-slate-950 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Оформить демо-заказ</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
