import { useState } from 'react';
import { useTelegram } from '../../hooks/useTelegram';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './realestate.module.css';

const TYPE_LABELS = { apartment: 'Квартира', house: 'Дом', commercial: 'Коммерция' };

export default function RealEstateDetail({ property, onBack }) {
  const { openLink } = useTelegram();
  const [showAgent, setShowAgent] = useState(false);

  if (!property) return null;

  const { type, rooms, area, floor, totalFloors, price, district, address, metro,
    year, condition, description, features, agent, badge } = property;

  const handleCall = () => {
    openLink(`tel:${agent.phone.replace(/\s|\(|\)|-/g, '')}`);
  };

  return (
    <div className={styles.screen}>
      <ScreenHeader title={address} onBack={onBack} />
      <div className={`${styles.detailScroll} scroll-y`}>
        <div className={styles.detailImgWrap}>
          <img src={property.image} alt={address} className={styles.detailImg} />
          {badge && <span className={styles.cardBadge}>{badge}</span>}
        </div>
        <div className={styles.detailBody}>
          <div className={styles.detailPriceRow}>
            <span className={styles.detailPrice}>{price.toLocaleString('ru')} ₽</span>
            <span className={styles.detailPricePerM}>
              {Math.round(price / area).toLocaleString('ru')} ₽/м²
            </span>
          </div>
          <h2 className={styles.detailTitle}>
            {TYPE_LABELS[type]}{rooms > 0 ? `, ${rooms}-комн.` : ''}, {area} м²
          </h2>
          <div className={styles.detailMeta}>
            <div className={styles.metaItem}>📍 {district} район</div>
            {metro && <div className={styles.metaItem}>🚇 {metro}</div>}
            <div className={styles.metaItem}>🏗 {year} г.</div>
            {floor > 0 && <div className={styles.metaItem}>📐 {floor}/{totalFloors} эт.</div>}
            <div className={styles.metaItem}>🔑 {condition}</div>
          </div>
          <p className={styles.detailDesc}>{description}</p>
          <div className={styles.featureChips}>
            {features.map(f => (
              <span key={f} className={styles.featureChip}>{f}</span>
            ))}
          </div>
        </div>
        <div className={styles.agentCard}>
          <div className={styles.agentPhoto} style={{ background: agent.color }}>{agent.initials}</div>
          <div className={styles.agentInfo}>
            <div className={styles.agentName}>{agent.name}</div>
            <div className={styles.agentLabel}>Агент</div>
          </div>
          <button className={styles.callBtn} onClick={handleCall}>Позвонить</button>
        </div>
      </div>

      <div className={styles.detailFooter}>
        <button className={styles.contactBtn} onClick={() => setShowAgent(true)}>
          Связаться с агентом
        </button>
      </div>

      {showAgent && (
        <div className={styles.modalOverlay} onClick={() => setShowAgent(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHandle} />
            <div className={styles.modalAgentPhoto} style={{ background: agent.color }}>{agent.initials}</div>
            <div className={styles.modalAgentName}>{agent.name}</div>
            <div className={styles.modalAgentLabel}>Агент по недвижимости</div>
            <div className={styles.modalPhone}>{agent.phone}</div>
            <div className={styles.modalBtns}>
              <button className={styles.modalCallBtn} onClick={handleCall}>📞 Позвонить</button>
              <button className={styles.modalCloseBtn} onClick={() => setShowAgent(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
