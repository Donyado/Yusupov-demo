import styles from './ScreenHeader.module.css';

export default function ScreenHeader({ title, onBack, action, accentColor }) {
  return (
    <div className={styles.header} style={accentColor ? { background: accentColor } : {}}>
      {onBack && (
        <button className={styles.back} onClick={onBack}>
          ←
        </button>
      )}
      <h1 className={styles.title} style={accentColor ? { color: '#fff' } : {}}>{title}</h1>
      {action && (
        <button className={styles.action} onClick={action.onClick}>
          {action.label}
        </button>
      )}
      {!action && onBack && <div className={styles.spacer} />}
    </div>
  );
}
