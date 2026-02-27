import { useCart } from '../../context/CartContext';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './shop.module.css';

export default function ShopCart({ onBack, onCheckout }) {
  const { items, updateQty, removeItem, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className={styles.screen}>
        <ScreenHeader title="Корзина" onBack={onBack} />
        <div className={styles.emptyCart}>
          <div className={styles.emptyIcon}>🛒</div>
          <p>Корзина пуста</p>
          <button className={styles.emptyBtn} onClick={onBack}>Перейти в каталог</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Корзина" onBack={onBack} />
      <div className={`${styles.cartList} scroll-y`}>
        {items.map(item => (
          <div key={item.id} className={styles.cartItem}>
            <img src={item.image} alt={item.name} className={styles.cartItemImg} />
            <div className={styles.cartItemInfo}>
              <div className={styles.cartItemName}>{item.name}</div>
              <div className={styles.cartItemPrice}>{item.price.toLocaleString('ru')} ₽</div>
            </div>
            <div className={styles.qtyControls}>
              <button className={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
              <span className={styles.qty}>{item.qty}</span>
              <button className={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.cartFooter}>
        <div className={styles.cartTotal}>
          <span>Итого</span>
          <span className={styles.cartTotalPrice}>{totalPrice.toLocaleString('ru')} ₽</span>
        </div>
        <button className={styles.checkoutBtn} onClick={onCheckout}>
          Оформить заказ
        </button>
      </div>
    </div>
  );
}
