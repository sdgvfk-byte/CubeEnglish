interface TelegramSafeAreaInset {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

interface TelegramHapticFeedback {
  impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
  selectionChanged: () => void;
}

interface TelegramWebApp {
  initData?: string;
  platform?: string;
  version?: string;
  isExpanded?: boolean;
  safeAreaInset?: TelegramSafeAreaInset;
  contentSafeAreaInset?: TelegramSafeAreaInset;
  HapticFeedback?: TelegramHapticFeedback;
  ready: () => void;
  expand: () => void;
  disableVerticalSwipes?: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  setBottomBarColor?: (color: string) => void;
  onEvent?: (eventType: string, callback: () => void) => void;
  offEvent?: (eventType: string, callback: () => void) => void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

export function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === 'undefined') return null;
  const wa = window.Telegram?.WebApp;
  // Telegram script always attaches an object even in a plain browser; check initData/platform
  if (!wa) return null;
  return wa;
}

export function isInsideTelegram(): boolean {
  const wa = getTelegramWebApp();
  return Boolean(wa && (wa.initData || (wa.platform && wa.platform !== 'unknown')));
}

function applySafeAreaCssVars(wa: TelegramWebApp) {
  if (typeof document === 'undefined') return;
  const top =
    (wa.safeAreaInset?.top ?? 0) + (wa.contentSafeAreaInset?.top ?? 0);
  const bottom =
    (wa.safeAreaInset?.bottom ?? 0) + (wa.contentSafeAreaInset?.bottom ?? 0);

  const root = document.documentElement;
  root.style.setProperty('--tg-safe-top', `${top}px`);
  root.style.setProperty('--tg-safe-bottom', `${bottom}px`);
}

export function initTelegramMiniApp(): () => void {
  const wa = getTelegramWebApp();
  if (!wa) return () => {};

  try {
    wa.ready();
    wa.expand();
    wa.disableVerticalSwipes?.();
    wa.setHeaderColor?.('#090B12');
    wa.setBackgroundColor?.('#090B12');
    wa.setBottomBarColor?.('#090B12');
    applySafeAreaCssVars(wa);

    const onSafeArea = () => applySafeAreaCssVars(wa);
    wa.onEvent?.('safeAreaChanged', onSafeArea);
    wa.onEvent?.('contentSafeAreaChanged', onSafeArea);

    return () => {
      wa.offEvent?.('safeAreaChanged', onSafeArea);
      wa.offEvent?.('contentSafeAreaChanged', onSafeArea);
    };
  } catch {
    return () => {};
  }
}

export function tgHapticTick() {
  try {
    getTelegramWebApp()?.HapticFeedback?.selectionChanged();
  } catch {
    // ignore outside Telegram
  }
}

export function tgHapticSnap(strong = false) {
  try {
    getTelegramWebApp()?.HapticFeedback?.impactOccurred(strong ? 'medium' : 'light');
  } catch {
    // ignore outside Telegram
  }
}

export function tgHapticReject() {
  try {
    getTelegramWebApp()?.HapticFeedback?.notificationOccurred('error');
  } catch {
    // ignore outside Telegram
  }
}

export function tgHapticWin() {
  try {
    getTelegramWebApp()?.HapticFeedback?.notificationOccurred('success');
  } catch {
    // ignore outside Telegram
  }
}
