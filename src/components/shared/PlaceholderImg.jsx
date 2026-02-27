import styles from './PlaceholderImg.module.css';

export default function PlaceholderImg({ color = '#4F46E5', emoji = '📦', className }) {
  return (
    <div
      className={`${styles.placeholder} ${className || ''}`}
      style={{ background: `linear-gradient(135deg, ${color}dd 0%, ${color}99 100%)` }}
    >
      <span className={styles.emoji}>{emoji}</span>
    </div>
  );
}
