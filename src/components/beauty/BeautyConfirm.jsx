import { useState } from 'react';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './beauty.module.css';

export default function BeautyConfirm({ booking, onBack, onSuccess }) {
  const { service, master, date, time } = booking;
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const dateStr = date
    ? date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'short' })
    : '';

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 1500);
  };

  if (done) {
    return (
      <div className={styles.screen}>
        <div className={styles.success}>
          <div className={styles.successIcon}>🎉</div>
          <h2 className={styles.successTitle}>Запись подтверждена!</h2>
          <div className={styles.successCard}>
            <div className={styles.successRow}><span>Услуга:</span><strong>{service?.name}</strong></div>
            <div className={styles.successRow}><span>Мастер:</span><strong>{master?.name}</strong></div>
            <div className={styles.successRow}><span>Дата:</span><strong>{dateStr}</strong></div>
            <div className={styles.successRow}><span>Время:</span><strong>{time}</strong></div>
          </div>
          <p className={styles.successText}>Ждём вас! Напоминание придёт за час.</p>
          <button className={styles.bookBtn} onClick={onSuccess}>На главную</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Подтверждение записи" onBack={onBack} />
      <div className={`${styles.confirmWrap} scroll-y`}>
        <div className={styles.confirmCard}>
          <h3 className={styles.confirmCardTitle}>Ваша запись</h3>
          <div className={styles.confirmRow}>
            <span className={styles.confirmLabel}>Услуга</span>
            <span className={styles.confirmValue}>{service?.icon} {service?.name}</span>
          </div>
          <div className={styles.confirmRow}>
            <span className={styles.confirmLabel}>Мастер</span>
            <span className={styles.confirmValue}>{master?.name}</span>
          </div>
          <div className={styles.confirmRow}>
            <span className={styles.confirmLabel}>Дата</span>
            <span className={styles.confirmValue}>{dateStr}</span>
          </div>
          <div className={styles.confirmRow}>
            <span className={styles.confirmLabel}>Время</span>
            <span className={styles.confirmValue}>{time}</span>
          </div>
          <div className={`${styles.confirmRow} ${styles.confirmTotal}`}>
            <span className={styles.confirmLabel}>Стоимость</span>
            <span className={styles.confirmPrice}>{service?.price.toLocaleString('ru')} ₽</span>
          </div>
          <div className={styles.confirmRow}>
            <span className={styles.confirmLabel}>Длительность</span>
            <span className={styles.confirmValue}>~{service?.duration} мин</span>
          </div>
        </div>
      </div>
      <div className={styles.confirmFooter}>
        <button
          className={`${styles.bookBtn} ${loading ? styles.loading : ''}`}
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading ? 'Подтверждаем...' : 'Записаться'}
        </button>
      </div>
    </div>
  );
}
