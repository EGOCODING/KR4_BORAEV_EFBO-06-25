// data.js — единый источник данных о товарах.
// Массив объектов: у каждого товара одинаковый набор полей.
// new — добавление товара в HTML не требует правок, достаточно дописать объект сюда.

const products = [
  {
    id: 1,
    title: 'Смартфон Galaxy A55',
    category: 'Смартфоны',
    price: 34990,
    oldPrice: 39990,
    isAvailable: true,
    badge: 'Хит',
    image: 'images/phone01-640.jpg',
    shortDescription: '6.6" AMOLED, 8/256 ГБ, камера 50 МП',
    description:
      'Смартфон Galaxy A55 — это яркий AMOLED-дисплей 6.6 дюйма, 8 ГБ оперативной памяти и 256 ГБ встроенной. Основная камера 50 МП снимает чётко даже вечером, а аккумулятор 5000 мА·ч держит заряд весь день.'
  },
  {
    id: 2,
    title: 'iPhone 15',
    category: 'Смартфоны',
    price: 79990,
    oldPrice: null,
    isAvailable: true,
    badge: 'Новинка',
    image: 'images/iphone02-640.jpg',
    shortDescription: '6.1" Super Retina, 128 ГБ, USB-C',
    description:
      'iPhone 15 получил порт USB-C, камеру 48 МП и чип A16 Bionic. Корпус из алюминия и стекла, защита от воды IP68. Отличный выбор для тех, кто ценит плавность работы и долгую поддержку обновлений.'
  },
  {
    id: 3,
    title: 'Ноутбук MacBook Air M3',
    category: 'Ноутбуки',
    price: 109990,
    oldPrice: 119990,
    isAvailable: true,
    badge: 'Скидка',
    image: 'images/laptop01-640.jpg',
    shortDescription: '13.6" Retina, 8/256 ГБ, до 18 часов работы',
    description:
      'MacBook Air на чипе M3 — тонкий и лёгкий ноутбук без вентилятора. Экран Liquid Retina 13.6 дюйма, 8 ГБ памяти и 256 ГБ SSD. Работает до 18 часов от одного заряда.'
  },
  {
    id: 4,
    title: 'Ноутбук Lenovo IdeaPad',
    category: 'Ноутбуки',
    price: 54990,
    oldPrice: null,
    isAvailable: false,
    badge: null,
    image: 'images/laptop01-640.jpg',
    shortDescription: '15.6" Full HD, 16/512 ГБ, Windows 11',
    description:
      'Lenovo IdeaPad — практичный ноутбук для учёбы и работы. Экран 15.6 дюйма Full HD, 16 ГБ оперативной памяти и быстрый SSD на 512 ГБ. Установлена Windows 11.'
  },
  {
    id: 5,
    title: 'Наушники AirPods Pro 2',
    category: 'Аудио',
    price: 19990,
    oldPrice: 22990,
    isAvailable: true,
    badge: 'Хит',
    image: 'images/headphones01-640.jpg',
    shortDescription: 'Активное шумоподавление, USB-C, MagSafe',
    description:
      'AirPods Pro 2 с активным шумоподавлением, прозрачным режимом и адаптивным звуком. Зарядный кейс с USB-C и поддержкой MagSafe. До 6 часов работы без кейса и до 30 часов с кейсом.'
  },
  {
    id: 6,
    title: 'Наушники Sony WH-1000XM5',
    category: 'Аудио',
    price: 32990,
    oldPrice: null,
    isAvailable: true,
    badge: null,
    image: 'images/headphones01-640.jpg',
    shortDescription: 'Накладные, шумоподавление, 30 часов',
    description:
      'Sony WH-1000XM5 — полноразмерные наушники с лучшим в классе шумоподавлением. Мягкие амбушюры, до 30 часов работы и быстрая зарядка: 3 минуты дают 3 часа музыки.'
  },
  {
    id: 7,
    title: 'Умные часы Apple Watch',
    category: 'Гаджеты',
    price: 27990,
    oldPrice: 29990,
    isAvailable: true,
    badge: 'Новинка',
    image: 'images/watch01-640.jpg',
    shortDescription: 'AMOLED, пульсометр, GPS, водозащита',
    description:
      'Apple Watch — умные часы с ярким AMOLED-экраном, измерением пульса и встроенным GPS. Отслеживают активность и сон, защищены от воды. Работают до 18 часов без подзарядки.'
  },
  {
    id: 8,
    title: 'Планшет iPad Air',
    category: 'Гаджеты',
    price: 62990,
    oldPrice: null,
    isAvailable: false,
    badge: null,
    image: 'images/tablet01-640.jpg',
    shortDescription: '10.9" Liquid Retina, 64 ГБ, Wi-Fi',
    description:
      'iPad Air — тонкий планшет с экраном Liquid Retina 10.9 дюйма и чипом M1. Подходит для учёбы, рисования и просмотра видео. Поддерживает Apple Pencil и клавиатуру Magic Keyboard.'
  }
];
