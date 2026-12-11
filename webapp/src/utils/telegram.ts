import { STUDIO_LINKS } from '../data/studioData';

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface TelegramHapticFeedback {
  impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
  selectionChanged: () => void;
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe?: {
    user?: TelegramUser;
    query_id?: string;
    chat_type?: string;
  };
  version: string;
  platform: string;
  colorScheme?: 'light' | 'dark';
  ready: () => void;
  expand: () => void;
  close: () => void;
  sendData: (data: string) => void;
  openLink: (url: string, options?: { try_instant_view?: boolean }) => void;
  openTelegramLink: (url: string) => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  HapticFeedback?: TelegramHapticFeedback;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

export interface TelegramEnvironment {
  isTelegram: boolean;
  canSendViaBot: boolean;
  userName: string | null;
  platform: string;
}

export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return window.Telegram?.WebApp ?? null;
}

export function initTelegramWebApp(): TelegramEnvironment {
  const tg = getTelegramWebApp();
  if (!tg) {
    return {
      isTelegram: false,
      canSendViaBot: false,
      userName: null,
      platform: 'browser',
    };
  }

  const hasInitData = Boolean(tg.initData && tg.initData.length > 0);
  const user = tg.initDataUnsafe?.user;
  const userName = user?.first_name ?? user?.username ?? null;

  // Telegram.WebApp.sendData() works ONLY when launched from a ReplyKeyboardMarkup button
  // (in that launch mode query_id is absent, unlike MenuButton / InlineButton launches).
  const canSendViaBot =
    hasInitData &&
    !tg.initDataUnsafe?.query_id &&
    !tg.initDataUnsafe?.chat_type &&
    typeof tg.sendData === 'function';

  try {
    tg.ready();
    tg.expand();
    if (typeof tg.setHeaderColor === 'function') {
      tg.setHeaderColor('#06100C');
    }
    if (typeof tg.setBackgroundColor === 'function') {
      tg.setBackgroundColor('#06100C');
    }
  } catch (error) {
    console.error('[TelegramWebApp] Failed to initialize WebApp chrome:', error);
  }

  return {
    isTelegram: hasInitData,
    canSendViaBot,
    userName,
    platform: tg.platform || 'unknown',
  };
}

export function hapticImpact(style: 'light' | 'medium' | 'heavy' = 'light'): void {
  const haptic = getTelegramWebApp()?.HapticFeedback;
  if (!haptic) return;
  try {
    haptic.impactOccurred(style);
  } catch (error) {
    console.error('[TelegramWebApp] Haptic impact error:', error);
  }
}

export function hapticSelection(): void {
  const haptic = getTelegramWebApp()?.HapticFeedback;
  if (!haptic) return;
  try {
    haptic.selectionChanged();
  } catch (error) {
    console.error('[TelegramWebApp] Haptic selection error:', error);
  }
}

export function hapticNotification(type: 'success' | 'warning' | 'error'): void {
  const haptic = getTelegramWebApp()?.HapticFeedback;
  if (!haptic) return;
  try {
    haptic.notificationOccurred(type);
  } catch (error) {
    console.error('[TelegramWebApp] Haptic notification error:', error);
  }
}

export function sendPayloadToBot(payload: Record<string, unknown>): {
  sentToTelegram: boolean;
  errorMessage?: string;
} {
  const tg = getTelegramWebApp();

  if (!tg || !tg.initData || typeof tg.sendData !== 'function') {
    return { sentToTelegram: false };
  }

  try {
    const serialized = JSON.stringify(payload);
    hapticNotification('success');
    tg.sendData(serialized);
    return { sentToTelegram: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown sendData error';
    console.error('[TelegramWebApp] Failed to call sendData:', error);
    return { sentToTelegram: false, errorMessage: message };
  }
}

export function openTelegramDirectMessage(messageText: string): void {
  const url = `https://t.me/${STUDIO_LINKS.telegramDirectHandle}?text=${encodeURIComponent(
    messageText
  )}`;
  const tg = getTelegramWebApp();
  hapticNotification('success');

  if (tg && tg.initData && typeof tg.openTelegramLink === 'function') {
    try {
      tg.openTelegramLink(url);
      return;
    } catch (error) {
      console.error('[TelegramWebApp] Failed to call openTelegramLink:', error);
    }
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openExternalUrl(url: string): void {
  const tg = getTelegramWebApp();
  hapticImpact('light');

  if (tg && tg.initData) {
    try {
      if (url.startsWith('https://t.me/') && typeof tg.openTelegramLink === 'function') {
        tg.openTelegramLink(url);
        return;
      }
      if (typeof tg.openLink === 'function') {
        tg.openLink(url);
        return;
      }
    } catch (error) {
      console.error('[TelegramWebApp] Failed to open external URL via WebApp:', error);
    }
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.error('[Clipboard] navigator.clipboard.writeText failed, falling back:', error);
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (error) {
    console.error('[Clipboard] Fallback copy failed:', error);
    return false;
  }
}
