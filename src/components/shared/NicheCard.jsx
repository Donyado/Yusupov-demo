import { useContext } from 'react';
import { NavigationContext } from '../../context/NavigationContext';
import { useTelegram } from '../../hooks/useTelegram';
import styles from './NicheCard.module.css';

export default function NicheCard({ niche }) {
  const { navigate } = useContext(NavigationContext);
  const { haptic } = useTelegram();

  const handleClick = () => {
    haptic('impact', 'light');
    navigate({ screen: niche.id });
  };

  return (
    <button
      className={styles.card}
      style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url(${niche.photo})` }}
      onClick={handleClick}
    >
      <span className={styles.emoji}>{niche.emoji}</span>
      <div>
        <div className={styles.title}>{niche.title}</div>
        <div className={styles.subtitle}>{niche.subtitle}</div>
      </div>
      <div className={styles.arrow}>→</div>
    </button>
  );
}
