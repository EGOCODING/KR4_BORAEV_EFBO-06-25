// validation.js — базовая валидация формы заявки на странице order.html.
// Ошибки выводятся прямо на страницу (под полем), alert() НЕ используется.

(function () {
  'use strict';

  var form = document.getElementById('order-form');
  if (!form) return; // если формы нет — ничего не делаем

  var successBox = document.getElementById('order-success');

  // ---------- Правила проверки каждого поля ----------
  // Для поля задаём функцию проверки: возвращает текст ошибки или '' если всё ок.
  var rules = {
    name: function (value) {
      if (value.trim() === '') return 'Укажите имя';
      if (value.trim().length < 2) return 'Имя слишком короткое';
      return '';
    },
    phone: function (value) {
      if (value.trim() === '') return 'Укажите телефон';
      // Разрешаем цифры, пробелы, +, -, скобки. Цифр должно быть от 10 до 15.
      var digits = value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) return 'Телефон: от 10 до 15 цифр';
      if (!/^[+\d\s()-]+$/.test(value.trim())) return 'Недопустимые символы в телефоне';
      return '';
    },
    email: function (value) {
      if (value.trim() === '') return 'Укажите e-mail';
      // Простой шаблон: что-то@что-то.домен
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(value.trim())) return 'Некорректный e-mail';
      return '';
    }
  };

  // ---------- Показать / скрыть ошибку у поля ----------
  function showError(fieldName, message) {
    var field = form.querySelector('[name="' + fieldName + '"]');
    if (!field) return;
    var wrapper = field.closest('.form-field');
    var errorEl = wrapper ? wrapper.querySelector('.error') : null;

    if (message) {
      if (wrapper) wrapper.classList.add('field--invalid');
      if (errorEl) errorEl.textContent = message;
      field.setAttribute('aria-invalid', 'true');
    } else {
      if (wrapper) wrapper.classList.remove('field--invalid');
      if (errorEl) errorEl.textContent = '';
      field.removeAttribute('aria-invalid');
    }
  }

  // ---------- Проверить одно поле ----------
  function validateField(fieldName) {
    var field = form.querySelector('[name="' + fieldName + '"]');
    if (!field) return true;
    var message = rules[fieldName] ? rules[fieldName](field.value) : '';
    showError(fieldName, message);
    return message === '';
  }

  // ---------- Проверить всю форму ----------
  function validateForm() {
    var isValid = true;
    var firstInvalid = null;

    Object.keys(rules).forEach(function (fieldName) {
      var ok = validateField(fieldName);
      if (!ok) {
        isValid = false;
        if (!firstInvalid) firstInvalid = form.querySelector('[name="' + fieldName + '"]');
      }
    });

    // Проверка чекбокса согласия
    var agree = form.querySelector('[name="agree"]');
    if (agree && !agree.checked) {
      isValid = false;
      if (!firstInvalid) firstInvalid = agree;
    }

    // Фокус на первое проблемное поле
    if (firstInvalid) firstInvalid.focus();

    return isValid;
  }

  // ---------- Живая проверка: после ввода перепроверяем поле ----------
  ['name', 'phone', 'email'].forEach(function (fieldName) {
    var field = form.querySelector('[name="' + fieldName + '"]');
    if (field) {
      field.addEventListener('input', function () {
        // Проверяем только если поле уже «трогали» (есть класс ошибки)
        var wrapper = field.closest('.form-field');
        if (wrapper && wrapper.classList.contains('field--invalid')) {
          validateField(fieldName);
        }
      });
    }
  });

  // ---------- Отправка формы ----------
  form.addEventListener('submit', function (e) {
    e.preventDefault(); // отменяем перезагрузку страницы
    if (!validateForm()) return;

    // Успех: показываем сообщение на странице
    if (successBox) {
      successBox.hidden = false;
      successBox.focus();
    }

    // Очистить форму и корзину (если она есть)
    form.reset();

    if (window.kr4ClearCart) {
      window.kr4ClearCart();
    } else {
      localStorage.removeItem('kr4:cart');
      if (window.kr4UpdateCartBadge) window.kr4UpdateCartBadge();
    }

    // Убрать подписи ошибок (если остались)
    ['name', 'phone', 'email'].forEach(function (name) {
      showError(name, '');
    });
  });
})();
