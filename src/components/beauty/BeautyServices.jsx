import { useState } from 'react';
import { SERVICES, SERVICE_CATEGORIES } from '../../data/beautyData';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './beauty.module.css';

export default function BeautyServices({ onBack, onSelect }) {
  const [activeCategory, setActiveCategory] = useState('Все');

  const filtered = activeCategory === 'Все'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Выберите услугу" onBack={onBack} accentColor="linear-gradient(135deg, #43e97b, #38f9d7)" />
      <div className={styles.catBar}>
        {SERVICE_CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`${styles.catChip} ${activeCategory === cat ? styles.catChipActive : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className={`${styles.serviceList} scroll-y`}>
        {filtered.map(service => (
          <button key={service.id} className={styles.serviceCard} onClick={() => onSelect(service)}>
            <span className={styles.serviceIcon}>{service.icon}</span>
            <div className={styles.serviceInfo}>
              <div className={styles.serviceName}>{service.name}</div>
              <div className={styles.serviceMeta}>⏱ {service.duration} мин</div>
            </div>
            <div className={styles.servicePrice}>{service.price.toLocaleString('ru')} ₽</div>
            <span className={styles.serviceArrow}>›</span>
          </button>
        ))}
      </div>
    </div>
  );
}
