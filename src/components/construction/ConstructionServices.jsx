import { SERVICES } from '../../data/constructionData';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './construction.module.css';

export default function ConstructionServices({ onBack }) {
  return (
    <div className={styles.screen}>
      <ScreenHeader title="Услуги" onBack={onBack} />
      <div className={`${styles.servicesList} scroll-y`}>
        {SERVICES.map(s => (
          <div key={s.id} className={styles.serviceItem}>
            <span className={styles.serviceItemIcon}>{s.icon}</span>
            <div className={styles.serviceItemInfo}>
              <div className={styles.serviceItemName}>{s.name}</div>
              <div className={styles.serviceItemMeta}>⏱ {s.duration}</div>
            </div>
            <div className={styles.serviceItemPrice}>{s.price}</div>
          </div>
        ))}
        <div className={styles.servicesCta}>
          <p>Нужен индивидуальный проект?</p>
          <div className={styles.ctaPrice}>Рассчитаем бесплатно!</div>
        </div>
      </div>
    </div>
  );
}
