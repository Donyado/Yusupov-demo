import { useEffect } from 'react';
import { useTelegram } from './hooks/useTelegram';
import { useNavigation } from './hooks/useNavigation';
import { NavigationContext } from './context/NavigationContext';
import { ToastProvider } from './components/shared/Toast';
import MainLanding from './screens/MainLanding';
import ShopApp from './components/shop/ShopApp';
import ConstructionApp from './components/construction/ConstructionApp';
import RealEstateApp from './components/realestate/RealEstateApp';
import BeautyApp from './components/beauty/BeautyApp';
import styles from './App.module.css';

export default function App() {
  const { ready, expand } = useTelegram();
  const navigation = useNavigation({ screen: 'landing' });
  const { currentView } = navigation;

  useEffect(() => {
    ready();
    expand();
  }, []);

  const renderScreen = () => {
    switch (currentView.screen) {
      case 'landing':      return <MainLanding />;
      case 'shop':         return <ShopApp />;
      case 'construction': return <ConstructionApp />;
      case 'realestate':   return <RealEstateApp />;
      case 'beauty':       return <BeautyApp />;
      default:             return <MainLanding />;
    }
  };

  return (
    <NavigationContext.Provider value={navigation}>
      <ToastProvider>
        <div className={styles.app}>
          {renderScreen()}
        </div>
      </ToastProvider>
    </NavigationContext.Provider>
  );
}
