import { createContext } from 'react';

export const NavigationContext = createContext({
  currentView: { screen: 'landing' },
  navigate: () => {},
  goBack: () => {},
  reset: () => {},
  stack: [],
  canGoBack: false,
});
