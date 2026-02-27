export const CATEGORIES = [
  { id: 'all', label: 'Все' },
  { id: 'electronics', label: 'Электроника' },
  { id: 'clothes', label: 'Одежда' },
  { id: 'home', label: 'Дом' },
  { id: 'sports', label: 'Спорт' },
];

export const CATEGORY_COLORS = {
  electronics: '#4F46E5',
  clothes:     '#7C3AED',
  home:        '#0369A1',
  sports:      '#047857',
};

const U = (id) => `https://images.unsplash.com/photo-${id}?w=400&h=400&fit=crop&auto=format&q=80`;

export const PRODUCTS = [
  { id: 1,  category: 'electronics', emoji: '🎧', image: U('1505740420928-5e560c06d30e'), name: 'Наушники AirPods Pro',     price: 14990, oldPrice: 18990, rating: 4.8, reviews: 234, badge: 'Хит',     description: 'Активное шумоподавление. До 6 часов без подзарядки. Пространственный звук.' },
  { id: 2,  category: 'electronics', emoji: '⌚', image: U('1523275335684-37898b6baf30'), name: 'Смарт-часы Galaxy Watch',  price: 24990, oldPrice: null,  rating: 4.6, reviews: 89,  badge: 'Новинка', description: 'Мониторинг здоровья 24/7. GPS. 5 дней автономной работы. AMOLED дисплей.' },
  { id: 3,  category: 'electronics', emoji: '🔊', image: U('1608043152269-423dbba4e7e1'), name: 'Портативная колонка JBL',  price: 6990,  oldPrice: 8990,  rating: 4.7, reviews: 412, badge: 'Скидка',  description: 'Водонепроницаемая. 20 часов работы. Стереозвук 360°. Bluetooth 5.0.' },
  { id: 4,  category: 'clothes',     emoji: '👟', image: U('1542291026-7eec264c27ff'),   name: 'Кроссовки Nike Air Max',   price: 8990,  oldPrice: 12490, rating: 4.9, reviews: 567, badge: 'Хит',     description: 'Лёгкие беговые кроссовки. Амортизирующая подошва. Размеры 36–47.' },
  { id: 5,  category: 'clothes',     emoji: '🧥', image: U('1551488831-00ddcb6c6bd3'),   name: 'Куртка зимняя Puma',       price: 5990,  oldPrice: null,  rating: 4.5, reviews: 143, badge: null,      description: 'Утеплённая куртка для зимы. Водоотталкивающее покрытие. Размеры S-XXL.' },
  { id: 6,  category: 'clothes',     emoji: '👕', image: U('1583743814966-8936f5b7be1a'), name: 'Футболка Premium Cotton',   price: 1490,  oldPrice: 1990,  rating: 4.3, reviews: 78,  badge: 'Скидка',  description: '100% хлопок. Мягкая ткань. Широкая цветовая гамма. Размеры XS-XL.' },
  { id: 7,  category: 'home',        emoji: '☕', image: U('1495474472287-4d71bcdd2085'), name: 'Кофемашина Delonghi',       price: 29990, oldPrice: 35990, rating: 4.8, reviews: 201, badge: 'Хит',     description: 'Автоматическая эспрессо-машина. Встроенный капучинатор. 15 бар.' },
  { id: 8,  category: 'home',        emoji: '🤖', image: U('1558618666-fcd25c85cd64'),   name: 'Робот-пылесос iRobot',      price: 19990, oldPrice: null,  rating: 4.6, reviews: 332, badge: 'Новинка', description: 'Умная навигация. Работает на Алисе и Google Home. До 90 мин.' },
  { id: 9,  category: 'home',        emoji: '💡', image: U('1507473885765-e6ed057f782c'), name: 'Настольная лампа LED',      price: 2490,  oldPrice: 3290,  rating: 4.4, reviews: 55,  badge: 'Скидка',  description: 'Регулировка яркости. 5 режимов освещения. USB зарядка.' },
  { id: 10, category: 'sports',      emoji: '🏋️', image: U('1571019613454-1cb2f99b2d8b'), name: 'Гантели разборные 20кг',   price: 4990,  oldPrice: 6500,  rating: 4.7, reviews: 189, badge: 'Скидка',  description: 'Хромированные диски. Удобный замок. Комплект 2 штанги + диски.' },
  { id: 11, category: 'sports',      emoji: '🧘', image: U('1544367567-0f2fcb009e0b'),   name: 'Коврик для йоги',           price: 1990,  oldPrice: null,  rating: 4.5, reviews: 93,  badge: null,      description: 'Нескользящая поверхность. Толщина 6мм. Экологичный TPE материал.' },
  { id: 12, category: 'sports',      emoji: '🚴', image: U('1571019614242-c5c5dee9f50b'), name: 'Велотренажёр Magnetic',     price: 15990, oldPrice: 19990, rating: 4.6, reviews: 67,  badge: 'Хит',     description: 'Магнитная система торможения. 8 уровней нагрузки. ЖК-дисплей.' },
];
