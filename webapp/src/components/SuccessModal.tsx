import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Radio, X } from 'lucide-react';
import { STUDIO_LINKS, formatDays, formatRubles } from '../data/studioData';
import { openExternalUrl } from '../utils/telegram';

export interface SubmissionSummary {
  kind: 'calculator' | 'order';
  title: string;
  lines: string[];
  totalPrice: number;
  days?: number;
  note?: string;
  sentToTelegram: boolean;
}

interface SuccessModalProps {
  summary: SubmissionSummary | null;
  onClose: () => void;
}

export function SuccessModal({ summary, onClose }: SuccessModalProps) {
  useEffect(() => {
    if (!summary) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [summary, onClose]);

  return (
    <AnimatePresence>
      {summary && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Подтверждение тестовой заявки"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#030A07]/78 backdrop-blur-md"
            style={{ overscrollBehavior: 'contain' }}
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, y: 12, filter: 'blur(6px)' }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative z-10 w-full max-w-[396px] glass-sheet rounded-[28px] border border-[#86EFAC]/22 p-5 space-y-4"
          >
            <button
              type="button"
              aria-label="Закрыть окно подтверждения"
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-[12px] bg-[#4ADE80]/10 hover:bg-[#4ADE80]/18 flex items-center justify-center text-[#B7E4CE] cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Animated emerald check */}
            <div className="flex flex-col items-center text-center pt-1">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.06, type: 'spring', stiffness: 400, damping: 24 }}
                className="w-14 h-14 rounded-[18px] bg-[#4ADE80]/18 border border-[#4ADE80]/50 flex items-center justify-center text-[#4ADE80] shadow-[0_0_32px_-4px_rgba(74,222,128,0.45)]"
              >
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </motion.div>

              <h2 className="mt-3.5 text-[17.5px] font-semibold text-[#ECFDF5] leading-snug">
                Тестовая заявка отправлена!
              </h2>

              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#091812] border border-[#86EFAC]/18 px-3 py-1 text-[11px] text-[#B7E4CE]">
                <Radio
                  className={`w-3 h-3 ${
                    summary.sentToTelegram ? 'text-[#4ADE80]' : 'text-[#86EFAC]'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {summary.sentToTelegram
                    ? 'Данные переданы в Telegram-бот'
                    : 'Режим превью в браузере (в Telegram уйдёт в бот)'}
                </span>
              </div>
            </div>

            {/* Details box */}
            <div className="rounded-[18px] bg-[#06120D]/85 border border-[#86EFAC]/15 p-4 space-y-2.5 text-[13px]">
              <div className="font-semibold text-[#ECFDF5]">{summary.title}</div>
              <ul className="space-y-1.5 text-[#B7E4CE]">
                {summary.lines.map((line, index) => (
                  <li key={`${line}-${index}`} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#4ADE80] shrink-0" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {summary.note && (
                <div className="pt-2 border-t border-[#86EFAC]/12 text-[12px] text-[#78B898]">
                  Комментарий: {summary.note}
                </div>
              )}

              <div className="pt-2.5 border-t border-[#86EFAC]/14 flex items-center justify-between">
                <span className="text-[#78B898]">Итоговая оценка</span>
                <div className="text-right">
                  <span className="text-[16px] font-bold mono-num text-[#4ADE80]">
                    {formatRubles(summary.totalPrice)}
                  </span>
                  {typeof summary.days === 'number' && (
                    <span className="block text-[11.5px] mono-num text-[#B7E4CE]">
                      срок: {formatDays(summary.days)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => openExternalUrl(STUDIO_LINKS.kwork)}
                className="w-full primary-cta rounded-[16px] py-3 px-4 flex items-center justify-center gap-2 text-[13.5px] font-bold cursor-pointer"
              >
                <span>Обсудить реальный проект на Kwork</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-[16px] py-2.5 px-4 text-[13px] font-semibold text-[#B7E4CE] hover:bg-[#4ADE80]/10 cursor-pointer transition-colors"
              >
                Вернуться в Mini App
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
