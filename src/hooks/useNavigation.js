import { useState, useEffect, useCallback } from 'react';
import { useTelegram } from './useTelegram';

export function useNavigation(initialView = { screen: 'landing' }) {
  const { showBackButton, hideBackButton } = useTelegram();
  const [stack, setStack] = useState([initialView]);

  const currentView = stack[stack.length - 1];
  const canGoBack = stack.length > 1;

  const goBack = useCallback(() => {
    setStack(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
  }, []);

  const navigate = useCallback((view) => {
    setStack(prev => [...prev, view]);
  }, []);

  const reset = useCallback(() => {
    setStack([initialView]);
  }, []);

  useEffect(() => {
    if (canGoBack) {
      showBackButton(goBack);
    } else {
      hideBackButton(goBack);
    }
    return () => {
      hideBackButton(goBack);
    };
  }, [canGoBack]);

  return { currentView, navigate, goBack, reset, stack, canGoBack };
}
