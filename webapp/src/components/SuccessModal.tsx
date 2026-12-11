import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  ClipboardCheck,
  Copy,
  Send,
  X,
} from 'lucide-react';
import { formatDays, formatRubles } from '../data/studioData';
import {
  copyTextToClipboard,
  hapticImpact,
  hapticNotification,
  openExternalUrl,
  openTelegramDirectMessage,
  sendPayloadToBot,
} from '../utils/telegram';

export interface SubmissionSummary {
  kind: 'calculator' | 'order';
  title: string;
  lines: string[];
  totalPrice: number;
  days?: number;
  note?: string;
  shareText: string;
  kworkUrl: string;
  rawPayload: Record<string, unknown>;
}

interface SuccessModalProps {
  summary: SubmissionSummary | null;
  canSendViaBot: boolean;
  onClose: () => void;
  onOrderDispatched?: () => void;
}

export function SuccessModal({
  summary,
  canSendViaBot,
  onClose,
  onOrderDispatched,
}: SuccessModalProps) {
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    setCopied(false);
  }, [summary]);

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

  const handleSendToDirectTelegram = () => {
    if (!summary) return;
    openTelegramDirectMessage(summary.shareText);
    onOrderDispatched?.();
  };

  const handleOpenKwork = () => {
    if (!summary) return;
    openExternalUrl(summary.kworkUrl);
  };

  const handleSendViaBot = () => {
    if (!summary) return;
    const result = sendPayloadToBot(summary.rawPayload);
    if (result.sentToTelegram) {
      onOrderDispatched?.();
      onClose();
    }
  };

  const handleCopyText = async () => {
    if (!summary) return;
    hapticImpact('light');
    const ok = await copyTextToClipboard(summary.shareText);
    if (ok) {
      hapticNotification('success');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {summary && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Выбор способа отправки расчёта"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#030A07]/78 backdrop-blur-md"
            style={{ overscrollBehavior: 'contain' }}
          />

          {/* Honest Order Delivery Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative z-10 w-full max-w-[420px] glass-sheet rounded-t-[28px] sm:rounded-[28px] border border-[#86EFAC]/22 px-5 pt-4 pb-5 safe-bottom max-h-[90dvh] overflow-y-auto space-y-4"
          >
            <button
              type="button"
              aria-label="Закрыть окно расчёта"
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-[12px] bg-[#4ADE80]/10 hover:bg-[#4ADE80]/18 flex items-center justify-center text-[#B7E4CE] cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-3 pr-10 pt-0.5">
              <div className="w-11 h-11 rounded-[14px] bg-[#4ADE80]/16 border border-[#4ADE80]/45 flex items-center justify-center text-[#4ADE80] shrink-0">
                <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-[16.5px] font-semibold text-[#ECFDF5] leading-snug">
                  Расчёт готов — выберите способ отправки
                </h2>
                <p className="mt-1 text-[12px] leading-snug text-[#78B898]">
                  Откроется чат с готовым текстом или нужная услуга на Kwork.
                </p>
              </div>
            </div>

            {/* Summary Box */}
            <div className="rounded-[18px] bg-[#06120D]/85 border border-[#86EFAC]/15 p-3.5 space-y-2 text-[12.5px]">
              <div className="hud-label text-[#86EFAC]">{summary.title}</div>
              <ul className="space-y-1.5 text-[#B7E4CE]">
                {summary.lines.map((line, index) => (
                  <li key={`${line}-${index}`} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#4ADE80] shrink-0"
                      aria-hidden="true"
                    />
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
                <span className="text-[#78B898]">Ориентир</span>
                <div className="text-right">
                  <span className="text-[16px] font-bold mono-num text-[#4ADE80]">
                    {formatRubles(summary.totalPrice)}
                  </span>
                  {typeof summary.days === 'number' && (
                    <span className="block text-[11px] mono-num text-[#B7E4CE]">
                      срок: {formatDays(summary.days)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Real Delivery Actions */}
            <div className="space-y-2.5">
              {/* 1. Primary CTA: Direct message to @Yabl1ch with prefilled text */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleSendToDirectTelegram}
                className="w-full primary-cta rounded-[16px] py-3.5 px-4 flex items-center justify-center gap-2 text-[13.5px] font-bold cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Отправить Максиму в Telegram</span>
              </motion.button>

              {/* 2. Secondary CTA: Exact Kwork gig */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleOpenKwork}
                className="w-full glass-card rounded-[16px] py-3 px-4 flex items-center justify-between gap-2 text-[13px] font-semibold text-[#ECFDF5] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Briefcase className="w-4 h-4 text-[#4ADE80] shrink-0" aria-hidden="true" />
                  <span className="truncate">Оформить на Kwork (безопасная сделка)</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#86EFAC] shrink-0" aria-hidden="true" />
              </motion.button>

              {/* Optional direct bot sendData button when opened from ReplyKeyboard */}
              {canSendViaBot && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSendViaBot}
                  className="w-full rounded-[15px] py-2.5 px-4 bg-[#4ADE80]/12 hover:bg-[#4ADE80]/18 border border-[#4ADE80]/35 flex items-center justify-center gap-2 text-[12.5px] font-semibold text-[#86EFAC] cursor-pointer transition-colors"
                >
                  <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Отправить заявку через этого бота</span>
                </motion.button>
              )}

              {/* 3. Utility button: Copy calculation text */}
              <button
                type="button"
                onClick={handleCopyText}
                className="w-full rounded-[14px] py-2.5 px-4 bg-[#081610]/80 hover:bg-[#0D2118] border border-[#86EFAC]/15 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#B7E4CE] cursor-pointer transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                    <span className="text-[#4ADE80]">Текст расчёта скопирован</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#78B898]" aria-hidden="true" />
                    <span>Скопировать текст расчёта</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
