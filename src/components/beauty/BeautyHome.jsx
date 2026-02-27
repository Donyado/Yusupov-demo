import { useContext } from 'react';
import { NavigationContext } from '../../context/NavigationContext';
import styles from './beauty.module.css';

export default function BeautyHome({ onBook }) {
  const { goBack } = useContext(NavigationContext);
  return (
    <div className={styles.screen}>
      <div className={styles.homeBackBar}>
        <button className={styles.homeBackBtn} onClick={goBack}>← Назад</button>
      </div>
      <div className={styles.homeBanner}>
        <div className={styles.homeEmoji}>💅</div>
        <h1 className={styles.homeTitle}>Beauty Studio</h1>
        <p className={styles.homeSubtitle}>Профессиональный уход и стиль</p>
      </div>
      <div className={styles.homeBody}>
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <div className={styles.statNum}>4</div>
            <div className={styles.statLabel}>Мастера</div>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <div className={styles.statNum}>8</div>
            <div className={styles.statLabel}>Услуг</div>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <div className={styles.statNum}>4.8</div>
            <div className={styles.statLabel}>Рейтинг</div>
          </div>
        </div>
        <div className={styles.featureList}>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>📍</span>
            <div>
              <div className={styles.featureName}>Адрес</div>
              <div className={styles.featureValue}>ул. Цветочная, 15</div>
            </div>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🕐</span>
            <div>
              <div className={styles.featureName}>Режим работы</div>
              <div className={styles.featureValue}>Пн–Вс, 9:00 – 20:00</div>
            </div>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>⭐</span>
            <div>
              <div className={styles.featureName}>Отзывы</div>
              <div className={styles.featureValue}>500+ довольных клиентов</div>
            </div>
          </div>
        </div>
        <button className={styles.bookBtn} onClick={onBook}>
          Записаться на услугу
        </button>
      </div>
    </div>
  );
}
