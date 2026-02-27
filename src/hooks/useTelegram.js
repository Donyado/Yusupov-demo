const tg = window?.Telegram?.WebApp;

export function useTelegram() {
  const isReady = Boolean(tg);

  return {
    tg,
    isReady,
    user: tg?.initDataUnsafe?.user,
    colorScheme: tg?.colorScheme ?? 'light',
    themeParams: tg?.themeParams ?? {},

    ready: () => tg?.ready(),
    expand: () => tg?.expand(),

    showBackButton: (handler) => {
      tg?.BackButton?.show();
      tg?.BackButton?.onClick(handler);
    },
    hideBackButton: (handler) => {
      tg?.BackButton?.hide();
      if (handler) tg?.BackButton?.offClick(handler);
    },

    showMainButton: (text, handler, color) => {
      if (!tg?.MainButton) return;
      tg.MainButton.setText(text);
      if (color) tg.MainButton.color = color;
      tg.MainButton.show();
      tg.MainButton.onClick(handler);
    },
    hideMainButton: (handler) => {
      if (!tg?.MainButton) return;
      tg.MainButton.hide();
      if (handler) tg.MainButton.offClick(handler);
    },
    setMainButtonProgress: (show) => {
      if (show) tg?.MainButton?.showProgress(false);
      else tg?.MainButton?.hideProgress();
    },

    haptic: (type = 'impact', style = 'light') => {
      if (type === 'impact') tg?.HapticFeedback?.impactOccurred(style);
      if (type === 'notification') tg?.HapticFeedback?.notificationOccurred(style);
      if (type === 'selection') tg?.HapticFeedback?.selectionChanged();
    },

    openLink: (url) => tg?.openLink(url),
    showAlert: (msg, cb) => tg?.showAlert(msg, cb),
    showConfirm: (msg, cb) => tg?.showConfirm(msg, cb),
  };
}
