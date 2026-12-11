// Массив товаров интернет-магазина TechStore
// Единая структура: id, title, category, price, isAvailable, description, image

const products = [
  {
    id: 1,
    title: 'Смартфон Pro X',
    category: 'smartphones',
    price: 59990,
    isAvailable: true,
    description: 'Флагманский смартфон с AMOLED-экраном 120 Гц и тройной камерой 108 МП.',
    image: 'images/smartphone-640.webp',
    badge: 'Хит'
  },
  {
    id: 2,
    title: 'Смартфон Galaxy S25',
    category: 'smartphones',
    price: 74990,
    isAvailable: true,
    description: 'Премиальный смартфон с AI-функциями и камерой 200 МП.',
    image: 'images/smartphone-640.webp',
    badge: 'Новинка'
  },
  {
    id: 3,
    title: 'Ноутбук Ultra 15',
    category: 'laptops',
    price: 89990,
    isAvailable: true,
    description: 'Мощный ноутбук для работы и игр с процессором нового поколения.',
    image: 'images/laptop-640.webp',
    badge: 'Новинка'
  },
  {
    id: 4,
    title: 'Ноутбук AirBook 13',
    category: 'laptops',
    price: 64990,
    isAvailable: true,
    description: 'Лёгкий и тонкий ноутбук для повседневных задач.',
    image: 'images/laptop-640.webp',
    badge: null
  },
  {
    id: 5,
    title: 'Наушники Sound Max',
    category: 'audio',
    price: 12490,
    isAvailable: true,
    description: 'Беспроводные наушники с активным шумоподавлением.',
    image: 'images/headphone-640.webp',
    badge: null
  },
  {
    id: 6,
    title: 'Колонка BassBox Pro',
    category: 'audio',
    price: 8990,
    isAvailable: true,
    description: 'Портативная Bluetooth-колонка с мощным басом.',
    image: 'images/headphone-640.webp',
    badge: '-15%'
  },
  {
    id: 7,
    title: 'Смарт-часы Fit Pro',
    category: 'watches',
    price: 15990,
    isAvailable: true,
    description: 'Фитнес-трекер с GPS и мониторингом здоровья 24/7.',
    image: 'images/watch-640.webp',
    badge: '-20%'
  },
  {
    id: 8,
    title: 'Смарт-часы Classic',
    category: 'watches',
    price: 22990,
    isAvailable: false,
    description: 'Классические смарт-часы с кожаным ремешком.',
    image: 'images/watch-640.webp',
    badge: null
  },
  {
    id: 9,
    title: 'Планшет Air Tab',
    category: 'tablets',
    price: 24990,
    isAvailable: true,
    description: 'Лёгкий планшет для чтения и видео.',
    image: 'images/smartphone-640.webp',
    badge: null
  },
  {
    id: 10,
    title: 'Планшет Pro Tab 12',
    category: 'tablets',
    price: 49990,
    isAvailable: true,
    description: 'Профессиональный планшет с поддержкой стилуса.',
    image: 'images/smartphone-640.webp',
    badge: 'Хит'
  }
];

// Экспорт массива (для использования в других файлах)
// В браузере без модулей переменная products будет глобальной