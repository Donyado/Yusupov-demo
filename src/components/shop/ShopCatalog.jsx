import { useState, useContext } from 'react';
import { CATEGORIES, PRODUCTS } from '../../data/shopData';
import { useCart } from '../../context/CartContext';
import { NavigationContext } from '../../context/NavigationContext';
import ShopProductCard from './ShopProductCard';
import styles from './shop.module.css';

export default function ShopCatalog({ onProduct, onCart }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const { totalCount } = useCart();
  const { goBack } = useContext(NavigationContext);

  const filtered = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className={styles.screen}>
      <div className={styles.catalogHeader}>
        <button className={styles.backBtn} onClick={goBack}>← Назад</button>
        <div className={styles.catalogTitle}>Магазин 🛍️</div>
        {totalCount > 0
          ? <button className={styles.cartBtn} onClick={onCart}>🛒 {totalCount}</button>
          : <div style={{ width: 60 }} />
        }
      </div>

      <div className={styles.categoryBar}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`${styles.catTab} ${activeCategory === cat.id ? styles.catTabActive : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className={`${styles.productGrid} scroll-y`}>
        {filtered.map(product => (
          <ShopProductCard
            key={product.id}
            product={product}
            onClick={() => onProduct(product)}
          />
        ))}
      </div>
    </div>
  );
}
