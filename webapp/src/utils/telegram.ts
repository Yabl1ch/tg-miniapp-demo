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
  canSendData: boolean;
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
      canSendData: false,
      userName: null,
      platform: 'browser',
    };
  }

  const hasInitData = Boolean(tg.initData && tg.initData.length > 0);
  const user = tg.initDataUnsafe?.user;
  const userName = user?.first_name ?? user?.username ?? null;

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
    canSendData: hasInitData && typeof tg.sendData === 'function',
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
  hapticNotification('success');

  if (!tg || !tg.initData || typeof tg.sendData !== 'function') {
    return { sentToTelegram: false };
  }

  try {
    const serialized = JSON.stringify(payload);
    tg.sendData(serialized);
    return { sentToTelegram: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown sendData error';
    console.error('[TelegramWebApp] Failed to call sendData:', error);
    return { sentToTelegram: false, errorMessage: message };
  }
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
