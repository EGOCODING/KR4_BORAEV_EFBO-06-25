// catalog.js — вывод карточек товаров, поиск, фильтрация, сортировка.
/* =========================================================================
   Ключевая идея: карточки НЕ написаны в HTML. В HTML есть только пустой
   контейнер, а весь список товаров строится из массива data.js средствами JS
   (createElement, textContent, classList, append).
   Этот файл работает и на catalog.html, и на index.html (блок «Хиты продаж»).
   ========================================================================= */

(function () {
  'use strict';

  // ---------- 1. Создание одной карточки товара ----------
  // Функция принимает объект товара и возвращает готовый DOM-элемент <article>.
  function createProductCard(product) {
    var card = document.createElement('article');
    card.classList.add('card');

    // --- Картинка ---
    var imgWrap = document.createElement('div');
    imgWrap.classList.add('card-img-wrap');

    var img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.loading = 'lazy';
    img.width = 640;
    img.height = 480;
    imgWrap.appendChild(img);

    // --- Бейдж (Хит / Новинка / Скидка) ---
    if (product.badge) {
      var badge = document.createElement('span');
      badge.classList.add('card-badge');
      badge.textContent = product.badge;
      imgWrap.appendChild(badge);
    }

    // --- Тело карточки ---
    var body = document.createElement('div');
    body.classList.add('card-body');

    // Заголовок (ссылка на страницу товара)
    var title = document.createElement('h3');
    title.classList.add('card-title');
    var titleLink = document.createElement('a');
    titleLink.href = 'product.html?id=' + product.id;
    titleLink.textContent = product.title; // textContent — безопасный вывод
    title.appendChild(titleLink);

    // Краткое описание
    var text = document.createElement('p');
    text.classList.add('card-text');
    text.textContent = product.shortDescription;

    // Цена
    var price = document.createElement('div');
    var priceSpan = document.createElement('span');
    priceSpan.classList.add('price');
    priceSpan.textContent = formatPrice(product.price);
    price.appendChild(priceSpan);
    if (product.oldPrice) {
      var old = document.createElement('span');
      old.classList.add('old-price');
      old.textContent = formatPrice(product.oldPrice);
      price.appendChild(old);
    }

    // --- Кнопки ---
    var actions = document.createElement('div');
    actions.classList.add('card-actions');

    // «Быстрый просмотр» — открывает модальное окно
    var quickBtn = document.createElement('button');
    quickBtn.type = 'button';
    quickBtn.classList.add('btn', 'btn-ghost');
    quickBtn.textContent = 'Быстрый просмотр';
    quickBtn.setAttribute('data-quick-view', String(product.id));

    // «В корзину»
    var addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.classList.add('btn', 'btn-primary', 'btn-block');
    addBtn.setAttribute('data-add-to-cart', String(product.id));
    addBtn.textContent = product.isAvailable ? 'В корзину' : 'Нет в наличии';
    addBtn.disabled = !product.isAvailable;

    actions.appendChild(quickBtn);
    actions.appendChild(addBtn);

    // --- Сборка ---
    body.appendChild(title);
    body.appendChild(text);
    body.appendChild(price);
    body.appendChild(actions);
    card.appendChild(imgWrap);
    card.appendChild(body);

    // Сохраняем id в data-атрибуте — пригодится для фильтра наличия
    card.setAttribute('data-product-id', String(product.id));
    card.setAttribute('data-available', String(product.isAvailable));

    return card;
  }

  /* =======================================================================
     ЧАСТЬ A. Главная страница — блок «Хиты продаж» (первые 4 товара)
     ======================================================================= */
  var featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    var featured = products.slice(0, 4);
    featured.forEach(function (product) {
      featuredGrid.appendChild(createProductCard(product));
    });
  }

  /* =======================================================================
     ЧАСТЬ B. Страница каталога — поиск, фильтр, сортировка
     ======================================================================= */
  var grid = document.getElementById('catalog-grid');
  if (!grid) return; // если это не страница каталога — дальше не идём

  var searchInput = document.getElementById('search-input');
  var categoryFilter = document.getElementById('category-filter');
  var sortSelect = document.getElementById('sort-select');
  var inStockOnly = document.getElementById('in-stock-only');
  var resultInfo = document.getElementById('result-info');
  var emptyState = document.getElementById('empty-state');

  // --- Фильтрация и сортировка ---
  function getVisibleProducts() {
    var searchValue = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var category = categoryFilter ? categoryFilter.value : 'all';
    var sortValue = sortSelect ? sortSelect.value : 'default';
    var onlyAvailable = inStockOnly ? inStockOnly.checked : false;

    // Шаг 1: фильтрация (поиск + категория + наличие)
    var result = products.filter(function (product) {
      var matchesSearch = product.title.toLowerCase().indexOf(searchValue) !== -1;
      var matchesCategory = category === 'all' || product.category === category;
      var matchesStock = !onlyAvailable || product.isAvailable;
      return matchesSearch && matchesCategory && matchesStock;
    });

    // Шаг 2: сортировка — применяем к КОПИИ (slice), исходный массив не меняется
    if (sortValue === 'price-asc') {
      result = result.slice().sort(function (a, b) { return a.price - b.price; });
    } else if (sortValue === 'price-desc') {
      result = result.slice().sort(function (a, b) { return b.price - a.price; });
    } else if (sortValue === 'title-asc') {
      result = result.slice().sort(function (a, b) { return a.title.localeCompare(b.title, 'ru'); });
    }

    return result;
  }

  // --- Отрисовка каталога ---
  function renderCatalog() {
    var visible = getVisibleProducts();

    grid.replaceChildren(); // очистить контейнер перед новым выводом

    if (visible.length === 0) {
      grid.hidden = true;
      if (emptyState) emptyState.hidden = false;
    } else {
      grid.hidden = false;
      if (emptyState) emptyState.hidden = true;
      visible.forEach(function (product) {
        grid.appendChild(createProductCard(product));
      });
    }

    // Количество найденных товаров
    if (resultInfo) {
      resultInfo.textContent = 'Найдено: ' + visible.length + ' из ' + products.length;
    }
  }

  // --- Заполнение фильтра категориями из массива ---
  function fillCategoryFilter() {
    if (!categoryFilter) return;
    var categories = [];
    products.forEach(function (p) {
      if (categories.indexOf(p.category) === -1) categories.push(p.category);
    });
    categories.forEach(function (cat) {
      var option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      categoryFilter.appendChild(option);
    });
  }

  // --- Подключение событий ---
  if (searchInput) searchInput.addEventListener('input', renderCatalog);
  if (categoryFilter) categoryFilter.addEventListener('change', renderCatalog);
  if (sortSelect) sortSelect.addEventListener('change', renderCatalog);
  if (inStockOnly) inStockOnly.addEventListener('change', renderCatalog);

  var resetBtn = document.getElementById('reset-filters');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      if (categoryFilter) categoryFilter.value = 'all';
      if (sortSelect) sortSelect.value = 'default';
      if (inStockOnly) inStockOnly.checked = false;
      renderCatalog();
    });
  }

  // --- Обработчик «В корзину» для всех карточек (делегирование) ---
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-add-to-cart]');
    if (!btn) return;
    var id = parseInt(btn.getAttribute('data-add-to-cart'), 10);
    if (window.kr4AddToCart) {
      window.kr4AddToCart(id);
      var original = btn.textContent;
      btn.textContent = 'Добавлено ✓';
      setTimeout(function () { btn.textContent = original; }, 1200);
    }
  });

  // --- Запуск ---
  fillCategoryFilter();
  renderCatalog();
})();
