import { generateTimeSlots } from '../../data/beautyData';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './beauty.module.css';

export default function BeautyTimeSlots({ booking, onBack, onSelect }) {
  const { master, date } = booking;
  const slots = date && master ? generateTimeSlots(date, master.id) : [];

  const dateStr = date
    ? date.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })
    : '';

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Выберите время" onBack={onBack} />
      <div className={`${styles.slotsWrap} scroll-y`}>
        <div className={styles.slotsDate}>{dateStr}</div>
        <div className={styles.slotsGrid}>
          {slots.map(slot => (
            <button
              key={slot.time}
              className={`${styles.slot} ${!slot.available ? styles.slotBusy : ''}`}
              onClick={() => slot.available && onSelect(slot.time)}
              disabled={!slot.available}
            >
              {slot.time}
            </button>
          ))}
        </div>
        <div className={styles.slotsLegend}>
          <span className={styles.legendDot + ' ' + styles.legendFree} /> Свободно
          <span className={styles.legendDot + ' ' + styles.legendBusy} style={{ marginLeft: 16 }} /> Занято
        </div>
      </div>
    </div>
  );
}
