import { useCart } from '../../context/CartContext';
import { useToast } from '../shared/Toast';
import { useTelegram } from '../../hooks/useTelegram';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './shop.module.css';

export default function ShopProductDetail({ product, onBack, onCart }) {
  const { addItem, totalCount } = useCart();
  const showToast = useToast();
  const { haptic } = useTelegram();

  if (!product) return null;

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  const handleAdd = () => {
    haptic('impact', 'medium');
    addItem(product);
    showToast(`${product.name} добавлен в корзину`);
  };

  return (
    <div className={styles.screen}>
      <ScreenHeader
        title={product.name}
        onBack={onBack}
        action={totalCount > 0 ? { label: `🛒 ${totalCount}`, onClick: onCart } : null}
      />
      <div className={`${styles.detailScroll} scroll-y`}>
        <div className={styles.detailImageWrap}>
          <img src={product.image} alt={product.name} className={styles.detailImage} />
          {product.badge && (
            <span className={`${styles.badge} ${styles[`badge${product.badge}`]}`}>
              {product.badge}
            </span>
          )}
        </div>
        <div className={styles.detailBody}>
          <h2 className={styles.detailName}>{product.name}</h2>
          <div className={styles.detailRating}>
            ⭐ {product.rating} — {product.reviews} отзывов
          </div>
          <div className={styles.detailPriceRow}>
            <span className={styles.detailPrice}>{product.price.toLocaleString('ru')} ₽</span>
            {product.oldPrice && (
              <>
                <span className={styles.detailOldPrice}>{product.oldPrice.toLocaleString('ru')} ₽</span>
                <span className={styles.detailDiscount}>-{discount}%</span>
              </>
            )}
          </div>
          <p className={styles.detailDesc}>{product.description}</p>
        </div>
      </div>
      <div className={styles.detailFooter}>
        <button className={styles.addToCartBtn} onClick={handleAdd}>
          В корзину — {product.price.toLocaleString('ru')} ₽
        </button>
      </div>
    </div>
  );
}
