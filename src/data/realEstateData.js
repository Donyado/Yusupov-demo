const U = (id) => `https://images.unsplash.com/photo-${id}?w=600&h=400&fit=crop&auto=format&q=80`;

export const PROPERTIES = [
  {
    id: 1, type: 'apartment', image: U('1560448204-e02f11c3d0e2'),
    rooms: 2, area: 58.5, floor: 7, totalFloors: 17,
    price: 8900000, district: 'Центральный', address: 'ул. Ленина, 42',
    metro: 'Пл. Революции (5 мин)', year: 2019, condition: 'Евроремонт',
    description: 'Просторная 2-к квартира с панорамными окнами. Закрытый двор, консьерж. Встроенная кухня.',
    features: ['Балкон', 'Парковка', 'Консьерж', 'Лифт'],
    agent: { name: 'Анна Соколова', phone: '+7 (999) 123-45-67', initials: 'АС', color: '#0369A1' },
    badge: 'Горячее предложение',
  },
  {
    id: 2, type: 'apartment', image: U('1502672260266-1c1ef2d93688'),
    rooms: 1, area: 38, floor: 3, totalFloors: 9,
    price: 5200000, district: 'Северный', address: 'пр. Победы, 18',
    metro: 'Сокол (10 мин)', year: 2021, condition: 'Чистовая отделка',
    description: 'Уютная однушка в новом доме. Отличный вид из окна. Рядом парк и школа.',
    features: ['Балкон', 'Парковка', 'Домофон'],
    agent: { name: 'Дмитрий Козлов', phone: '+7 (999) 234-56-78', initials: 'ДК', color: '#047857' },
    badge: null,
  },
  {
    id: 3, type: 'apartment', image: U('1545324418-cc1a3fa10c00'),
    rooms: 3, area: 85, floor: 12, totalFloors: 25,
    price: 14500000, district: 'Центральный', address: 'ул. Садовая, 5',
    metro: 'Арбатская (3 мин)', year: 2020, condition: 'Евроремонт',
    description: 'Видовая трёшка в элитном доме. Дизайнерский ремонт, высокие потолки 3м.',
    features: ['Терраса', 'Паркинг', 'Охрана', 'Консьерж', 'Лифт'],
    agent: { name: 'Анна Соколова', phone: '+7 (999) 123-45-67', initials: 'АС', color: '#0369A1' },
    badge: 'Премиум',
  },
  {
    id: 4, type: 'house', image: U('1564013799919-ab600027ffc6'),
    rooms: 5, area: 180, floor: 2, totalFloors: 2,
    price: 18900000, district: 'Западный', address: 'пос. Сосновка, ул. Лесная, 12',
    metro: null, year: 2018, condition: 'Хороший',
    description: 'Просторный коттедж 180 м² с гаражом и баней. Ухоженный участок 12 соток.',
    features: ['Гараж', 'Баня', 'Сад', 'Скважина'],
    agent: { name: 'Игорь Петров', phone: '+7 (999) 345-67-89', initials: 'ИП', color: '#047857' },
    badge: null,
  },
  {
    id: 5, type: 'house', image: U('1512917774080-9991f1c4c750'),
    rooms: 4, area: 120, floor: 2, totalFloors: 2,
    price: 11200000, district: 'Южный', address: 'пос. Малиновка, ул. Берёзовая, 3',
    metro: null, year: 2022, condition: 'Новый',
    description: 'Новый дом из газоблока под ключ. Тёплый пол, котёл, забор. Участок 8 соток.',
    features: ['Тёплый пол', 'Котёл', 'Забор', 'Терраса'],
    agent: { name: 'Игорь Петров', phone: '+7 (999) 345-67-89', initials: 'ИП', color: '#047857' },
    badge: 'Новый',
  },
  {
    id: 6, type: 'apartment', image: U('1522708323590-d24dbb6b0267'),
    rooms: 2, area: 62, floor: 5, totalFloors: 10,
    price: 7800000, district: 'Южный', address: 'ул. Цветочная, 28',
    metro: 'Домодедовская (7 мин)', year: 2017, condition: 'Хороший ремонт',
    description: 'Уютная двушка с хорошим ремонтом. Тихий двор, рядом детский сад.',
    features: ['Балкон', 'Паркинг', 'Детская площадка'],
    agent: { name: 'Дмитрий Козлов', phone: '+7 (999) 234-56-78', initials: 'ДК', color: '#047857' },
    badge: null,
  },
  {
    id: 7, type: 'commercial', image: U('1497366216548-37526070297c'),
    rooms: 0, area: 95, floor: 1, totalFloors: 12,
    price: 19500000, district: 'Центральный', address: 'ул. Тверская, 15',
    metro: 'Тверская (2 мин)', year: 2015, condition: 'Хороший',
    description: 'Офисное помещение на первом этаже. Отдельный вход, витринные окна.',
    features: ['Отдельный вход', 'Витрина', 'Кондиционер', 'Сигнализация'],
    agent: { name: 'Анна Соколова', phone: '+7 (999) 123-45-67', initials: 'АС', color: '#0369A1' },
    badge: 'Коммерция',
  },
  {
    id: 8, type: 'apartment', image: U('1567496898197-7ca7b72da62a'),
    rooms: 4, area: 110, floor: 9, totalFloors: 16,
    price: 19900000, district: 'Северный', address: 'Ленинградский пр., 71',
    metro: 'Сокол (5 мин)', year: 2023, condition: 'Евроремонт',
    description: 'Четырёхкомнатная квартира с эксклюзивным ремонтом. Смарт-дом, сауна.',
    features: ['Сауна', 'Смарт-дом', 'Охрана', 'Консьерж', 'Паркинг'],
    agent: { name: 'Анна Соколова', phone: '+7 (999) 123-45-67', initials: 'АС', color: '#0369A1' },
    badge: 'Премиум',
  },
  {
    id: 9, type: 'house', image: U('1570129477492-45c003edd2be'),
    rooms: 3, area: 90, floor: 1, totalFloors: 1,
    price: 6900000, district: 'Западный', address: 'пос. Дубки, ул. Дачная, 7',
    metro: null, year: 2010, condition: 'Хороший',
    description: 'Одноэтажный дом на 6 сотках. Газ, водопровод, баня. Тихое место.',
    features: ['Газ', 'Баня', 'Гараж'],
    agent: { name: 'Игорь Петров', phone: '+7 (999) 345-67-89', initials: 'ИП', color: '#047857' },
    badge: null,
  },
  {
    id: 10, type: 'commercial', image: U('1486325212027-8081e485255e'),
    rooms: 0, area: 42, floor: 1, totalFloors: 5,
    price: 7500000, district: 'Южный', address: 'ул. Нагатинская, 4',
    metro: 'Нагатинская (3 мин)', year: 2019, condition: 'Евроремонт',
    description: 'Торговое помещение под магазин или кафе. Первый этаж, высокая проходимость.',
    features: ['Высокий поток', 'Витрина', 'Электро 40кВт'],
    agent: { name: 'Дмитрий Козлов', phone: '+7 (999) 234-56-78', initials: 'ДК', color: '#047857' },
    badge: null,
  },
];

export const FILTER_TYPES = [
  { id: 'all', label: 'Все' },
  { id: 'apartment', label: 'Квартиры' },
  { id: 'house', label: 'Дома' },
  { id: 'commercial', label: 'Коммерция' },
];

export const FILTER_ROOMS = ['Любое', '1', '2', '3', '4+'];

export const FILTER_PRICES = [
  { id: 'any', label: 'Любая', min: 0, max: Infinity },
  { id: 'under8', label: 'до 8 млн', min: 0, max: 8000000 },
  { id: '8to15', label: '8–15 млн', min: 8000000, max: 15000000 },
  { id: 'over15', label: 'от 15 млн', min: 15000000, max: Infinity },
];

export const DISTRICTS = ['Все', 'Центральный', 'Северный', 'Южный', 'Западный'];
