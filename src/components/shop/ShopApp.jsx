import { useState } from 'react';
import { CartProvider } from '../../context/CartContext';
import ShopCatalog from './ShopCatalog';
import ShopProductDetail from './ShopProductDetail';
import ShopCart from './ShopCart';
import ShopCheckout from './ShopCheckout';

export default function ShopApp() {
  const [view, setView] = useState('catalog');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const navigate = (v, data) => {
    setSelectedProduct(data || null);
    setView(v);
  };

  return (
    <CartProvider>
      {view === 'catalog' && (
        <ShopCatalog
          onProduct={(p) => navigate('product', p)}
          onCart={() => navigate('cart')}
        />
      )}
      {view === 'product' && (
        <ShopProductDetail
          product={selectedProduct}
          onBack={() => navigate('catalog')}
          onCart={() => navigate('cart')}
        />
      )}
      {view === 'cart' && (
        <ShopCart
          onBack={() => navigate('catalog')}
          onCheckout={() => navigate('checkout')}
        />
      )}
      {view === 'checkout' && (
        <ShopCheckout
          onBack={() => navigate('cart')}
          onSuccess={() => navigate('catalog')}
        />
      )}
    </CartProvider>
  );
}
