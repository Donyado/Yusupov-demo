import { useCart } from '../../context/CartContext';
import { useToast } from '../shared/Toast';
import { useTelegram } from '../../hooks/useTelegram';
import styles from './shop.module.css';

export default function ShopProductCard({ product, onClick }) {
  const { addItem } = useCart();
  const showToast = useToast();
  const { haptic } = useTelegram();

  const handleAdd = (e) => {
    e.stopPropagation();
    haptic('impact', 'light');
    addItem(product);
    showToast(`${product.name} добавлен в корзину`);
  };

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <div className={styles.productCard} onClick={onClick}>
      <div className={styles.productImageWrap}>
        <img src={product.image} alt={product.name} className={styles.productImage} />
        {product.badge && (
          <span className={`${styles.badge} ${styles[`badge${product.badge}`]}`}>
            {product.badge}
          </span>
        )}
        {discount && <span className={styles.discountBadge}>-{discount}%</span>}
      </div>
      <div className={styles.productInfo}>
        <div className={styles.productName}>{product.name}</div>
        <div className={styles.productRating}>
          ⭐ {product.rating} <span className={styles.reviews}>({product.reviews})</span>
        </div>
        <div className={styles.priceRow}>
          <div>
            <span className={styles.price}>{product.price.toLocaleString('ru')} ₽</span>
            {product.oldPrice && (
              <span className={styles.oldPrice}>{product.oldPrice.toLocaleString('ru')} ₽</span>
            )}
          </div>
          <button className={styles.addBtn} onClick={handleAdd}>+</button>
        </div>
      </div>
    </div>
  );
}
