import { useEffect } from 'react';
import { MASTERS } from '../../data/beautyData';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './beauty.module.css';

export default function BeautyMasters({ selectedService, onBack, onSelect }) {
  const available = selectedService
    ? MASTERS.filter(m => m.services.includes(selectedService.id))
    : MASTERS;

  useEffect(() => {
    if (available.length === 1) {
      onSelect(available[0]);
    }
  }, []);

  if (available.length === 1) return null;

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Выберите мастера" onBack={onBack} />
      {selectedService && (
        <div className={styles.selectedService}>
          {selectedService.icon} {selectedService.name} — {selectedService.price.toLocaleString('ru')} ₽
        </div>
      )}
      <div className={`${styles.masterList} scroll-y`}>
        {available.map(master => (
          <button key={master.id} className={styles.masterCard} onClick={() => onSelect(master)}>
            <div className={styles.masterPhoto} style={{ background: master.color }}>{master.initials}</div>
            <div className={styles.masterInfo}>
              <div className={styles.masterName}>{master.name}</div>
              <div className={styles.masterSpec}>{master.specialization} · {master.experience}</div>
              <div className={styles.masterRating}>⭐ {master.rating}</div>
              <div className={styles.masterBio}>{master.bio}</div>
            </div>
            <span className={styles.serviceArrow}>›</span>
          </button>
        ))}
      </div>
    </div>
  );
}
