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
            className="fixed inset-0 bg-[#030A07]/75 backdrop-blur-sm"
            style={{ overscrollBehavior: 'contain' }}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full max-w-[430px] glass-sheet rounded-t-[28px] px-5 pt-3 safe-bottom max-h-[82dvh] flex flex-col"
          >
            {/* Drag handle visual */}
            <div className="w-10 h-1 rounded-full bg-[#86EFAC]/30 mx-auto mb-3.5" aria-hidden="true" />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#86EFAC]/12">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[12px] bg-[#4ADE80]/15 border border-[#4ADE80]/40 flex items-center justify-center text-[#4ADE80]">
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-[#ECFDF5] leading-tight">
                    Корзина заказа
                  </h2>
                  <p className="text-[12px] text-[#78B898]">Демо-режим магазина</p>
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
                    className="w-9 h-9 rounded-[12px] flex items-center justify-center text-[#78B898] hover:text-rose-300 hover:bg-[#4ADE80]/10 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Закрыть корзину"
                  onClick={onClose}
                  className="w-9 h-9 rounded-[12px] flex items-center justify-center text-[#B7E4CE] bg-[#4ADE80]/10 hover:bg-[#4ADE80]/18 cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="py-4 space-y-2.5 overflow-y-auto flex-1">
              {cartItems.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-[14.5px] font-semibold text-[#ECFDF5]">Корзина пока пуста</p>
                  <p className="text-[12.5px] text-[#78B898]">
                    Добавьте нужные позиции из каталога, чтобы проверить оформление заказа.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[18px] bg-[#0B1C14]/85 border border-[#86EFAC]/15 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-semibold text-[#ECFDF5] leading-snug">
                        {item.title}
                      </div>
                      <div className="text-[12.5px] mono-num text-[#4ADE80] mt-0.5">
                        {formatRubles(item.price)} × {item.qty}
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-[12px] bg-[#122B20]/90 border border-[#86EFAC]/18 p-1 shrink-0">
                      <button
                        type="button"
                        aria-label={`Уменьшить ${item.title}`}
                        onClick={() => {
                          hapticImpact('light');
                          onUpdateQty(item.id, -1);
                        }}
                        className="w-8 h-8 rounded-[9px] flex items-center justify-center text-[#B7E4CE] hover:bg-[#4ADE80]/15 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-6 text-center text-[13px] font-bold mono-num text-[#ECFDF5]">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Увеличить ${item.title}`}
                        onClick={() => {
                          hapticImpact('light');
                          onUpdateQty(item.id, 1);
                        }}
                        className="w-8 h-8 rounded-[9px] flex items-center justify-center text-[#B7E4CE] hover:bg-[#4ADE80]/15 cursor-pointer"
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
              <div className="pt-3 pb-2 border-t border-[#86EFAC]/12 space-y-3">
                <div className="flex items-baseline justify-between px-1">
                  <span className="text-[13.5px] text-[#B7E4CE]">Итого по демо-заказу</span>
                  <AnimatedNumber
                    value={totalSum}
                    formatter={formatRubles}
                    className="text-[20px] font-bold mono-num text-[#ECFDF5]"
                  />
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onCheckout}
                  className="w-full primary-cta rounded-[16px] py-3.5 px-4 flex items-center justify-center gap-2 text-[14px] font-bold cursor-pointer"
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
