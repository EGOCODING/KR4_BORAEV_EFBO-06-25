// cart.js — корзина: добавление, изменение количества, удаление, расчёт суммы.
// Корзина хранится в localStorage, поэтому не пропадает при перезагрузке страницы.

(function () {
  'use strict';

  var CART_KEY = 'kr4:cart';

  // ---------- Чтение и запись корзины ----------
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch (_) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    if (window.kr4UpdateCartBadge) window.kr4UpdateCartBadge();
  }

  // ---------- Добавление товара ----------
  function addToCart(id, qty) {
    var amount = qty || 1;
    var cart = getCart();
    var existing = cart.find(function (item) { return item.id === id; });

    if (existing) {
      existing.qty += amount;
    } else {
      cart.push({ id: id, qty: amount });
    }

    saveCart(cart);
    showMessage('Товар добавлен в корзину');
  }

  // ---------- Изменение количества ----------
  function setQty(id, qty) {
    var cart = getCart();
    var item = cart.find(function (el) { return el.id === id; });
    if (!item) return;

    if (qty <= 0) {
      // Количество 0 или меньше — удаляем позицию
      cart = cart.filter(function (el) { return el.id !== id; });
    } else {
      item.qty = Math.min(qty, 99);
    }

    saveCart(cart);
    renderCart();
  }

  // ---------- Удаление позиции ----------
  function removeFromCart(id) {
    var cart = getCart().filter(function (item) { return item.id !== id; });
    saveCart(cart);
    renderCart();
  }

  // ---------- Полная очистка ----------
  function clearCart() {
    saveCart([]);
    renderCart();
  }

  // ---------- Расчёт суммы через reduce ----------
  // getCartDetails превращает позиции корзины в понятный вид и считает итог
  function getCartDetails() {
    var cart = getCart();

    var items = cart.map(function (item) {
      // Находим товар в массиве products по id
      var product = products.find(function (p) { return p.id === item.id; });
      if (!product) return null;

      return {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: item.qty,
        sum: product.price * item.qty // сумма позиции
      };
    }).filter(function (item) { return item !== null; });

    // reduce суммирует все позиции
    var total = items.reduce(function (sum, item) {
      return sum + item.sum;
    }, 0);

    var count = items.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);

    return { items: items, total: total, count: count };
  }

  // ---------- Вывод корзины на страницу ----------
  function renderCart() {
    var tbody = document.getElementById('cart-body');
    var totalEl = document.getElementById('cart-total');
    var countEl = document.getElementById('cart-count');
    var emptyBlock = document.getElementById('cart-empty');
    var tableBlock = document.getElementById('cart-content');

    if (!tbody) return; // на других страницах корзины нет

    var details = getCartDetails();

    if (details.items.length === 0) {
      // Корзина пуста — показываем блок «Корзина пуста»
      if (emptyBlock) emptyBlock.hidden = false;
      if (tableBlock) tableBlock.hidden = true;
      if (totalEl) totalEl.textContent = formatPrice(0);
      if (countEl) countEl.textContent = '0';
      return;
    }

    if (emptyBlock) emptyBlock.hidden = true;
    if (tableBlock) tableBlock.hidden = false;

    // Очистить таблицу
    tbody.replaceChildren();

    details.items.forEach(function (item) {
      var tr = document.createElement('tr');

      // Название
      var tdTitle = document.createElement('td');
      var link = document.createElement('a');
      link.href = 'product.html?id=' + item.id;
      link.textContent = item.title;
      tdTitle.appendChild(link);

      // Цена за штуку
      var tdPrice = document.createElement('td');
      tdPrice.classList.add('num');
      tdPrice.textContent = formatPrice(item.price);

      // Количество: кнопки − и + и само значение
      var tdQty = document.createElement('td');
      tdQty.classList.add('num');

      var qtyBox = document.createElement('div');
      qtyBox.classList.add('quantity');

      var minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.setAttribute('aria-label', 'Уменьшить количество');
      minus.setAttribute('data-qty-minus', String(item.id));

      var qtyValue = document.createElement('span');
      qtyValue.classList.add('qty-value');
      qtyValue.textContent = String(item.qty);

      var plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      plus.setAttribute('aria-label', 'Увеличить количество');
      plus.setAttribute('data-qty-plus', String(item.id));

      qtyBox.appendChild(minus);
      qtyBox.appendChild(qtyValue);
      qtyBox.appendChild(plus);
      tdQty.appendChild(qtyBox);

      // Сумма позиции
      var tdSum = document.createElement('td');
      tdSum.classList.add('num');
      tdSum.textContent = formatPrice(item.sum);

      // Удалить
      var tdAction = document.createElement('td');
      tdAction.classList.add('num');
      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.classList.add('btn', 'btn-ghost');
      removeBtn.textContent = 'Удалить';
      removeBtn.setAttribute('data-remove-id', String(item.id));
      tdAction.appendChild(removeBtn);

      tr.appendChild(tdTitle);
      tr.appendChild(tdPrice);
      tr.appendChild(tdQty);
      tr.appendChild(tdSum);
      tr.appendChild(tdAction);
      tbody.appendChild(tr);
    });

    if (totalEl) totalEl.textContent = formatPrice(details.total);
    if (countEl) countEl.textContent = String(details.count);
  }

  // ---------- Сообщение пользователю (без alert) ----------
  function showMessage(text) {
    var box = document.getElementById('cart-message');
    if (!box) return;
    box.textContent = text;
    box.hidden = false;
    setTimeout(function () {
      box.hidden = true;
    }, 2500);
  }

  // ---------- События на странице корзины ----------
  document.addEventListener('click', function (e) {
    var minus = e.target.closest('[data-qty-minus]');
    if (minus) {
      var id = parseInt(minus.getAttribute('data-qty-minus'), 10);
      var current = getCart().find(function (el) { return el.id === id; });
      if (current) setQty(id, current.qty - 1);
      return;
    }

    var plus = e.target.closest('[data-qty-plus]');
    if (plus) {
      var id2 = parseInt(plus.getAttribute('data-qty-plus'), 10);
      var current2 = getCart().find(function (el) { return el.id === id2; });
      if (current2) setQty(id2, current2.qty + 1);
      return;
    }

    var remove = e.target.closest('[data-remove-id]');
    if (remove) {
      var id3 = parseInt(remove.getAttribute('data-remove-id'), 10);
      removeFromCart(id3);
    }
  });

  // Кнопка «Очистить корзину»
  var clearBtn = document.getElementById('clear-cart');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      clearCart();
    });
  }

  // Кнопка «Перейти к оформлению»
  var checkoutBtn = document.getElementById('checkout');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function () {
      window.location.href = 'order.html';
    });
  }

  // ---------- Экспорт функций для других страниц ----------
  window.kr4AddToCart = addToCart;
  window.kr4GetCartDetails = getCartDetails;
  window.kr4ClearCart = function () {
    saveCart([]);
    renderCart();
  };

  // Отрисовать корзину при загрузке страницы
  renderCart();
})();
