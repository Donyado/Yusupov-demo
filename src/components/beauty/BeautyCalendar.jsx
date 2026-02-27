import { useState } from 'react';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './beauty.module.css';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

function buildCalendar(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDow = (firstDay.getDay() + 6) % 7; // Monday = 0
  const days = [];

  for (let i = 0; i < startDow; i++) days.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) days.push(new Date(year, month, d));

  return days;
}

export default function BeautyCalendar({ onBack, onSelect }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState(null);

  const days = buildCalendar(viewYear, viewMonth);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  const isPast = (date) => date && date < today;
  const isToday = (date) => date && date.getTime() === today.getTime();
  const isSelected = (date) => date && selected && date.getTime() === selected.getTime();

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Выберите дату" onBack={onBack} />
      <div className={`${styles.calendarWrap} scroll-y`}>
        <div className={styles.calHeader}>
          <button className={styles.calNav} onClick={prevMonth}>‹</button>
          <span className={styles.calMonth}>{MONTHS[viewMonth]} {viewYear}</span>
          <button className={styles.calNav} onClick={nextMonth}>›</button>
        </div>
        <div className={styles.weekRow}>
          {WEEKDAYS.map(d => <div key={d} className={styles.weekday}>{d}</div>)}
        </div>
        <div className={styles.daysGrid}>
          {days.map((date, i) => (
            <button
              key={i}
              className={`${styles.dayCell}
                ${!date ? styles.dayCellEmpty : ''}
                ${date && isPast(date) ? styles.dayCellPast : ''}
                ${date && isToday(date) ? styles.dayCellToday : ''}
                ${date && isSelected(date) ? styles.dayCellSelected : ''}
              `}
              onClick={() => date && !isPast(date) && setSelected(date)}
              disabled={!date || isPast(date)}
            >
              {date ? date.getDate() : ''}
            </button>
          ))}
        </div>
        {selected && (
          <button className={styles.bookBtn} onClick={() => onSelect(selected)}>
            Выбрать {selected.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
          </button>
        )}
      </div>
    </div>
  );
}
