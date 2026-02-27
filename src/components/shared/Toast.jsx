import { useState, useCallback, useEffect, createContext, useContext } from 'react';
import styles from './Toast.module.css';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 2500);
      return () => clearTimeout(timer);
    }
  }, [toast?.id]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && (
        <div className={`${styles.toast} ${styles[toast.type]}`} key={toast.id}>
          {toast.type === 'success' && '✓ '}
          {toast.message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
