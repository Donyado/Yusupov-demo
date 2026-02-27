import NicheCard from '../components/shared/NicheCard';
import styles from './MainLanding.module.css';

const U = (id) => `https://images.unsplash.com/photo-${id}?w=400&h=300&fit=crop&auto=format&q=80`;

const NICHES = [
  {
    id: 'shop',
    title: 'Интернет-магазин',
    subtitle: 'Каталог, корзина, оформление',
    emoji: '🛍️',
    photo: U('1607082348824-0a96f2a4b9da'),
  },
  {
    id: 'construction',
    title: 'Строительство / Бани',
    subtitle: 'Проекты, услуги, калькулятор',
    emoji: '🏗️',
    photo: U('1600585154340-be6161a56a0c'),
  },
  {
    id: 'realestate',
    title: 'Недвижимость',
    subtitle: 'Объекты, фильтры, агент',
    emoji: '🏠',
    photo: U('1564013799919-ab600027ffc6'),
  },
  {
    id: 'beauty',
    title: 'Салон красоты',
    subtitle: 'Услуги, мастера, запись',
    emoji: '💅',
    photo: U('1522337360788-8b13dee7a37e'),
  },
];

export default function MainLanding() {
  return (
    <div className={styles.landing}>
      <header className={styles.header}>
        <div className={styles.brand}>Yusupov production</div>
        <p className={styles.subtitle}>
          Выберите нишу, чтобы увидеть полноценное демо-приложение
        </p>
      </header>

      <div className={styles.grid}>
        {NICHES.map(niche => (
          <NicheCard key={niche.id} niche={niche} />
        ))}
      </div>

      <footer className={styles.footer}>
        Нажмите на карточку, чтобы открыть демо
      </footer>
    </div>
  );
}
