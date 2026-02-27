import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './shop.module.css';

export default function ShopCheckout({ onBack, onSuccess }) {
  const { totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'card' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      clearCart();
    }, 1500);
  };

  if (done) {
    return (
      <div className={styles.screen}>
        <div className={styles.success}>
          <div className={styles.successIcon}>✅</div>
          <h2 className={styles.successTitle}>Заказ оформлен!</h2>
          <p className={styles.successText}>Мы свяжемся с вами для подтверждения доставки.</p>
          <button className={styles.successBtn} onClick={onSuccess}>На главную</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Оформление заказа" onBack={onBack} />
      <div className={`${styles.checkoutForm} scroll-y`}>
        <div className={styles.formSection}>
          <div className={styles.formLabel}>Ваше имя</div>
          <input
            className={styles.formInput}
            placeholder="Иван Иванов"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div className={styles.formSection}>
          <div className={styles.formLabel}>Телефон</div>
          <input
            className={styles.formInput}
            type="tel"
            placeholder="+7 (999) 000-00-00"
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div className={styles.formSection}>
          <div className={styles.formLabel}>Адрес доставки</div>
          <textarea
            className={styles.formTextarea}
            placeholder="Город, улица, дом, квартира"
            value={form.address}
            onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
            rows={3}
          />
        </div>
        <div className={styles.formSection}>
          <div className={styles.formLabel}>Способ оплаты</div>
          <div className={styles.paymentOptions}>
            <label className={`${styles.payOption} ${form.payment === 'card' ? styles.payOptionActive : ''}`}>
              <input type="radio" value="card" checked={form.payment === 'card'} onChange={e => setForm(f => ({ ...f, payment: e.target.value }))} hidden />
              💳 Карта онлайн
            </label>
            <label className={`${styles.payOption} ${form.payment === 'cash' ? styles.payOptionActive : ''}`}>
              <input type="radio" value="cash" checked={form.payment === 'cash'} onChange={e => setForm(f => ({ ...f, payment: e.target.value }))} hidden />
              💵 Наличные
            </label>
          </div>
        </div>
      </div>
      <div className={styles.cartFooter}>
        <div className={styles.cartTotal}>
          <span>К оплате</span>
          <span className={styles.cartTotalPrice}>{totalPrice.toLocaleString('ru')} ₽</span>
        </div>
        <button
          className={`${styles.checkoutBtn} ${loading ? styles.loading : ''}`}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Оформляем...' : 'Подтвердить заказ'}
        </button>
      </div>
    </div>
  );
}
