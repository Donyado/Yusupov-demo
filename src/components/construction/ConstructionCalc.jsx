import { useState } from 'react';
import { CALC_PARAMS } from '../../data/constructionData';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './construction.module.css';

export default function ConstructionCalc({ onBack }) {
  const [buildingType, setBuildingType] = useState('banya');
  const [material, setMaterial] = useState('brus');
  const [area, setArea] = useState(30);

  const typeData = CALC_PARAMS.buildingTypes.find(t => t.id === buildingType);
  const matData = CALC_PARAMS.materials.find(m => m.id === material);

  const extraArea = Math.max(0, area - CALC_PARAMS.baseArea);
  const base = typeData.basePrice + extraArea * CALC_PARAMS.pricePerExtraM2;
  const total = Math.round(base * matData.multiplier);

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Калькулятор стоимости" onBack={onBack} />
      <div className={`${styles.calcWrap} scroll-y`}>

        <div className={styles.calcSection}>
          <div className={styles.calcLabel}>Тип постройки</div>
          <div className={styles.calcChips}>
            {CALC_PARAMS.buildingTypes.map(t => (
              <button
                key={t.id}
                className={`${styles.calcChip} ${buildingType === t.id ? styles.calcChipActive : ''}`}
                onClick={() => setBuildingType(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.calcSection}>
          <div className={styles.calcLabel}>Материал</div>
          <div className={styles.calcChips}>
            {CALC_PARAMS.materials.map(m => (
              <button
                key={m.id}
                className={`${styles.calcChip} ${material === m.id ? styles.calcChipActive : ''}`}
                onClick={() => setMaterial(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.calcSection}>
          <div className={styles.calcLabel}>Площадь: <strong>{area} м²</strong></div>
          <input
            type="range"
            min={12}
            max={120}
            step={2}
            value={area}
            onChange={e => setArea(Number(e.target.value))}
            className={styles.slider}
            style={{ '--pct': `${((area - 12) / (120 - 12)) * 100}%` }}
          />
          <div className={styles.sliderRange}>
            <span>12 м²</span>
            <span>120 м²</span>
          </div>
        </div>

        <div className={styles.calcResult}>
          <div className={styles.calcResultLabel}>Примерная стоимость</div>
          <div className={styles.calcResultPrice}>{total.toLocaleString('ru')} ₽</div>
          <div className={styles.calcResultNote}>
            {typeData.label} · {matData.label} · {area} м²
          </div>
        </div>

        <div className={styles.calcInfo}>
          <div className={styles.calcInfoItem}>✅ Включает монтаж и материалы</div>
          <div className={styles.calcInfoItem}>📋 Точный расчёт — после консультации</div>
          <div className={styles.calcInfoItem}>💳 Рассрочка 0% на 12 месяцев</div>
        </div>

        <button className={styles.calcCallBtn}>
          Получить точный расчёт
        </button>
      </div>
    </div>
  );
}
