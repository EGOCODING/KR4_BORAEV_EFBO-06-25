// product.js — страница одного товара. Данные берутся из массива по ?id= в адресе.
// Пример адреса: product.html?id=4

(function () {
  'use strict';

  var container = document.getElementById('product-detail');
  if (!container) return; // не страница товара

  // ---------- Достаём id из адресной строки ----------
  var params = new URLSearchParams(window.location.search);
  var id = parseInt(params.get('id'), 10);

  // ---------- Ищем товар в массиве ----------
  var product = products.find(function (p) { return p.id === id; });

  // ---------- Если товар не найден — понятное сообщение ----------
  if (!product) {
    container.replaceChildren();

    var empty = document.createElement('div');
    empty.classList.add('center-block');

    var emoji = document.createElement('span');
    emoji.classList.add('emoji');
    emoji.textContent = '😕';

    var title = document.createElement('h1');
    title.textContent = 'Товар не найден';

    var text = document.createElement('p');
    text.textContent = 'Возможно, ссылка устарела или такого товара нет.';

    var back = document.createElement('a');
    back.classList.add('btn', 'btn-primary');
    back.href = 'catalog.html';
    back.textContent = 'Вернуться в каталог';

    empty.appendChild(emoji);
    empty.appendChild(title);
    empty.appendChild(text);
    empty.appendChild(back);
    container.appendChild(empty);
    return;
  }

  // ---------- Заголовок вкладки ----------
  document.title = product.title + ' — TechShop';

  // ---------- Отрисовка страницы товара ----------
  container.replaceChildren();

  var layout = document.createElement('div');
  layout.classList.add('product-layout');

  // Левая часть: картинка
  var imgWrap = document.createElement('div');
  imgWrap.classList.add('card-img-wrap');
  var img = document.createElement('img');
  img.src = product.image;
  img.alt = product.title;
  img.width = 640;
  img.height = 480;
  imgWrap.appendChild(img);

  // Правая часть: информация
  var info = document.createElement('div');
  info.classList.add('product-info');

  var categoryEl = document.createElement('p');
  categoryEl.classList.add('card-text');
  categoryEl.textContent = product.category;

  var h1 = document.createElement('h1');
  h1.classList.add('card-title');
  h1.textContent = product.title;

  // Цена
  var priceEl = document.createElement('div');
  var priceSpan = document.createElement('span');
  priceSpan.classList.add('price');
  priceSpan.textContent = formatPrice(product.price);
  priceEl.appendChild(priceSpan);
  if (product.oldPrice) {
    var old = document.createElement('span');
    old.classList.add('old-price');
    old.textContent = formatPrice(product.oldPrice);
    priceEl.appendChild(old);
  }

  // Наличие
  var stock = document.createElement('p');
  stock.classList.add('card-text');
  stock.textContent = product.isAvailable ? '✓ В наличии' : '✗ Нет в наличии';

  // Описание
  var desc = document.createElement('p');
  desc.textContent = product.description;

  // Выбор количества
  var qtyLabel = document.createElement('label');
  qtyLabel.textContent = 'Количество';
  qtyLabel.classList.add('mb-2');

  var qtyBox = document.createElement('div');
  qtyBox.classList.add('quantity');

  var minus = document.createElement('button');
  minus.type = 'button';
  minus.textContent = '−';
  minus.setAttribute('aria-label', 'Уменьшить количество');

  var qtyValue = document.createElement('span');
  qtyValue.classList.add('qty-value');
  qtyValue.textContent = '1';

  var plus = document.createElement('button');
  plus.type = 'button';
  plus.textContent = '+';
  plus.setAttribute('aria-label', 'Увеличить количество');

  qtyBox.appendChild(minus);
  qtyBox.appendChild(qtyValue);
  qtyBox.appendChild(plus);

  var currentQty = 1;
  minus.addEventListener('click', function () {
    if (currentQty > 1) {
      currentQty--;
      qtyValue.textContent = String(currentQty);
    }
  });
  plus.addEventListener('click', function () {
    if (currentQty < 99) {
      currentQty++;
      qtyValue.textContent = String(currentQty);
    }
  });

  // Кнопка «Добавить в корзину»
  var addBtn = document.createElement('button');
  addBtn.classList.add('btn', 'btn-primary', 'btn-block');
  addBtn.type = 'button';
  addBtn.textContent = product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии';
  addBtn.disabled = !product.isAvailable;

  addBtn.addEventListener('click', function () {
    if (window.kr4AddToCart) {
      window.kr4AddToCart(product.id, currentQty);
      addBtn.textContent = 'Добавлено ✓';
      setTimeout(function () {
        addBtn.textContent = 'Добавить в корзину';
      }, 1000);
    }
  });

  // Ссылка назад в каталог
  var backLink = document.createElement('a');
  backLink.classList.add('btn', 'btn-ghost');
  backLink.href = 'catalog.html';
  backLink.textContent = '← Назад в каталог';

  // Сборка правой колонки
  info.appendChild(categoryEl);
  info.appendChild(h1);
  info.appendChild(priceEl);
  info.appendChild(stock);
  info.appendChild(desc);
  info.appendChild(qtyLabel);
  info.appendChild(qtyBox);
  info.appendChild(addBtn);
  info.appendChild(backLink);

  layout.appendChild(imgWrap);
  layout.appendChild(info);
  container.appendChild(layout);
})();
