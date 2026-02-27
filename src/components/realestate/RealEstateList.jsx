import { useState, useContext } from 'react';
import { PROPERTIES, FILTER_TYPES, FILTER_ROOMS, FILTER_PRICES, DISTRICTS } from '../../data/realEstateData';
import { NavigationContext } from '../../context/NavigationContext';
import RealEstateCard from './RealEstateCard';
import styles from './realestate.module.css';

export default function RealEstateList({ onSelect }) {
  const { goBack } = useContext(NavigationContext);
  const [type, setType] = useState('all');
  const [rooms, setRooms] = useState('Любое');
  const [price, setPrice] = useState('any');
  const [district, setDistrict] = useState('Все');
  const [showFilters, setShowFilters] = useState(false);

  const priceRange = FILTER_PRICES.find(p => p.id === price) || FILTER_PRICES[0];

  const filtered = PROPERTIES.filter(p => {
    if (type !== 'all' && p.type !== type) return false;
    if (rooms !== 'Любое') {
      if (rooms === '4+' && p.rooms < 4) return false;
      if (rooms !== '4+' && p.rooms !== parseInt(rooms)) return false;
    }
    if (p.price < priceRange.min || p.price > priceRange.max) return false;
    if (district !== 'Все' && p.district !== district) return false;
    return true;
  });

  const hasFilters = type !== 'all' || rooms !== 'Любое' || price !== 'any' || district !== 'Все';

  return (
    <div className={styles.screen}>
      <div className={styles.listHeader}>
        <button className={styles.backBtn} onClick={goBack}>← Назад</button>
        <div className={styles.listTitle}>Недвижимость 🏠</div>
        <button
          className={`${styles.filterBtn} ${hasFilters ? styles.filterBtnActive : ''}`}
          onClick={() => setShowFilters(true)}
        >
          {hasFilters ? '⚙' : '☰'} Фильтры
        </button>
      </div>

      <div className={styles.typeBar}>
        {FILTER_TYPES.map(t => (
          <button
            key={t.id}
            className={`${styles.typeTab} ${type === t.id ? styles.typeTabActive : ''}`}
            onClick={() => setType(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={`${styles.propList} scroll-y`}>
        {filtered.length > 0 ? (
          filtered.map(p => (
            <RealEstateCard key={p.id} property={p} onClick={() => onSelect(p)} />
          ))
        ) : (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🔍</div>
            <p>Объектов не найдено</p>
            <button className={styles.resetBtn} onClick={() => { setType('all'); setRooms('Любое'); setPrice('any'); setDistrict('Все'); }}>
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {showFilters && (
        <div className={styles.drawerOverlay} onClick={() => setShowFilters(false)}>
          <div className={styles.drawer} onClick={e => e.stopPropagation()}>
            <div className={styles.drawerHandle} />
            <h3 className={styles.drawerTitle}>Фильтры</h3>

            <div className={styles.filterGroup}>
              <div className={styles.filterLabel}>Комнаты</div>
              <div className={styles.filterChips}>
                {FILTER_ROOMS.map(r => (
                  <button
                    key={r}
                    className={`${styles.filterChip} ${rooms === r ? styles.filterChipActive : ''}`}
                    onClick={() => setRooms(r)}
                  >{r}</button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <div className={styles.filterLabel}>Цена</div>
              <div className={styles.filterChips}>
                {FILTER_PRICES.map(p => (
                  <button
                    key={p.id}
                    className={`${styles.filterChip} ${price === p.id ? styles.filterChipActive : ''}`}
                    onClick={() => setPrice(p.id)}
                  >{p.label}</button>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <div className={styles.filterLabel}>Район</div>
              <div className={styles.filterChips}>
                {DISTRICTS.map(d => (
                  <button
                    key={d}
                    className={`${styles.filterChip} ${district === d ? styles.filterChipActive : ''}`}
                    onClick={() => setDistrict(d)}
                  >{d}</button>
                ))}
              </div>
            </div>

            <div className={styles.drawerFooter}>
              <span className={styles.matchCount}>Найдено: {filtered.length} объектов</span>
              <button className={styles.applyBtn} onClick={() => setShowFilters(false)}>
                Применить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
