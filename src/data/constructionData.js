const U = (id) => `https://images.unsplash.com/photo-${id}?w=600&h=400&fit=crop&auto=format&q=80`;

export const PROJECTS = [
  { id: 1, emoji: '🛖', image: U('1519389114440-1d0b6a1804c7'), title: 'Баня "Русский стиль"',  area: 36,  price: 1200000, location: 'Подмосковье',        description: 'Сруб из кедра, три отделения, веранда 12 м². Срок 45 дней.', tags: ['Сруб', 'Кедр', 'Веранда'] },
  { id: 2, emoji: '🏚️', image: U('1470770903676-69b98201ea1c'), title: 'Баня с беседкой',       area: 28,  price: 890000,  location: 'Ленинградская обл.', description: 'Баня из профилированного бруса с примыкающей беседкой 18 м².', tags: ['Брус', 'Беседка', 'Терраса'] },
  { id: 3, emoji: '🏡', image: U('1600585154340-be6161a56a0c'), title: 'Дом из бруса 120 м²',   area: 120, price: 3200000, location: 'Тверская обл.',      description: 'Двухэтажный дом из клееного бруса. Открытая терраса, мансарда.', tags: ['Клееный брус', '2 этажа', 'Мансарда'] },
  { id: 4, emoji: '🌡️', image: U('1584622650111-993a426fbf0a'), title: 'Финская сауна',         area: 18,  price: 650000,  location: 'Новгородская обл.', description: 'Компактная финская сауна из термодерева. Электрическая каменка.', tags: ['Термодерево', 'Электро', 'Компакт'] },
  { id: 5, emoji: '🏠', image: U('1568605114967-8130f3a36994'), title: 'Дом-баня 60 м²',        area: 60,  price: 1950000, location: 'Псковская обл.',    description: 'Первый этаж — баня, второй — жилые комнаты. Универсальный объект.', tags: ['Комбо', '2 этажа', 'Сруб'] },
  { id: 6, emoji: '🔥', image: U('1555041469-a586c61ea9bc'),   title: 'Беседка барбекю',        area: 25,  price: 350000,  location: 'Под заказ',        description: 'Закрытая беседка с мангальной зоной и встроенным мангалом.', tags: ['Мангал', 'Брус', 'Зона отдыха'] },
];

export const SERVICES = [
  { id: 1, name: 'Баня под ключ',     price: 'от 650 000 ₽',    duration: '30–60 дней', icon: '🛁' },
  { id: 2, name: 'Беседка / Навес',   price: 'от 150 000 ₽',    duration: '7–14 дней',  icon: '⛺' },
  { id: 3, name: 'Дом из бруса',      price: 'от 2 500 000 ₽',  duration: '60–120 дней', icon: '🏡' },
  { id: 4, name: 'Отделочные работы', price: 'от 3 000 ₽/м²',   duration: 'по проекту', icon: '🔨' },
  { id: 5, name: 'Фундамент',         price: 'от 200 000 ₽',    duration: '7–14 дней',  icon: '🧱' },
];

export const CALC_PARAMS = {
  buildingTypes: [
    { id: 'banya',   label: 'Баня',    basePrice: 650000  },
    { id: 'dom',     label: 'Дом',     basePrice: 2500000 },
    { id: 'besedka', label: 'Беседка', basePrice: 150000  },
  ],
  materials: [
    { id: 'brus', label: 'Брус', multiplier: 1.0 },
    { id: 'srub', label: 'Сруб', multiplier: 1.35 },
    { id: 'kedr', label: 'Кедр', multiplier: 1.7  },
  ],
  pricePerExtraM2: 25000,
  baseArea: 20,
};
