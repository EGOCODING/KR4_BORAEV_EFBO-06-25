// main.js — общая инициализация: тема, мобильное меню, счётчик корзины, избранное.
/* =========================================================================
   Принцип: каждый модуль проверяет, есть ли нужные элементы на странице,
   поэтому все скрипты подключаются на каждой странице — ничего не ломается.
   ========================================================================= */

(function () {
  'use strict';

  /* ---------- ТЕМА (светлая / тёмная) ---------- */
  var THEME_KEY = 'kr4:theme';
  var html = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      html.classList.add('theme-dark');
    } else {
      html.classList.remove('theme-dark');
    }
  }

  // Применить сохранённую тему при загрузке
  var savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) {
    applyTheme(savedTheme);
  }

  // Переключатель темы — кнопка .theme-toggle в шапке
  var themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var isDark = html.classList.contains('theme-dark');
      var next = isDark ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  /* ---------- МОБИЛЬНОЕ МЕНЮ ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.querySelector('.nav-menu');

  function toggleMenu(open) {
    if (!navMenu) return;
    navMenu.classList.toggle('is-open', open);
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? '✕' : '☰';
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu && navMenu.classList.contains('is-open');
      toggleMenu(!isOpen);
    });
  }

  // Закрыть по ссылке
  if (navMenu) {
    navMenu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') toggleMenu(false);
    });
  }

  // Закрыть по Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('is-open')) {
      toggleMenu(false);
      if (navToggle) navToggle.focus();
    }
  });

  /* ---------- КОРЗИНА: счётчик в шапке ---------- */
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem('kr4:cart') || '[]');
    } catch (_) {
      return [];
    }
  }

  function updateCartBadge() {
    var cart = getCart();
    var totalQty = cart.reduce(function (s, item) { return s + item.qty; }, 0);
    var badge = document.querySelector('.cart-count');
    if (badge) {
      badge.textContent = totalQty;
      badge.hidden = totalQty === 0;
    }
  }

  updateCartBadge();

  // Обеспечить глобальные функции для других модулей
  window.kr4GetCart = getCart;
  window.kr4UpdateCartBadge = updateCartBadge;

  /* ---------- ФОРМАТ ЦЕНЫ ---------- */
  // 34990 -> "34 990 ₽"
  window.formatPrice = function (value) {
    return Number(value).toLocaleString('ru-RU') + ' ₽';
  };

  // Пустышка для совместимости с catalog.js (функция может отсутствовать)
  window.kr4SyncFavButtons = function () {};

})();
