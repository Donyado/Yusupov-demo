import { useState } from 'react';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './construction.module.css';

export default function ConstructionContact({ onBack }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    if (!form.name || !form.phone) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  if (sent) {
    return (
      <div className={styles.screen}>
        <ScreenHeader title="Контакты" onBack={onBack} />
        <div className={styles.contactSuccess}>
          <div className={styles.successIcon}>✅</div>
          <h2 className={styles.successTitle}>Заявка отправлена!</h2>
          <p className={styles.successText}>Менеджер свяжется с вами в течение 30 минут.</p>
          <button className={styles.calcCallBtn} onClick={onBack}>Вернуться</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Контакты" onBack={onBack} />
      <div className={`${styles.contactWrap} scroll-y`}>
        <div className={styles.contactInfo}>
          <div className={styles.contactInfoItem}>
            <span className={styles.contactIcon}>📞</span>
            <div>
              <div className={styles.contactInfoLabel}>Телефон</div>
              <div className={styles.contactInfoValue}>+7 (800) 100-00-01</div>
            </div>
          </div>
          <div className={styles.contactInfoItem}>
            <span className={styles.contactIcon}>🕐</span>
            <div>
              <div className={styles.contactInfoLabel}>Режим работы</div>
              <div className={styles.contactInfoValue}>Пн–Пт 9:00 – 19:00</div>
            </div>
          </div>
          <div className={styles.contactInfoItem}>
            <span className={styles.contactIcon}>📍</span>
            <div>
              <div className={styles.contactInfoLabel}>Офис</div>
              <div className={styles.contactInfoValue}>Москва, ул. Лесная, 12</div>
            </div>
          </div>
        </div>

        <div className={styles.contactFormTitle}>Оставить заявку</div>
        <div className={styles.contactForm}>
          <input
            className={styles.formInput}
            placeholder="Ваше имя"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
          <input
            className={styles.formInput}
            type="tel"
            placeholder="+7 (999) 000-00-00"
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          />
          <textarea
            className={styles.formTextarea}
            placeholder="Что планируете построить? (необязательно)"
            rows={3}
            value={form.message}
            onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          />
          <button
            className={`${styles.calcCallBtn} ${loading ? styles.loading : ''}`}
            onClick={handleSend}
            disabled={loading}
          >
            {loading ? 'Отправляем...' : 'Отправить заявку'}
          </button>
        </div>
      </div>
    </div>
  );
}
