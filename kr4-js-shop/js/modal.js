// modal.js — модальное окно «Быстрый просмотр» товара.
// Разметку окна создаём средствами JS (createElement + textContent),
// поэтому в HTML нет дублирования карточек товара.

(function () {
  'use strict';

  // Если на странице нет кнопок быстрого просмотра — модуль не нужен
  // (кнопки создаёт catalog.js), поэтому создаём окно «лениво» при первом клике.

  var modal = null;
  var lastFocused = null;

  // ---------- Создать каркас модального окна один раз ----------
  function buildModal() {
    if (modal) return modal;

    modal = document.createElement('div');
    modal.classList.add('modal');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.hidden = true;

    var content = document.createElement('div');
    content.classList.add('modal-content');

    // Кнопка закрытия
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.classList.add('modal-close', 'icon-btn');
    closeBtn.setAttribute('aria-label', 'Закрыть окно');
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', closeModal);

    // Место под содержимое товара
    var body = document.createElement('div');
    body.id = 'modal-body';

    content.appendChild(closeBtn);
    content.appendChild(body);
    modal.appendChild(content);

    // Закрытие по клику на фон
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.body.appendChild(modal);
    return modal;
  }

  // ---------- Открыть окно для конкретного товара ----------
  function openModal(productId) {
    var product = products.find(function (p) { return p.id === productId; });
    if (!product) return;

    buildModal();
    lastFocused = document.activeElement;

    var body = document.getElementById('modal-body');
    body.replaceChildren();

    // Картинка
    var img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.classList.add('mb-2');
    img.style.borderRadius = '8px';

    // Название
    var title = document.createElement('h2');
    title.textContent = product.title;

    // Цена
    var price = document.createElement('p');
    price.classList.add('price', 'mb-2');
    price.textContent = formatPrice(product.price);

    // Описание
    var desc = document.createElement('p');
    desc.classList.add('card-text', 'mb-2');
    desc.textContent = product.description;

    // Кнопка «В корзину»
    var addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.classList.add('btn', 'btn-primary', 'btn-block');
    addBtn.textContent = product.isAvailable ? 'В корзину' : 'Нет в наличии';
    addBtn.disabled = !product.isAvailable;
    addBtn.addEventListener('click', function () {
      if (window.kr4AddToCart) {
        window.kr4AddToCart(product.id);
        closeModal();
      }
    });

    body.appendChild(img);
    body.appendChild(title);
    body.appendChild(price);
    body.appendChild(desc);
    body.appendChild(addBtn);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var focusable = modal.querySelector('button');
    if (focusable) focusable.focus();
  }

  // ---------- Закрыть окно ----------
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  // ---------- Клик по кнопке «Быстрый просмотр» (делегирование) ----------
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-quick-view]');
    if (!btn) return;
    var id = parseInt(btn.getAttribute('data-quick-view'), 10);
    openModal(id);
  });

  // ---------- Закрытие по Escape ----------
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });
})();
