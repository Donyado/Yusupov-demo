import styles from './realestate.module.css';

const TYPE_LABELS = { apartment: 'Квартира', house: 'Дом', commercial: 'Коммерция' };

export default function RealEstateCard({ property, onClick }) {
  const { type, rooms, area, floor, totalFloors, price, district, address, badge } = property;

  return (
    <button className={styles.card} onClick={onClick}>
      <div className={styles.cardImgWrap}>
        <img src={property.image} alt={address} className={styles.cardImg} />
        {badge && <span className={styles.cardBadge}>{badge}</span>}
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardType}>{TYPE_LABELS[type]}{rooms > 0 ? ` · ${rooms}-комн.` : ''} · {area} м²</div>
        <div className={styles.cardAddress}>{address}</div>
        <div className={styles.cardDistrict}>{district} район {floor > 0 ? `· ${floor}/${totalFloors} эт.` : ''}</div>
        <div className={styles.cardPrice}>{price.toLocaleString('ru')} ₽</div>
      </div>
    </button>
  );
}
