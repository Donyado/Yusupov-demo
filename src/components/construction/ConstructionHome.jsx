import { useContext } from 'react';
import { NavigationContext } from '../../context/NavigationContext';
import styles from './construction.module.css';

const NAV_ITEMS = [
  { id: 'projects', label: 'Проекты', icon: '🏗️' },
  { id: 'services', label: 'Услуги', icon: '📋' },
  { id: 'calc', label: 'Калькулятор', icon: '🧮' },
  { id: 'contact', label: 'Контакты', icon: '📞' },
];

export default function ConstructionHome({ onNav }) {
  const { goBack } = useContext(NavigationContext);
  return (
    <div className={styles.screen}>
      <div className={styles.homeBackBar}>
        <button className={styles.homeBackBtn} onClick={goBack}>← Назад</button>
      </div>
      <div className={styles.hero}>
        <div className={styles.heroEmoji}>🏗️</div>
        <h1 className={styles.heroTitle}>СтройДом</h1>
        <p className={styles.heroSubtitle}>Бани и дома под ключ</p>
        <div className={styles.heroBadges}>
          <span className={styles.heroBadge}>✅ Гарантия 5 лет</span>
          <span className={styles.heroBadge}>🏆 250+ проектов</span>
        </div>
      </div>
      <div className={styles.navGrid}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} className={styles.navCard} onClick={() => onNav(item.id)}>
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </div>
      <div className={styles.homeInfo}>
        <div className={styles.infoRow}>
          <span className={styles.infoIcon}>📍</span>
          <span>Работаем по всей России</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoIcon}>⏱</span>
          <span>Сроки от 30 дней</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoIcon}>💰</span>
          <span>Рассрочка 0%</span>
        </div>
      </div>
    </div>
  );
}
